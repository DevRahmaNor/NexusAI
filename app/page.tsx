
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MessageSquare,
  ShieldCheck,
  UserPlus,
  ArrowRight,
  Sparkles,
  Zap,
  LockKeyhole,
  Menu,
  X,
  Bot,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Soft blue background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/50 blur-[120px]" />
        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-indigo-200/40 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-200/40 blur-[120px]" />
      </div>

      {/* Navigation */}
      <header className="relative z-10 border-b border-blue-100/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
              <Bot className="h-6 w-6 text-white" />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-950">
                Nexus<span className="text-blue-600">AI</span>
              </h1>
              <p className="text-xs text-slate-500">
                AI Chat Platform
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-3 sm:flex">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
            >
              Sign In
            </Link>

            <Button
              asChild
              className="rounded-xl bg-blue-600 px-5 text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              <Link href="/signup">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-blue-100 bg-white p-2 text-slate-700 transition hover:bg-blue-50 sm:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="space-y-2 border-t border-blue-100 bg-white px-5 py-4 sm:hidden">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50"
            >
              Sign In
            </Link>

            <Link
              href="/signup"
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Create Account
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
            <Sparkles className="h-4 w-4" />
            Your intelligent AI workspace
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Meet your new
            <span className="mt-2 block bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
              AI Assistant
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Ask questions, explore ideas, and get help with your work through
            a simple, intelligent AI-powered chat experience.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-xl bg-blue-600 px-7 text-base font-semibold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <Link href="/chat">
                <MessageSquare className="mr-2 h-5 w-5" />
                Start Chatting
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-xl border-blue-200 bg-white px-7 text-base font-semibold text-blue-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
            >
              <Link href="/signup">Create Free Account</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Account authentication
            </span>

            <span className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-blue-600" />
              AI-powered conversations
            </span>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-20 grid gap-5 md:grid-cols-3">
          <Card className="group rounded-2xl border border-blue-100 bg-white text-slate-900 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/60">
            <CardHeader className="pb-3">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 transition group-hover:bg-blue-100">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>

              <CardTitle className="text-lg font-bold text-slate-900">
                AI Chat
              </CardTitle>

              <CardDescription className="leading-6 text-slate-600">
                Start conversations with your AI assistant and explore your
                questions in one place.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Button
                asChild
                className="w-full rounded-xl bg-blue-600 text-white transition hover:bg-blue-700"
              >
                <Link href="/chat">
                  Open Chat
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="group rounded-2xl border border-blue-100 bg-white text-slate-900 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/50">
            <CardHeader className="pb-3">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 transition group-hover:bg-indigo-100">
                <ShieldCheck className="h-6 w-6 text-indigo-600" />
              </div>

              <CardTitle className="text-lg font-bold text-slate-900">
                Welcome Back
              </CardTitle>

              <CardDescription className="leading-6 text-slate-600">
                Sign in to your account and continue using your AI chat
                workspace.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Button
                asChild
                variant="outline"
                className="w-full rounded-xl border-blue-200 bg-white text-blue-700 transition hover:bg-blue-50 hover:text-blue-800"
              >
                <Link href="/login">
                  <LockKeyhole className="mr-2 h-4 w-4" />
                  Sign In
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="group rounded-2xl border border-blue-100 bg-white text-slate-900 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-100/50">
            <CardHeader className="pb-3">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 transition group-hover:bg-sky-100">
                <UserPlus className="h-6 w-6 text-sky-600" />
              </div>

              <CardTitle className="text-lg font-bold text-slate-900">
                Create Account
              </CardTitle>

              <CardDescription className="leading-6 text-slate-600">
                Join the platform by creating an account to get started with
                your AI assistant.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Button
                asChild
                className="w-full rounded-xl bg-blue-600 text-white transition hover:bg-blue-700"
              >
                <Link href="/signup">
                  Sign Up
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-sky-50 p-7 shadow-sm sm:p-9">
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-blue-200/40 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
                <Sparkles className="h-4 w-4" />
                Ready to explore?
              </div>

              <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Your next conversation starts here.
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Open your AI workspace and start asking questions.
              </p>
            </div>

            <Button
              asChild
              size="lg"
              className="shrink-0 rounded-xl bg-blue-600 px-6 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              <Link href="/chat">
                Go to Chat
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-blue-100 bg-white/90">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-slate-900"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Bot className="h-5 w-5 text-white" />
            </span>
            Nexus<span className="-ml-2 text-blue-600">AI</span>
          </Link>

          <p>AI-powered conversations, all in one place.</p>
        </div>
      </footer>
    </main>
  );
}
