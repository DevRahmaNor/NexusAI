import type { ReactNode } from "react";
import ChatSidebar from "@/components/chat-sidebar";

interface ChatLayoutProps {
  children: ReactNode;
}

export default function ChatLayout({ children }: ChatLayoutProps) {
  return (
    <div className="min-h-screen md:pl-64">
      <ChatSidebar />
      {children}
    </div>
  );
}