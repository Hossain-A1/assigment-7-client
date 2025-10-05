"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, PlusCircle, LogOut, Menu, X, List } from "lucide-react";
import { base_url } from "@/config/env.config";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const router = useRouter();
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  const logout = async () => {
    try {
      const res = await fetch(`${base_url}/auth/logout`, {
        method: "POST",
      });
      if (res.ok) {
        router.push("/");
        toast.success("Logout has been successfull!");
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message || "Something went wrong!");
      }
    }
  };

  return (
    <>
      {/* Mobile top bar */}
      <div className='md:hidden flex items-center justify-between p-4 bg-black text-white border-b'>
        <h1 className='text-lg font-bold'>Dashboard</h1>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 max-sm:top-15 z-50 w-64 transform bg-black text-white border-r 
        flex flex-col transition-transform duration-300 md:translate-x-0 
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Top navigation */}
        <nav className='flex-1 space-y-2 p-4'>
          <Link
            href='/'
            className='flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:text-black'
            onClick={() => setIsOpen(false)}
          >
            <Home className='h-4 w-4' />
            Home
          </Link>

          <Link
            href='/dashboard/add-blog'
            className='flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:text-black'
            onClick={() => setIsOpen(false)}
          >
            <PlusCircle className='h-4 w-4' />
            Add Blog
          </Link>
          <Link
            href='/dashboard/add-project'
            className='flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:text-black'
            onClick={() => setIsOpen(false)}
          >
            <PlusCircle className='h-4 w-4' />
            Add Project
          </Link>
          <Link
            href='/dashboard/all-projects'
            className='flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:text-black'
            onClick={() => setIsOpen(false)}
          >
            <List className='h-4 w-4' />
            All Projects
          </Link>
          <Link
            href='/dashboard/all-blogs'
            className='flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 hover:text-black'
            onClick={() => setIsOpen(false)}
          >
            <List className='h-4 w-4' />
            All Blogs
          </Link>
        </nav>

        <div className='p-4 border-t border-gray-500'>
          <Button
            onClick={logout}
            variant='destructive'
            className='w-full justify-start gap-2 cursor-pointer'
          >
            <LogOut className='h-4 w-4' />
            Logout
          </Button>
        </div>
      </aside>

      {isOpen && (
        <div
          className='fixed inset-0 max-sm:top-15 bg-black/50 md:hidden'
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
