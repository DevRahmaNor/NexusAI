"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Bot,
  MessageSquare,
  Plus,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Trash2,
  X,
  LoaderCircle,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface ConversationItem {
  id: string;
  title: string;
  updatedAt: string | Date;
}

export default function ChatSidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const [conversations, setConversations] = useState<
    ConversationItem[]
  >([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const creatingRef = useRef(false);

  const currentId = pathname.match(/^\/chat\/([^/]+)/)?.[1];

  const loadConversations = useCallback(async () => {
    try {
      const response = await fetch("/api/conversations", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Could not load conversations");
      }

      const data = await response.json();

      setConversations(data.conversations ?? []);
      setErrorMessage("");
    } catch {
      setErrorMessage("Chat history lama soo shuban karin.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadConversations();
  }, [loadConversations, pathname]);

  // Refresh history when a chat title changes elsewhere.
  useEffect(() => {
    const handleConversationsUpdated = () => {
      void loadConversations();
    };

    window.addEventListener(
      "conversations-updated",
      handleConversationsUpdated,
    );

    return () => {
      window.removeEventListener(
        "conversations-updated",
        handleConversationsUpdated,
      );
    };
  }, [loadConversations]);

  async function newChat() {
    if (creatingRef.current) return;

    creatingRef.current = true;
    setCreating(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/conversations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });

      const data = await response.json();

      if (!response.ok || !data.id) {
        throw new Error("Could not create a conversation");
      }

      setOpen(false);
      router.push(`/chat/${data.id}`);
    } catch {
      setErrorMessage("Sheeko cusub lama abuuri karin.");
    } finally {
      creatingRef.current = false;
      setCreating(false);
    }
  }

  function startRename(item: ConversationItem) {
    setErrorMessage("");
    setEditingId(item.id);
    setEditingTitle(item.title);
  }

  async function saveRename(item: ConversationItem) {
    const title = editingTitle.trim();

    if (!title || title === item.title) {
      setEditingId(null);
      setEditingTitle("");
      return;
    }

    if (title.length > 100) {
      setErrorMessage("Magacu waa inuusan ka badnaan 100 xaraf.");
      return;
    }

    if (busyId) return;

    setBusyId(item.id);
    setErrorMessage("");

    try {
      const response = await fetch(
        `/api/conversations/${item.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title }),
        },
      );

      if (!response.ok) {
        throw new Error("Rename failed");
      }

      setConversations((previous) =>
        previous.map((chat) =>
          chat.id === item.id ? { ...chat, title } : chat,
        ),
      );

      setEditingId(null);
      setEditingTitle("");

      window.dispatchEvent(
        new CustomEvent("conversations-updated"),
      );

      router.refresh();
    } catch {
      setErrorMessage("Magaca sheekada lama beddeli karin.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteChat(item: ConversationItem) {
    if (busyId) return;

    setBusyId(item.id);
    setErrorMessage("");

    try {
      const response = await fetch(
        `/api/conversations/${item.id}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setConversations((previous) =>
        previous.filter((chat) => chat.id !== item.id),
      );

      if (editingId === item.id) {
        setEditingId(null);
        setEditingTitle("");
      }

      window.dispatchEvent(
        new CustomEvent("conversations-updated"),
      );

      if (currentId === item.id) {
        const newResponse = await fetch("/api/conversations", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        });

        const newData = await newResponse.json();

        if (newResponse.ok && newData.id) {
          router.push(`/chat/${newData.id}`);
        } else {
          router.push("/dashboard");
        }

        return;
      }

      router.refresh();
    } catch {
      setErrorMessage("Sheekada lama tirtiri karin.");
    } finally {
      setBusyId(null);
    }
  }

  const filteredConversations = conversations.filter((item) =>
    item.title
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-blue-100 bg-white text-slate-900 shadow-xl shadow-blue-100/20 transition-transform duration-200 md:w-64 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand header */}
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-blue-100 px-4">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              router.push("/dashboard");
            }}
            className="flex items-center gap-3 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md shadow-blue-500/20">
              <Bot className="h-5 w-5 text-white" />
            </span>

            <span>
              <span className="block text-sm font-bold text-slate-950">
                Nexus<span className="text-blue-600">AI</span>
              </span>
              <span className="block text-[10px] text-slate-500">
                AI workspace
              </span>
            </span>
          </button>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-700 md:hidden"
          >
            <X className="h-4 w-4" />
          </button>

          <span className="hidden text-blue-300 md:block">
            <PanelLeftClose className="h-4 w-4" />
          </span>
        </div>

        {/* New Chat */}
        <div className="shrink-0 p-3">
          <Button
            type="button"
            onClick={newChat}
            disabled={creating}
            className="h-10 w-full justify-start gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition hover:from-blue-700 hover:to-indigo-700"
          >
            {creating ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            New Chat
          </Button>
        </div>

        {/* Search */}
        <div className="shrink-0 px-3 pb-3">
          <div className="flex h-9 items-center gap-2 rounded-xl border border-blue-100 bg-slate-50 px-3 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/10">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search chats..."
              aria-label="Search chat history"
              className="min-w-0 flex-1 bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400"
            />

            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="text-slate-400 transition hover:text-blue-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Conversation list */}
        <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
          <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Your conversations
          </p>

          {errorMessage && (
            <p className="mx-2 mb-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs leading-5 text-red-600">
              {errorMessage}
            </p>
          )}

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-8 text-xs text-slate-500">
              <LoaderCircle className="h-4 w-4 animate-spin text-blue-500" />
              Loading history...
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <MessageSquare className="mx-auto mb-2 h-5 w-5 text-blue-300" />
              <p className="text-xs text-slate-500">
                {search
                  ? "No matching chats"
                  : "No conversations yet"}
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredConversations.map((item) => {
                const active = currentId === item.id;
                const busy = busyId === item.id;
                const editing = editingId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`group rounded-xl border px-2 py-1 transition ${
                      active
                        ? "border-blue-100 bg-blue-50"
                        : "border-transparent hover:border-blue-50 hover:bg-slate-50"
                    }`}
                  >
                    {editing ? (
                      <form
                        className="flex items-center gap-1 py-1"
                        onSubmit={(event) => {
                          event.preventDefault();
                          void saveRename(item);
                        }}
                      >
                        <input
                          autoFocus
                          value={editingTitle}
                          onChange={(event) =>
                            setEditingTitle(event.target.value)
                          }
                          maxLength={100}
                          aria-label="New conversation name"
                          className="min-w-0 flex-1 rounded-md border border-blue-200 bg-white px-2 py-1.5 text-xs text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
                        />

                        <button
                          type="submit"
                          aria-label="Save name"
                          title="Save"
                          disabled={!editingTitle.trim() || busy}
                          className="rounded-md p-1.5 text-emerald-600 transition hover:bg-emerald-50 disabled:opacity-40"
                        >
                          <Check className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          aria-label="Cancel rename"
                          title="Cancel"
                          onClick={() => {
                            setEditingId(null);
                            setEditingTitle("");
                          }}
                          className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </form>
                    ) : (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            router.push(`/chat/${item.id}`);
                          }}
                          title={item.title}
                          className="flex min-w-0 flex-1 items-center gap-2.5 py-2 text-left"
                        >
                          <MessageSquare
                            className={`h-4 w-4 shrink-0 ${
                              active
                                ? "text-blue-600"
                                : "text-slate-400"
                            }`}
                          />

                          <span
                            className={`truncate text-xs ${
                              active
                                ? "font-semibold text-blue-700"
                                : "text-slate-600"
                            }`}
                          >
                            {item.title}
                          </span>
                        </button>

                        <div className="flex shrink-0 items-center">
                          {busy ? (
                            <LoaderCircle className="h-3.5 w-3.5 animate-spin text-blue-500" />
                          ) : (
                            <>
                              <button
                                type="button"
                                aria-label={`Rename ${item.title}`}
                                title="Rename"
                                onClick={() => startRename(item)}
                                className="rounded-md p-1.5 text-slate-400 transition hover:bg-blue-100 hover:text-blue-700 md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>

                              <button
                                type="button"
                                aria-label={`Delete ${item.title}`}
                                title="Delete"
                                onClick={() => void deleteChat(item)}
                                className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar footer */}
        <div className="shrink-0 border-t border-blue-100 px-4 py-3">
          <p className="text-[10px] text-slate-500">
            Your chats are saved to your account.
          </p>
        </div>
      </aside>

      {/* Mobile sidebar toggle */}
      {!open && (
        <button
          type="button"
          aria-label="Open chat sidebar"
          title="Open chat history"
          onClick={() => setOpen(true)}
          className="fixed left-3 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-xl border border-blue-100 bg-white text-slate-600 shadow-md shadow-blue-100/30 transition hover:bg-blue-50 hover:text-blue-700 md:hidden"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
