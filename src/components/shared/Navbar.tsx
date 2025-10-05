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
import { ModeToggle } from "../theme/ModeToggle";
import { usePathname, useRouter } from "next/navigation";
import { useFetch } from "@/utils";
import { UserType } from "@/types";
import { useState } from "react";
import { base_url } from "@/config/env.config";
type User = UserType;
const navLinks = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [sheetOpen, setSheetOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const { data: user, isLoading, mutate } = useFetch<User>("/auth/me");

  // Logout handler
  const onLogout = async () => {
    try {
      const res = await fetch(`${base_url}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      if (res.ok) {
        mutate();
        router.push("/login");
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <header className='px-2 h-20 lg:px-20 mx-auto sticky top-0 z-50 bg-background backdrop-blur-md shadow-md border-b border-gray-100'>
      <div className='mx-auto h-full px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-full'>
          {/* Left: Brand */}
          <Link href='/' className='flex items-center gap-3'>
            <div className='relative w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center text-white font-bold shadow-md shadow-accent-foreground'>
              <span className='sr-only'>Logo</span>
              <Image
                src='/logo.png'
                alt='logo'
                height={50}
                width={50}
                className='h-full w-full object-cover'
              />
            </div>

            <div className='hidden sm:block text-foreground'>
              <h1 className='text-lg font-semibold leading-none'>
                Moh Hossain
              </h1>
              <p className='text-xs text-gray-500'>Portfolio</p>
            </div>
          </Link>

          {/* Desktop nav links */}
          <nav className='hidden md:flex items-center gap-4 uppercase'>
            {navLinks.map((link) => (
              <Link
                className={`px-3 py-1.5 font-medium rounded hover:bg-accent ${
                  pathname === link.href
                    ? "text-chart-5 bg-accent transition-all duration-300"
                    : ""
                }`}
                key={link.label}
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className='flex items-center gap-2'>
            {/* Desktop Auth/Profile */}
            <div className='flex items-center gap-3'>
              {isLoading ? (
                <span>Loading...</span>
              ) : !user ? (
                <Link href='/login'>
                  <Button className='bg-indigo-600 text-white hover:bg-indigo-700 shadow'>
                    Owner login
                  </Button>
                </Link>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant='ghost'
                      size='icon'
                      className='flex items-center gap-2 text-gray-700 hover:bg-gray-100'
                    >
                      <div className='w-9 h-9 rounded-full overflow-hidden bg-indigo-100 flex items-center justify-center text-sm font-medium text-indigo-600'>
                        {user && (
                          <Image
                            src={user.image || "/me.jpg"}
                            alt={user.name || "avater"}
                            width={36}
                            height={36}
                            className='h-full w-full object-cover'
                          />
                        )}
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href='/dashboard'>Dashboard</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href='/'>Profile</Link>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onLogout}>
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
              {/* Theme toggle */}
              <ModeToggle />
            </div>

            {/* Mobile Menu */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button
                  variant='ghost'
                  size='icon'
                  className='md:hidden text-gray-700 hover:bg-gray-100'
                >
                  <Menu className='h-6 w-6' />
                  <span className='sr-only'>Open menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent side='right' className='w-64'>
                <nav className='flex flex-col space-y-2 mt-12 uppercase'>
                  {navLinks.map((link) => (
                    <Link
                      className={`px-3 py-1.5 font-medium rounded hover:bg-accent ${
                        pathname === link.href
                          ? "text-chart-5 bg-accent transition-all duration-300"
                          : ""
                      }`}
                      key={link.label}
                      href={link.href}
                      onClick={() => setSheetOpen(false)} // ✅ Now it actually works
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
