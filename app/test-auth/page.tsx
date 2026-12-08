"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signUp, signIn, signOut } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import {
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  Home,
  LogOut,
  Sparkles,
  Mail,
  LockKeyhole,
  UserRound,
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowUpRight,
  Menu,
  X,
  ChevronRight,
  FlaskConical,
  Eye,
  EyeOff,
} from "lucide-react";

type Notice = {
  type: "success" | "error" | "info";
  text: string;
} | null;

export default function TestAuthPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const [loadingAction, setLoadingAction] = useState<
    "signup" | "signin" | "google" | "signout" | null
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!isPending && session) {
      // The page remains accessible when signed in so authentication
      // status and sign-out can be tested.
    }
  }, [isPending, session]);

  const navigateTo = (path: string) => {
    setMobileMenuOpen(false);
    router.push(path);
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(null);
    setLoadingAction("signup");

    try {
      const result = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (result.error) {
        setNotice({
          type: "error",
          text: result.error.message || "Sign up failed. Please try again.",
        });
        return;
      }

      setNotice({
        type: "success",
        text: "Account created successfully!",
      });
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong during sign up.",
      });
    } finally {
      setLoadingAction(null);
    }
  };

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(null);
    setLoadingAction("signin");

    try {
      const result = await signIn.email({
        email: email.trim(),
        password,
      });

      if (result.error) {
        setNotice({
          type: "error",
          text: result.error.message || "Sign in failed. Check your credentials.",
        });
        return;
      }

      setNotice({
        type: "success",
        text: "Signed in successfully!",
      });
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong during sign in.",
      });
    } finally {
      setLoadingAction(null);
    }
  };

  const handleGoogleSignIn = async () => {
    setNotice(null);
    setLoadingAction("google");

    try {
      const result = await signIn.social({
        provider: "google",
        callbackURL: "/test-auth",
      });

      if (result?.error) {
        setNotice({
          type: "error",
          text: result.error.message || "Google sign in failed.",
        });
        setLoadingAction(null);
      }
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Unable to start Google sign in.",
      });
      setLoadingAction(null);
    }
  };

  const handleSignOut = async () => {
    setNotice(null);
    setLoadingAction("signout");

    try {
      const result = await signOut();

      if (result?.error) {
        setNotice({
          type: "error",
          text: result.error.message || "Sign out failed.",
        });
        return;
      }

      setNotice({
        type: "success",
        text: "You have signed out successfully.",
      });

      router.refresh();
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong during sign out.",
      });
    } finally {
      setLoadingAction(null);
    }
  };

  const initials =
    session?.user.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join("")
      .toUpperCase() || "U";

  const navigation = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "AI Chat", icon: MessageSquare, path: "/chat" },
    { label: "Authentication Test", icon: ShieldCheck, path: "/test-auth" },
    { label: "Home", icon: Home, path: "/" },
  ];

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-200">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
          <p className="text-sm font-medium text-slate-500">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile header */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 lg:hidden">
        <button
          onClick={() => navigateTo("/dashboard")}
          className="flex items-center gap-2"
          aria-label="Go to dashboard"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Nexus<span className="text-indigo-600">AI</span>
          </span>
        </button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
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
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#11152b] text-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
            <button
              onClick={() => navigateTo("/dashboard")}
              className="flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-900/40">
                <Sparkles className="h-6 w-6" />
              </span>
              <span className="text-xl font-bold tracking-tight">
                Nexus<span className="text-indigo-400">AI</span>
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="px-5 pb-3 pt-8">
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Workspace
            </p>
          </div>

          <nav className="flex-1 space-y-2 px-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = item.path === "/test-auth";

              return (
                <button
                  key={item.label}
                  onClick={() => navigateTo(item.path)}
                  className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-all ${
                    active
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {active && <ChevronRight className="h-4 w-4" />}
                </button>
              );
            })}
          </nav>

          <div className="mx-4 mb-5 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-violet-500/10 p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20">
              <FlaskConical className="h-5 w-5 text-indigo-300" />
            </div>
            <p className="font-semibold">Developer tools</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Test your email and social authentication flows.
            </p>
          </div>

          {session && (
            <div className="border-t border-white/10 p-4">
              <div className="flex items-center gap-3 rounded-xl p-2">
                <Avatar className="h-10 w-10 border border-white/20">
                  <AvatarImage
                    src={session.user.image || undefined}
                    alt={session.user.name || "User"}
                  />
                  <AvatarFallback className="bg-indigo-600 font-semibold text-white">
                    {initials}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {session.user.name}
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    {session.user.email}
                  </p>
                </div>
              </div>
            </div>
          )}
        </aside>

        {mobileMenuOpen && (
          <button
            className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation"
          />
        )}

        {/* Main content */}
        <main className="min-w-0 flex-1">
          <div className="hidden h-20 items-center justify-between border-b border-slate-200 bg-white px-8 lg:flex xl:px-10">
            <div>
              <p className="text-sm text-slate-500">
                Workspace / Authentication
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                Authentication testing center
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  session
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    session ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
                {session ? "Authenticated" : "Guest mode"}
              </span>

              {session && (
                <Avatar className="h-10 w-10 border border-slate-200">
                  <AvatarImage
                    src={session.user.image || undefined}
                    alt={session.user.name || "User"}
                  />
                  <AvatarFallback className="bg-indigo-100 font-semibold text-indigo-700">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          </div>

          <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8 xl:p-10">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-200/50 sm:p-9">
              <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />
              <div className="pointer-events-none absolute -bottom-32 right-36 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />

              <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-2xl">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-indigo-50">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Authentication center
                  </div>

                  <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Test your authentication
                  </h1>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
                    Create an account, sign in securely, and verify that your
                    authentication system is working correctly.
                  </p>
                </div>

                <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 backdrop-blur sm:flex">
                  <ShieldCheck className="h-14 w-14" />
                </div>
              </div>
            </section>

            {/* Page heading */}
            <section>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Authentication overview
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Check your current session or test account access below.
              </p>
            </section>

            {/* Status message */}
            {notice && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-3 rounded-2xl border p-4 ${
                  notice.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : notice.type === "error"
                      ? "border-red-200 bg-red-50 text-red-800"
                      : "border-indigo-200 bg-indigo-50 text-indigo-800"
                }`}
              >
                {notice.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                ) : notice.type === "error" ? (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                ) : (
                  <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin" />
                )}
                <p className="break-words text-sm font-medium">
                  {notice.text}
                </p>
              </div>
            )}

            {/* Session status */}
            <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                      session
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {session ? (
                      <CheckCircle2 className="h-7 w-7" />
                    ) : (
                      <ShieldCheck className="h-7 w-7" />
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {session ? "You are signed in" : "You are not signed in"}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {session
                        ? "Your account has an active authentication session."
                        : "Use one of the forms below to access your account."}
                    </p>
                  </div>
                </div>

                {session && (
                  <Button
                    variant="outline"
                    onClick={handleSignOut}
                    disabled={loadingAction !== null}
                    className="gap-2 rounded-xl border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    {loadingAction === "signout" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <LogOut className="h-4 w-4" />
                    )}
                    Sign Out
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Signed-in profile */}
            {session && (
              <Card className="rounded-2xl border-slate-200 shadow-sm">
                <CardHeader className="border-b border-slate-100 px-6 py-5">
                  <CardTitle className="text-lg">Current account</CardTitle>
                  <CardDescription>
                    Details returned by your Better Auth session.
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
                  <Avatar className="h-16 w-16 border-4 border-indigo-50">
                    <AvatarImage
                      src={session.user.image || undefined}
                      alt={session.user.name || "User"}
                    />
                    <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-violet-600 text-lg font-bold text-white">
                      {initials}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-lg font-bold text-slate-900">
                      {session.user.name}
                    </h3>
                    <p className="mt-1 break-all text-sm text-slate-500">
                      {session.user.email}
                    </p>
                    <p className="mt-2 break-all font-mono text-xs text-slate-400">
                      ID: {session.user.id}
                    </p>
                  </div>

                  <div
                    className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                      session.user.emailVerified
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {session.user.emailVerified ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Mail className="h-4 w-4" />
                    )}
                    {session.user.emailVerified
                      ? "Email verified"
                      : "Email not verified"}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Auth forms */}
            <section className="grid items-start gap-6 xl:grid-cols-2">
              {/* Sign up */}
              <Card className="rounded-2xl border-slate-200 shadow-sm">
                <CardHeader className="border-b border-slate-100 px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <UserRound className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Create account</CardTitle>
                      <CardDescription className="mt-1">
                        Register a new user account.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <form onSubmit={handleSignUp} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name">Full name</Label>
                      <div className="relative">
                        <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          id="signup-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Enter your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="h-11 rounded-xl border-slate-200 pl-10 focus-visible:ring-indigo-500"
                          required
                          minLength={2}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          id="signup-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-11 rounded-xl border-slate-200 pl-10 focus-visible:ring-indigo-500"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <div className="relative">
                        <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          id="signup-password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          placeholder="Create a password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-11 rounded-xl border-slate-200 pl-10 pr-11 focus-visible:ring-indigo-500"
                          required
                          minLength={8}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-slate-500">
                        Use at least 8 characters.
                      </p>
                    </div>

                    <Button
                      type="submit"
                      disabled={loadingAction !== null}
                      className="h-11 w-full gap-2 rounded-xl bg-indigo-600 font-semibold text-white shadow-md shadow-indigo-100 hover:bg-indigo-700"
                    >
                      {loadingAction === "signup" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <UserRound className="h-4 w-4" />
                      )}
                      {loadingAction === "signup"
                        ? "Creating account..."
                        : "Create account"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Sign in */}
              <Card className="rounded-2xl border-slate-200 shadow-sm">
                <CardHeader className="border-b border-slate-100 px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <LockKeyhole className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Welcome back</CardTitle>
                      <CardDescription className="mt-1">
                        Sign in with your existing account.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6">
                  <form onSubmit={handleSignIn} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="signin-email">Email address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          id="signin-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-11 rounded-xl border-slate-200 pl-10 focus-visible:ring-indigo-500"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signin-password">Password</Label>
                      <div className="relative">
                        <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input
                          id="signin-password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-11 rounded-xl border-slate-200 pl-10 pr-11 focus-visible:ring-indigo-500"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={loadingAction !== null}
                      className="h-11 w-full gap-2 rounded-xl bg-indigo-600 font-semibold text-white shadow-md shadow-indigo-100 hover:bg-indigo-700"
                    >
                      {loadingAction === "signin" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                      {loadingAction === "signin"
                        ? "Signing in..."
                        : "Sign in"}
                    </Button>
                  </form>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-3 font-medium tracking-wider text-slate-400">
                        Or continue with
                      </span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoogleSignIn}
                    disabled={loadingAction !== null}
                    className="h-11 w-full gap-3 rounded-xl border-slate-200 font-medium hover:bg-slate-50"
                  >
                    {loadingAction === "google" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 48 48"
                        className="h-5 w-5"
                      >
                        <path
                          fill="#EA4335"
                          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                          transform="translate(0 4)"
                        />
                        <path
                          fill="#4285F4"
                          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.96 46.98 31.8 46.98 24.55z"
                          transform="translate(0 -1)"
                        />
                        <path
                          fill="#FBBC05"
                          d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z"
                          transform="translate(0 4)"
                        />
                        <path
                          fill="#34A853"
                          d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                          transform="translate(0 -4)"
                        />
                      </svg>
                    )}
                    {loadingAction === "google"
                      ? "Connecting to Google..."
                      : "Continue with Google"}
                  </Button>

                  <p className="mt-3 text-center text-xs leading-5 text-slate-400">
                    Google sign-in requires valid OAuth credentials in your
                    environment configuration.
                  </p>
                </CardContent>
              </Card>
            </section>

            {/* Footer */}
            <footer className="flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} NexusAI. Authentication center.</p>
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    session ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
                {session ? "Session active" : "Waiting for sign in"}
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}