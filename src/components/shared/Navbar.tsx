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
import { usePathname } from "next/navigation";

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

const navLinks = [
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Blogs",
    href: "/blogs",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar({ user = { id: "2" }, onLogout }: NavbarProps) {
  const pathname = usePathname();
  return (
    <header className=' px-2 h-20  lg:px-20 mx-auto sticky top-0 z-50 bg-background backdrop-blur-md shadow-md border-b border-gray-100'>
      <div className='mx-auto h-full  px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-full'>
          {/* Left: Brand */}
          <Link href='/' className='flex items-center gap-3'>
            <div className='relative w-10 h-10 rounded-lg overflow-hidden bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md'>
              <span className='sr-only'>Logo</span>
              <span className='text-lg'>P</span>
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
                    ? "text-chart-5 bg-accent  transition-all duration-300"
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
              {!user ? (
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
                      <span className='hidden sm:block text-sm font-medium'>
                        {user.name ?? user.email}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end'>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href='/dashboard'>Dashboard</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href='/profile'>Profile</Link>
                    </DropdownMenuItem>
                    {user.role === "ADMIN" && (
                      <DropdownMenuItem asChild>
                        <Link href='/admin'>Admin</Link>
                      </DropdownMenuItem>
                    )}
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
            <Sheet>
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
              <SheetContent  side='right' className='w-64'>
                <nav className='flex flex-col space-y-2 mt-12 uppercase '>
                  {navLinks.map((link) => (
                    <Link
                      className={`px-3 py-1.5 font-medium rounded hover:bg-accent ${
                        pathname === link.href
                          ? "text-chart-5 bg-accent  transition-all duration-300"
                          : ""
                      }`}
                      key={link.label}
                      href={link.href}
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
