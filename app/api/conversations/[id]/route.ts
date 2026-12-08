
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { db } from "@/db/drizzle";
import { conversation } from "@/db/schema";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  req: Request,
  { params }: RouteContext,
) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return new Response("Unauthorized", {
        status: 401,
      });
    }

    const { id } = await params;
    const body = await req.json();

    if (typeof body.title !== "string") {
      return new Response("A valid title is required", {
        status: 400,
      });
    }

    const title = body.title.trim();

    if (!title || title.length > 100) {
      return new Response(
        "Title must contain between 1 and 100 characters",
        { status: 400 },
      );
    }

    const updated = await db
      .update(conversation)
      .set({
        title,
        updatedAt: new Date(),
      })
      .where(eq(conversation.id, id))
      .returning({
        id: conversation.id,
        title: conversation.title,
      });

    if (
      updated.length === 0 ||
      !(await getOwnedConversation(id, session.user.id))
    ) {
      return new Response("Conversation not found", {
        status: 404,
      });
    }

    return Response.json({
      success: true,
      conversation: updated[0],
    });
  } catch (error) {
    console.error("Failed to update conversation title:", error);

    return new Response("Internal Server Error", {
      status: 500,
    });
  }
}

async function getOwnedConversation(
  id: string,
  userId: string,
) {
  const result = await db
    .select({
      id: conversation.id,
    })
    .from(conversation)
    .where(eq(conversation.id, id))
    .limit(1);

  if (result.length === 0) {
    return false;
  }

  const owner = await db
    .select({
      userId: conversation.userId,
    })
    .from(conversation)
    .where(eq(conversation.id, id))
    .limit(1);

  return owner[0]?.userId === userId;
}

export async function DELETE(
  req: Request,
  { params }: RouteContext,
) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      return new Response("Unauthorized", {
        status: 401,
      });
    }

    const { id } = await params;

    const deleted = await db
      .delete(conversation)
      .where(eq(conversation.id, id))
      .returning({
        id: conversation.id,
        userId: conversation.userId,
      });

    if (deleted.length === 0) {
      return new Response("Conversation not found", {
        status: 404,
      });
    }

    if (deleted[0].userId !== session.user.id) {
      return new Response("Conversation not found", {
        status: 404,
      });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Failed to delete conversation:", error);

    return new Response("Internal Server Error", {
      status: 500,
    });
  }
}
