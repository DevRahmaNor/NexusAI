import { UIMessage } from "ai";
import { desc, eq } from "drizzle-orm";
import { nanoid } from "nanoid";

import { db } from "@/db/drizzle";
import { conversation, message } from "@/db/schema";

export async function createConversation(
  userId: string,
  title?: string,
): Promise<string> {
  const conversationId = nanoid();

  await db.insert(conversation).values({
    id: conversationId,
    title: title?.trim() || "New Chat",
    userId,
  });

  return conversationId;
}

export async function loadChat(
  conversationId: string,
): Promise<UIMessage[]> {
  const messages = await db
    .select()
    .from(message)
    .where(eq(message.conversationId, conversationId))
    .orderBy(message.createdAt);

  return messages.map((msg) => ({
    id: msg.id,
    role: msg.role as "user" | "assistant",
    parts: [
      {
        type: "text" as const,
        text: msg.content,
      },
    ],
  }));
}

export async function loadMessages(
  conversationId: string,
): Promise<UIMessage[]> {
  return loadChat(conversationId);
}

export async function saveChat({
  chatId,
  messages,
}: {
  chatId: string;
  messages: UIMessage[];
}): Promise<void> {
  const conv = await db
    .select({ userId: conversation.userId })
    .from(conversation)
    .where(eq(conversation.id, chatId))
    .limit(1);

  if (conv.length === 0) {
    throw new Error("Conversation not found");
  }

  const existingMessages = await db
    .select({ id: message.id })
    .from(message)
    .where(eq(message.conversationId, chatId));

  const existingIds = new Set(existingMessages.map((item) => item.id));

  const newMessages = messages
    .filter((msg) => !existingIds.has(msg.id))
    .map((msg) => {
      const textPart = msg.parts.find(
        (part) => part.type === "text",
      );

      return {
        id: msg.id,
        content: textPart?.text?.trim() ?? "",
        role: msg.role,
        conversationId: chatId,
        userId: conv[0].userId,
      };
    })
    .filter((msg) => {
      // Do not save empty assistant responses.
      // Keep user messages even when their content is empty.
      return msg.role !== "assistant" || msg.content.length > 0;
    });

  if (newMessages.length > 0) {
    await db.insert(message).values(newMessages);
  }

  await db
    .update(conversation)
    .set({ updatedAt: new Date() })
    .where(eq(conversation.id, chatId));
}

export async function saveMessages(
  conversationId: string,
  messages: UIMessage[],
  _userId: string,
): Promise<void> {
  return saveChat({
    chatId: conversationId,
    messages,
  });
}

export async function getUserConversations(userId: string) {
  return db
    .select()
    .from(conversation)
    .where(eq(conversation.userId, userId))
    .orderBy(desc(conversation.updatedAt));
}

export async function getConversation(
  conversationId: string,
  userId: string,
) {
  const result = await db
    .select()
    .from(conversation)
    .where(eq(conversation.id, conversationId))
    .limit(1);

  const conv = result[0];

  if (!conv || conv.userId !== userId) {
    return null;
  }

  return conv;
}