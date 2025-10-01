"use client";

import Link from "next/link";
import { Github, Linkedin, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[var(--card)] text-[var(--card-foreground)] border-t border-[var(--border)] py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Left section */}
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Hossain Ahmed. All rights reserved.
        </p>

        {/* Center / Links */}
        <div className="flex gap-4">
          <Link href="/" className="hover:text-[var(--primary)] transition-colors">
            Home
          </Link>
          <Link href="/#projects" className="hover:text-[var(--primary)] transition-colors">
            Projects
          </Link>
          <Link href="/#contact" className="hover:text-[var(--primary)] transition-colors">
            Contact
          </Link>
        </div>

        {/* Right section / Socials with icons */}
        <div className="flex gap-4">
          <Link
            href="https://github.com/user"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--primary)] transition-colors"
          >
            <Github size={20} />
          </Link>
          <Link
            href="https://linkedin.com/in/user"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--primary)] transition-colors"
          >
            <Linkedin size={20} />
          </Link>
          <Link
            href="https://facebook.com/user"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--primary)] transition-colors"
          >
            <Facebook size={20} />
          </Link>
          <Link
            href="https://instagram.com/user"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--primary)] transition-colors"
          >
            <Instagram size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
