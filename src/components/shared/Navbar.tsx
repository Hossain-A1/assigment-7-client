"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

type User = {
  id: string;
  name?: string | null;
  email?: string;
  avatarUrl?: string | null;
  role?: "ADMIN" | "USER";
};

type NavbarProps = {
  user?: User | null;
  onLogout?: () => void;
};

export default function Navbar({ user = { id: "2" }, onLogout }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 backdrop-blur-md shadow-lg">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white/20 flex items-center justify-center text-white font-bold shadow-md">
              <span className="sr-only">Logo</span>
              <span className="text-lg">P</span>
            </div>
            <div className="hidden sm:block text-white">
              <h1 className="text-lg font-semibold leading-none">
                Moh Hossain
              </h1>
              <p className="text-xs text-white/80">Portfolio</p>
            </div>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center space-x-1">
            <NavLink href="/about">About</NavLink>
            <NavLink href="/projects">Projects</NavLink>
            <NavLink href="/blogs">Blogs</NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-1">
            {/* Desktop Auth/Profile */}
            <div className="flex items-center gap-3">
              {!user ? (
                <Link href="/login">
                  <Button className="bg-white text-indigo-600 hover:bg-white/90 shadow">
                    Owner login
                  </Button>
                </Link>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="flex items-center gap-2 text-white hover:bg-white/20"
                    >
                      <div className="w-9 h-9 rounded-full overflow-hidden bg-white/30 flex items-center justify-center text-sm font-medium text-white">
                        {user.avatarUrl ? (
                          <Image
                            src={user.avatarUrl}
                            alt={user.name || "avatar"}
                            width={36}
                            height={36}
                          />
                        ) : (
                          <span>
                            {(user.name || user.email || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </span>
                        )}
                      </div>
                      <span className="hidden sm:block text-sm">
                        {user.name ?? user.email}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">Dashboard</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/profile">Profile</Link>
                    </DropdownMenuItem>
                    {user.role === "ADMIN" && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin">Admin</Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onLogout}>
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/20">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <nav className="flex flex-col space-y-2 mt-4">
                  <MobileLink href="/about">About</MobileLink>
                  <MobileLink href="/projects">Projects</MobileLink>
                  <MobileLink href="/blogs">Blogs</MobileLink>
                  <MobileLink href="/contact">Contact</MobileLink>
                  <div>dark</div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-white/20 transition"
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`block px-3 py-2 rounded-md text-sm font-medium ${
        primary
          ? "bg-indigo-600 text-white"
          : "text-gray-800 hover:bg-gray-100"
      }`}
    >
      {children}
    </Link>
  );
}
