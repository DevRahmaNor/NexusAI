"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import {
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  Home,
  LogOut,
  UserRound,
  Mail,
  CalendarDays,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  XCircle,
  Menu,
  X,
  ChevronRight,
  Settings,
  Activity,
  Code2,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [isSigningOut, setIsSigningOut] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [session, isPending, router]);

  const handleSignOut = async () => {
    if (isSigningOut) return;

    setIsSigningOut(true);

    try {
      await signOut();
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Sign out error:", error);
      setIsSigningOut(false);
    }
  };

  const navigateTo = (path: string) => {
    setMobileMenuOpen(false);
    router.push(path);
  };

  if (isPending || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-200">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  const user = session.user;

  const initials =
    user.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join("")
      .toUpperCase() || "U";

  const accountCreated = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Not available";

  const navigation = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
      active: true,
    },
    {
      label: "AI Chat",
      icon: MessageSquare,
      path: "/chat",
      active: false,
    },
    {
      label: "Authentication Test",
      icon: ShieldCheck,
      path: "/test-auth",
      active: false,
    },
    {
      label: "Home",
      icon: Home,
      path: "/",
      active: false,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 lg:hidden">
        <button
          onClick={() => navigateTo("/dashboard")}
          className="flex items-center gap-2"
          aria-label="Go to dashboard"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Sparkles className="h-5 w-5" />
          </span>

          <span className="text-lg font-bold tracking-tight text-slate-900">
            Nexus<span className="text-blue-600">AI</span>
          </span>
        </button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="border-slate-200 text-slate-700"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
      </header>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white text-slate-900 shadow-sm transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Logo */}
          <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
            <button
              onClick={() => navigateTo("/dashboard")}
              className="flex items-center gap-3"
              aria-label="Go to dashboard"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-200">
                <Sparkles className="h-6 w-6 text-white" />
              </span>

              <span className="text-xl font-bold tracking-tight text-slate-900">
                Nexus<span className="text-blue-600">AI</span>
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 lg:hidden"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation heading */}
          <div className="px-5 pb-3 pt-8">
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Workspace
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 px-4">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  onClick={() => navigateTo(item.path)}
                  className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-all ${
                    item.active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="flex-1">{item.label}</span>

                  {item.active && (
                    <ChevronRight className="h-4 w-4 text-blue-100" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar promo */}
          <div className="mx-4 mb-5 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100">
              <Code2 className="h-5 w-5 text-blue-600" />
            </div>

            <p className="font-semibold text-slate-900">AI workspace</p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Your personal space for AI-powered conversations.
            </p>

            <button
              onClick={() => navigateTo("/chat")}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Open AI Chat
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Sidebar user */}
          <div className="border-t border-slate-100 p-4">
            <div className="flex items-center gap-3 rounded-xl p-2">
              <Avatar className="h-10 w-10 border border-blue-100">
                <AvatarImage
                  src={user.image || undefined}
                  alt={user.name || "User"}
                />
                <AvatarFallback className="bg-blue-600 font-semibold text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {user.name}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {user.email}
                </p>
              </div>

              <button
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                aria-label="Sign out"
                title="Sign out"
              >
                {isSigningOut ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogOut className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile sidebar backdrop */}
        {mobileMenuOpen && (
          <button
            className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[1px] lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation"
          />
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          {/* Desktop Topbar */}
          <div className="hidden h-20 items-center justify-between border-b border-slate-200 bg-white px-8 lg:flex xl:px-10">
            <div>
              <p className="text-sm text-slate-500">
                Workspace / Overview
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                Your personal workspace
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  {user.name}
                </p>
                <p className="text-xs text-slate-500">Account overview</p>
              </div>

              <Avatar className="h-10 w-10 border border-blue-100">
                <AvatarImage
                  src={user.image || undefined}
                  alt={user.name || "User"}
                />
                <AvatarFallback className="bg-blue-100 font-semibold text-blue-700">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>

          <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8 xl:p-10">
            {/* Welcome banner */}
            <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 p-6 text-white shadow-xl shadow-blue-100 sm:p-9">
              <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-32 right-36 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />

              <div className="relative z-10 flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
                <div className="max-w-2xl">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50">
                    <Sparkles className="h-3.5 w-3.5" />
                    Your AI workspace
                  </div>

                  <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Welcome back,{" "}
                    {user.name?.trim().split(/\s+/)[0] || "there"}!
                  </h1>

                  <p className="mt-3 max-w-lg text-sm leading-6 text-blue-50 sm:text-base">
                    Manage your account, explore your workspace, and continue
                    your AI-powered conversations.
                  </p>

                  <Button
                    onClick={() => navigateTo("/chat")}
                    className="mt-6 h-11 gap-2 rounded-xl bg-white px-5 font-semibold text-blue-700 shadow-sm hover:bg-blue-50"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Start AI Chat
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>

                <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-[2rem] border border-white/25 bg-white/10 shadow-inner backdrop-blur sm:flex">
                  <div className="flex h-24 w-24 items-center justify-center rounded-[1.5rem] bg-white/15">
                    <Sparkles className="h-12 w-12 text-white" />
                  </div>
                </div>
              </div>
            </section>

            {/* Page heading */}
            <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  Dashboard overview
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Here&apos;s your account information at a glance.
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Session active
              </div>
            </section>

            {/* Stats cards */}
            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <Card className="rounded-2xl border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">
                <CardContent className="flex items-start justify-between p-6">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Account status
                    </p>
                    <h3 className="mt-3 text-2xl font-bold text-slate-900">
                      Active
                    </h3>
                    <p className="mt-2 text-xs text-slate-500">
                      You&apos;re signed in successfully
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Activity className="h-6 w-6" />
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">
                <CardContent className="flex items-start justify-between p-6">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Email verification
                    </p>
                    <h3 className="mt-3 text-2xl font-bold text-slate-900">
                      {user.emailVerified ? "Verified" : "Pending"}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500">
                      {user.emailVerified
                        ? "Your email is verified"
                        : "Your email is not verified yet"}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      user.emailVerified
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {user.emailVerified ? (
                      <ShieldCheck className="h-6 w-6" />
                    ) : (
                      <Mail className="h-6 w-6" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md sm:col-span-2 xl:col-span-1">
                <CardContent className="flex items-start justify-between p-6">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Member since
                    </p>
                    <h3 className="mt-3 text-2xl font-bold text-slate-900">
                      {accountCreated}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500">
                      Your account creation date
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                    <CalendarDays className="h-6 w-6" />
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Main cards */}
            <section className="grid items-start gap-6 xl:grid-cols-5">
              {/* Profile information */}
              <Card className="overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm xl:col-span-3">
                <CardHeader className="border-b border-slate-100 px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <UserRound className="h-5 w-5" />
                    </div>

                    <div>
                      <CardTitle className="text-lg text-slate-900">
                        Profile information
                      </CardTitle>
                      <CardDescription className="mt-1">
                        Your personal account details
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
                    <Avatar className="h-20 w-20 border-4 border-blue-50 shadow-sm">
                      <AvatarImage
                        src={user.image || undefined}
                        alt={user.name || "User profile"}
                      />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-700 text-xl font-bold text-white">
                        {initials}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <h3 className="break-words text-xl font-bold text-slate-900">
                        {user.name}
                      </h3>
                      <p className="mt-1 break-all text-sm text-slate-500">
                        {user.email}
                      </p>

                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Authenticated user
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5 pt-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                          <UserRound className="h-4 w-4" />
                        </div>
                        <span className="text-sm text-slate-500">
                          User ID
                        </span>
                      </div>

                      <span
                        title={user.id}
                        className="max-w-full break-all text-left font-mono text-xs text-slate-700 sm:max-w-[65%] sm:text-right"
                      >
                        {user.id}
                      </span>
                    </div>

                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                          <Mail className="h-4 w-4" />
                        </div>
                        <span className="text-sm text-slate-500">
                          Email status
                        </span>
                      </div>

                      <span
                        className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          user.emailVerified
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {user.emailVerified ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" />
                        )}
                        {user.emailVerified ? "Verified" : "Not verified"}
                      </span>
                    </div>

                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                          <CalendarDays className="h-4 w-4" />
                        </div>
                        <span className="text-sm text-slate-500">
                          Account created
                        </span>
                      </div>

                      <span className="text-sm font-medium text-slate-700">
                        {accountCreated}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick actions */}
              <Card className="rounded-2xl border-slate-200 bg-white shadow-sm xl:col-span-2">
                <CardHeader className="border-b border-slate-100 px-6 py-5">
                  <CardTitle className="text-lg text-slate-900">
                    Quick actions
                  </CardTitle>
                  <CardDescription>
                    Jump straight to what you need.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 p-5">
                  <button
                    onClick={() => navigateTo("/chat")}
                    className="group flex w-full items-center gap-4 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-200 transition group-hover:scale-105">
                      <MessageSquare className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900">AI Chat</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Start a conversation with AI
                      </p>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-blue-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>

                  <button
                    onClick={() => navigateTo("/test-auth")}
                    className="group flex w-full items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-blue-200 hover:bg-blue-50/50"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition group-hover:scale-105">
                      <ShieldCheck className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900">
                        Test authentication
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Check your authentication setup
                      </p>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </button>

                  <button
                    onClick={() => navigateTo("/")}
                    className="group flex w-full items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-blue-200 hover:bg-blue-50"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:scale-105">
                      <Home className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900">
                        Home page
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Return to the main website
                      </p>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </button>

                  <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                    <Settings className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Account security
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Keep your login credentials private and sign out when
                        using a shared computer.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Session information */}
            <details className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Code2 className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Session information
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Technical details for development and debugging
                    </p>
                  </div>
                </div>

                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-90" />
              </summary>

              <div className="border-t border-slate-100 p-5 sm:p-6">
                <p className="mb-3 text-xs leading-5 text-amber-700">
                  Development information only. Avoid sharing session tokens
                  or other private authentication data.
                </p>

                <pre className="max-h-96 overflow-auto rounded-xl bg-slate-950 p-4 text-xs leading-6 text-blue-200">
                  {JSON.stringify(
                    {
                      user: session.user,
                      session: {
                        expiresAt: session.session.expiresAt,
                        createdAt: session.session.createdAt,
                        updatedAt: session.session.updatedAt,
                      },
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </details>

            {/* Footer */}
            <footer className="flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {new Date().getFullYear()} NexusAI. Your AI workspace.
              </p>

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Authentication service connected
              </div>
            </footer>

            {/* Sign out */}
            <div className="flex justify-end pb-5">
              <Button
                variant="outline"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="gap-2 rounded-xl border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                {isSigningOut ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogOut className="h-4 w-4" />
                )}

                {isSigningOut ? "Signing out..." : "Sign out"}
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}