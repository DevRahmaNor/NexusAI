
import { google } from "@ai-sdk/google";
import {
  streamText,
  convertToModelMessages,
  createIdGenerator,
  validateUIMessages,
  type UIMessage,
} from "ai";

import { auth } from "@/lib/auth";
import {
  loadChat,
  saveChat,
  getConversation,
} from "@/lib/chat-store";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return new Response("Unauthorized", { status: 401 });
    }

    const body = await req.json();

    const {
      messages,
      message: singleMessage,
      id: conversationId,
    } = body;

    if (!conversationId) {
      return new Response("Conversation ID is required", {
        status: 400,
      });
    }

    const conversation = await getConversation(
      conversationId,
      session.user.id,
    );

    if (!conversation) {
      return new Response("Conversation not found", {
        status: 404,
      });
    }

    let allMessages: UIMessage[];

    if (singleMessage) {
      const previousMessages = await loadChat(conversationId);

      allMessages = [
        ...previousMessages,
        singleMessage,
      ];
    } else if (messages) {
      allMessages = messages;
    } else {
      return new Response("No messages provided", {
        status: 400,
      });
    }

    let validatedMessages: UIMessage[];

    try {
      validatedMessages = await validateUIMessages({
        messages: allMessages,
      });
    } catch {
      validatedMessages = allMessages;
    }

    const result = streamText({
      model: google("gemini-3.5-flash-lite"),
      system:
        "You are a helpful AI assistant. Be concise and helpful in your responses.",
      messages: convertToModelMessages(validatedMessages),
    });

    result.consumeStream();

    return result.toUIMessageStreamResponse({
      originalMessages: validatedMessages,

      generateMessageId: createIdGenerator({
        prefix: "msg",
        size: 16,
      }),

      onFinish: async ({ messages: finishedMessages }) => {
        try {
          await saveChat({
            chatId: conversationId,
            messages: finishedMessages,
          });
        } catch (error) {
          console.error("Failed to save chat messages:", error);
        }
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);

    return new Response("Internal Server Error", {
      status: 500,
    });
  }
}
