"use client";

import Link from "next/link";
import { use, useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { CircleIcon, Home, LogOut, Menu, X } from "lucide-react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter, usePathname } from "next/navigation";
import { User } from "@/lib/db/schema";
import useSWR, { mutate } from "swr";
import { SmoothScrollLink } from "@/components/ui/smooth-scroll-link";
import { trackCTAClick } from "@/lib/gtm";
import { signOut } from "@/app/(login)/actions";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function UserMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: user } = useSWR<User>("/api/user", fetcher);
  const router = useRouter();

  const pathname = usePathname();

  const registrationLabel =

    pathname === "/mock-exam-registration"

      ? "Mock Exam Registration"

      : pathname === "/speaking-registration"

      ? "Public Speaking Registration"

      : "Registration";

  async function handleSignOut() {
    await signOut();
    mutate("/api/user");
    router.push("/sign-in");
  }

  if (!user) {
    return (
      <>
        <Link
          href="/"
          className="text-base font-semibold hover:text-white text-gray-200 transition-colors"
        >
          Home
        </Link>
        <Link
          href="/courses"
          className="text-base font-semibold hover:text-white text-gray-200 transition-colors"
        >
          Courses
        </Link>
        <Link
          href="/about"
          className="text-base font-semibold hover:text-white text-gray-200 transition-colors"
        >
          About Us
        </Link>
        <Link
          href="/contact"
          className="text-base font-semibold hover:text-white text-gray-200 transition-colors"
        >
          Contact Us
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="group flex items-center gap-1 text-base font-semibold hover:text-white text-gray-200 transition-colors cursor-pointer">
              {registrationLabel}
              <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-60">
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href="/registration">
                Registration
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href="/mock-exam-registration">
                Mock Exam Registration
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href="/speaking-registration">
                Public Speaking Registration
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button
          asChild
          className="rounded-full bg-orange-500 hover:bg-orange-600 text-white"
        >
          <SmoothScrollLink
            href="/#form"
            onClick={() => trackCTAClick("Book Free Trial", "header")}
          >
            Book Free Trial
          </SmoothScrollLink>
        </Button>
        <Button
          asChild
          className="rounded-full bg-white hover:bg-gray-100 text-[#002366] border border-white "
        >
          <Link href="https://portal.aspireacademics.au/login">
            Portal Login
          </Link>
        </Button>
      </>
    );
  }

  return (
    <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <DropdownMenuTrigger>
        <Avatar className="cursor-pointer size-9">
          <AvatarImage alt={user.name || ""} />
          <AvatarFallback>
            {user.email
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="flex flex-col gap-1">
        <DropdownMenuItem className="cursor-pointer">
          <Link href="/dashboard" className="flex w-full items-center">
            <Home className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </Link>
        </DropdownMenuItem>
        <form action={handleSignOut} className="w-full">
          <button type="submit" className="flex w-full">
            <DropdownMenuItem className="w-full flex-1 cursor-pointer">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </button>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-[#364153] bg-gradient-blue-right h-[80px] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center h-full">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.svg"
            alt="Aspire Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="hidden md:inline ml-2 text-xl font-black tracking-wide text-white">
            ASPIRE
          </span>
        </Link>
        <div className="flex items-center space-x-4">
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Suspense fallback={<div className="h-9" />}>
              <UserMenu />
            </Suspense>
          </div>

          {/* Mobile hamburger button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>
      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed w-full inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Sidebar sliding from right */}
          <div className="fixed top-0 right-0 h-screen w-64 bg-aspire-dark-blue shadow-lg z-50 md:hidden transform transition-transform duration-300 ease-in-out">
            {/* Close button */}
            <div className="flex justify-between items-center p-5 border-b border-gray-700 h-[80px]">
              <span className="text-white font-bold text-lg">Menu</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white p-2 hover:bg-gray-700 rounded-md"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Navigation links */}
            <nav className="px-4 py-4 space-y-3">
              <Link
                href="/"
                className="block px-4 py-3 text-base font-semibold text-gray-200 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/courses"
                className="block px-4 py-3 text-base font-semibold text-gray-200 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Courses
              </Link>
              <Link
                href="/about"
                className="block px-4 py-3 text-base font-semibold text-gray-200 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="block px-4 py-3 text-base font-semibold text-gray-200 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
              <Link
                href="/registration"
                className="block px-4 py-3 text-base font-semibold text-gray-200 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Registration
              </Link>
              <Link
                href="/mock-exam-registration"
                className="block px-4 py-3 text-base font-semibold text-gray-200 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Mock Exam Registration
              </Link>
              <Link
                href="/speaking-registration"
                className="block px-4 py-3 text-base font-semibold text-gray-200 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Public Speaking Registration
              </Link>
              <SmoothScrollLink
                href="/#form"
                className="block px-4 py-3 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-3xl text-center transition-colors"
                onClick={() => {
                  trackCTAClick("Book Free Trial", "mobile-menu");
                  setIsMobileMenuOpen(false);
                }}
              >
                Book Free Trial
              </SmoothScrollLink>
              <Link
                href="https://portal.aspireacademics.au/login"
                className="block px-4 py-3 text-sm font-semibold text-[#002366] bg-white hover:bg-gray-100 rounded-3xl text-center border border-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Portal Login
              </Link>
            </nav>
          </div>
        </>
      )}{" "}
    </header>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <section className="flex flex-col min-h-screen overflow-x-hidden">
      <Header />
      {children}
    </section>
  );
}
