"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import ChatSidebar from "@/components/chat-sidebar";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Send,
  Bot,
  User,
  AlertCircle,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  LoaderCircle,
} from "lucide-react";
import { Streamdown } from "streamdown";

interface ChatProps {
  conversationId: string;
  initialMessages?: UIMessage[];
  conversationTitle?: string;
}

export default function Chat({
  conversationId,
  initialMessages = [],
  conversationTitle,
}: ChatProps) {
  const { data: session } = useSession();
  const router = useRouter();

  const [input, setInput] = useState("");
  const [chatTitle, setChatTitle] = useState(
    conversationTitle || "New Chat",
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const titleUpdatedRef = useRef(false);
  const sendingRef = useRef(false);

  const { messages, sendMessage, status, error, stop } = useChat({
    id: conversationId,
    messages: initialMessages,
    transport: new DefaultChatTransport({
      api: "/api/chat",
      prepareSendMessagesRequest({ messages, id }) {
        return {
          body: {
            message: messages[messages.length - 1],
            id,
          },
        };
      },
    }),
  });

  // Keep the displayed title in sync when opening another conversation.
  useEffect(() => {
    setChatTitle(conversationTitle || "New Chat");

    titleUpdatedRef.current = Boolean(
      conversationTitle &&
        ![
          "New Chat",
          "New Conversation",
          "New conversation",
        ].includes(conversationTitle.trim()),
    );
  }, [conversationId, conversationTitle]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, status]);

  function generateChatTitle(text: string) {
    const cleaned = text
      .trim()
      .replace(/\s+/g, " ")
      .replace(/[.!?]+$/, "");

    if (!cleaned) return "New Chat";

    const lower = cleaned.toLowerCase();

    let title = cleaned;

    if (lower.startsWith("what is ")) {
      title = `About ${cleaned.slice(8)}`;
    } else if (lower.startsWith("what are ")) {
      title = `About ${cleaned.slice(9)}`;
    } else if (lower.startsWith("explain ")) {
      title = `Explain ${cleaned.slice(8)}`;
    } else {
      title =
        cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    }

    if (title.length > 50) {
      title = `${title.slice(0, 47).trim()}...`;
    }

    return title;
  }

  async function handleSendMessage(text: string) {
    const cleaned = text.trim();

    if (!cleaned || status !== "ready" || sendingRef.current) {
      return;
    }

    sendingRef.current = true;
    setInput("");

    try {
      const isDefaultTitle = [
        "New Chat",
        "New Conversation",
        "New conversation",
      ].includes(chatTitle.trim());

      // Generate a title only for a new conversation.
      if (isDefaultTitle && !titleUpdatedRef.current) {
        const newTitle = generateChatTitle(cleaned);

        setChatTitle(newTitle);

        try {
          const response = await fetch(
            `/api/conversations/${conversationId}`,
            {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                title: newTitle,
              }),
            },
          );

          if (response.ok) {
            titleUpdatedRef.current = true;

            window.dispatchEvent(
              new CustomEvent("conversations-updated"),
            );

            router.refresh();
          } else {
            setChatTitle(conversationTitle || "New Chat");
          }
        } catch {
          setChatTitle(conversationTitle || "New Chat");
        }
      }

      await sendMessage({ text: cleaned });
    } finally {
      sendingRef.current = false;
    }
  }

  if (!session) {
    return null;
  }

  return (
    <main className="relative flex h-screen flex-col overflow-hidden bg-white text-slate-900 md:pl-64">
      <ChatSidebar />

      {/* Soft blue background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/30 blur-[120px]" />
        <div className="absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-indigo-200/25 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-200/30 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-blue-100 bg-white/90 px-4 py-4 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
              <Bot className="h-6 w-6 text-white" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-bold text-slate-950 sm:text-lg">
                {chatTitle}
              </h1>

              <p className="flex items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                AI Assistant
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 sm:flex">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span className="text-xs font-semibold text-blue-700">
                NexusAI
              </span>
            </div>

            <Avatar className="h-9 w-9 border border-blue-100">
              <AvatarImage src={session.user.image || ""} />
              <AvatarFallback className="bg-blue-100 text-sm font-semibold text-blue-700">
                {session.user.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>

            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/dashboard")}
              className="h-9 gap-2 rounded-xl border-blue-100 bg-white px-3 text-xs text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:px-4 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main messages section */}
      <section className="relative z-10 flex-1 overflow-y-auto px-3 py-6 sm:px-6 sm:py-8">
        <div className="mx-auto max-w-4xl space-y-5">
          {/* Welcome screen */}
          {messages.length === 0 && (
            <div className="flex min-h-[55vh] flex-col items-center justify-center px-4 text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-xl shadow-blue-100/50">
                <Bot className="h-10 w-10 text-blue-600" />
              </div>

              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-600">
                <Sparkles className="h-4 w-4" />
                Your AI assistant
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                What can I help you with?
              </h2>

              <p className="mt-3 max-w-md text-sm leading-6 text-slate-500 sm:text-base">
                Ask a question, explore an idea, or get help with
                your next project. Let&apos;s get started.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-2">
                {[
                  "Explain a concept",
                  "Help me write code",
                  "Brainstorm ideas",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setInput(suggestion)}
                    className="rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-medium text-slate-600 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 sm:text-sm"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat messages */}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              {message.role !== "user" && (
                <Avatar className="mt-1 h-8 w-8 shrink-0 border border-blue-100">
                  <AvatarFallback className="bg-blue-50">
                    <Bot className="h-4 w-4 text-blue-600" />
                  </AvatarFallback>
                </Avatar>
              )}

              <div
                className={`w-fit min-w-0 max-w-[88%] rounded-2xl px-4 py-3 sm:max-w-[42rem] sm:px-5 ${
                  message.role === "user"
                    ? "rounded-tr-md bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/10"
                    : "rounded-tl-md border border-blue-100 bg-white text-slate-800 shadow-sm shadow-blue-100/40"
                }`}
              >
                <div
                  className={`mb-1 text-[10px] font-semibold uppercase tracking-wider ${
                    message.role === "user"
                      ? "text-blue-100"
                      : "text-slate-400"
                  }`}
                >
                  {message.role === "user" ? "You" : "NexusAI"}
                </div>

                <div className="min-w-0 break-words text-sm leading-5">
                  {message.parts.map((part, i) => {
                    switch (part.type) {
                      case "text":
                        return message.role === "assistant" ? (
                          <Streamdown
                            key={i}
                            className="!m-0 !max-w-none !text-sm !leading-5 prose-headings:!mt-2 prose-headings:!mb-1 prose-headings:!leading-5 prose-p:!my-1 prose-p:!leading-5 prose-ul:!my-1 prose-ol:!my-1 prose-li:!my-0 prose-li:!leading-5 prose-strong:text-slate-900 prose-headings:text-blue-700 prose-p:text-slate-700 prose-li:text-slate-700 prose-li:marker:text-blue-500 prose-a:text-blue-600 prose-code:rounded prose-code:bg-blue-50 prose-code:px-1 prose-code:py-0.5 prose-code:text-indigo-700 prose-pre:!my-2 prose-pre:overflow-x-auto prose-pre:border prose-pre:border-blue-100 prose-pre:bg-slate-50 prose-blockquote:!my-1 prose-blockquote:border-blue-400 prose-hr:!my-2"
                            parseIncompleteMarkdown={true}
                          >
                            {part.text}
                          </Streamdown>
                        ) : (
                          <span
                            key={i}
                            className="whitespace-pre-wrap"
                          >
                            {part.text}
                          </span>
                        );

                      default:
                        return null;
                    }
                  })}
                </div>
              </div>

              {message.role === "user" && (
                <Avatar className="mt-1 h-8 w-8 shrink-0 border border-blue-100">
                  <AvatarImage src={session.user.image || ""} />
                  <AvatarFallback className="bg-blue-600 text-white">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}

          {/* Loading status */}
          {(status === "submitted" || status === "streaming") && (
            <div className="flex items-start gap-3">
              <Avatar className="mt-1 h-8 w-8 shrink-0 border border-blue-100">
                <AvatarFallback className="bg-blue-50">
                  <Bot className="h-4 w-4 text-blue-600" />
                </AvatarFallback>
              </Avatar>

              <div className="w-fit max-w-[88%] rounded-2xl rounded-tl-md border border-blue-100 bg-white px-4 py-3 shadow-sm">
                <div className="flex flex-wrap items-center gap-3">
                  {status === "submitted" && (
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 [animation-delay:100ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-500 [animation-delay:200ms]" />
                    </div>
                  )}

                  {status === "streaming" && (
                    <LoaderCircle className="h-4 w-4 animate-spin text-blue-600" />
                  )}

                  <span className="text-sm text-slate-500">
                    {status === "submitted"
                      ? "AI is thinking..."
                      : "AI is responding..."}
                  </span>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => stop()}
                    className="h-7 rounded-lg px-2 text-xs text-blue-600 hover:bg-blue-50 hover:text-blue-800"
                  >
                    Stop
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="flex items-start gap-3">
              <Avatar className="mt-1 h-8 w-8 shrink-0 border border-red-200">
                <AvatarFallback className="bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                </AvatarFallback>
              </Avatar>

              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-red-700">
                    Something went wrong
                  </p>
                  <p className="mt-1 text-xs text-red-600/80">
                    Please check your connection and try again.
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.reload()}
                  className="shrink-0 rounded-lg border-red-200 bg-white text-red-600 hover:bg-red-100 hover:text-red-700"
                >
                  <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                  Retry
                </Button>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </section>

      {/* Message input */}
      <footer className="relative z-10 border-t border-blue-100 bg-white/95 px-3 py-4 backdrop-blur-xl sm:px-6 sm:py-5">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void handleSendMessage(input);
          }}
          className="mx-auto max-w-4xl"
        >
          <div className="flex items-end gap-2 rounded-2xl border border-blue-100 bg-white p-2 shadow-lg shadow-blue-100/40 transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-500/10 sm:gap-3 sm:p-3">
            <textarea
              aria-label="Type your message"
              rows={1}
              value={input}
              placeholder="Message NexusAI..."
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault();
                  void handleSendMessage(input);
                }
              }}
              disabled={status !== "ready"}
              className="max-h-40 min-h-11 flex-1 resize-y bg-transparent px-2 py-3 text-sm leading-6 text-slate-900 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed"
            />

            <Button
              type="submit"
              aria-label="Send message"
              disabled={status !== "ready" || !input.trim()}
              className="h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-0 text-white shadow-lg shadow-blue-600/20 transition hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>

          <p className="mt-3 text-center text-[11px] text-slate-500 sm:text-xs">
            NexusAI can make mistakes. Check important information.
            <span className="hidden sm:inline">
              {" "}Press Enter to send, Shift + Enter for a new line.
            </span>
          </p>
        </form>
      </footer>
    </main>
  );
}
