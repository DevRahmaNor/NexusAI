import { desc, eq, inArray } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { db } from "@/db/drizzle";
import { conversation, message } from "@/db/schema";
import {
  createConversation,
  getUserConversations,
} from "@/lib/chat-store";

export async function GET(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get only this user's conversations.
    const userConversations = await db
      .select({
        id: conversation.id,
        title: conversation.title,
      })
      .from(conversation)
      .where(eq(conversation.userId, userId))
      .orderBy(desc(conversation.updatedAt));

    // Do not run an empty cleanup query if the user has no chats.
    if (userConversations.length > 0) {
      const conversationIds = userConversations.map((item) => item.id);

      const savedMessages = await db
        .select({ conversationId: message.conversationId })
        .from(message)
        .where(inArray(message.conversationId, conversationIds));

      const conversationsWithMessages = new Set(
        savedMessages.map((item) => item.conversationId),
      );

      const emptyConversations = userConversations.filter(
        (item) => !conversationsWithMessages.has(item.id),
      );

      // Keep the newest empty conversation.
      // Delete older empty conversations only.
      // Never delete a conversation that contains messages.
      const emptyIdsToDelete = emptyConversations
        .slice(1)
        .map((item) => item.id);

      if (emptyIdsToDelete.length > 0) {
        await db
          .delete(conversation)
          .where(
            inArray(conversation.id, emptyIdsToDelete),
          );
      }

      // Give the remaining empty conversation a clean title if needed.
      const newestEmpty = emptyConversations[0];

      if (
        newestEmpty &&
        (
          newestEmpty.title.trim() === "New Conversation" ||
          /^[.\s]+$/.test(newestEmpty.title)
        )
      ) {
        await db
          .update(conversation)
          .set({
            title: "New Chat",
            updatedAt: new Date(),
          })
          .where(
            eq(conversation.id, newestEmpty.id),
          );
      }
    }

    const conversations = await getUserConversations(userId);

    return Response.json({ conversations });
  } catch (error) {
    console.error("Get conversations error:", error);

    return Response.json(
      { error: "Failed to load conversations" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    let title = "New Chat";

    try {
      const body = await req.json();

      if (typeof body.title === "string" && body.title.trim()) {
        title = body.title.trim().slice(0, 100);
      }
    } catch {
      // Keep the default title when no JSON body is provided.
    }

    const id = await createConversation(session.user.id, title);

    return Response.json({ id, title }, { status: 201 });
  } catch (error) {
    console.error("Create conversation error:", error);

    return Response.json(
      { error: "Failed to create conversation" },
      { status: 500 },
    );
  }
}