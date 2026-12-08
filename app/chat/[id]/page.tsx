import {
  loadChat,
  getConversation,
} from "@/lib/chat-store";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import Chat from "@/components/chat";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ChatPage({
  params,
}: PageProps) {
  const { id } = await params;

  // Check authenticated session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Redirect unauthenticated users
  if (!session) {
    redirect("/login");
  }

  // Verify that this conversation belongs to the user
  const conversation = await getConversation(
    id,
    session.user.id
  );

  if (!conversation) {
    redirect("/chat");
  }

  // Load conversation messages
  const initialMessages = await loadChat(id);

  return (
    <Chat
      conversationId={id}
      initialMessages={initialMessages}
      conversationTitle={conversation.title}
    />
  );
}