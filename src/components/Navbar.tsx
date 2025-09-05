"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "./ModeToggle";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className='bg-white dark:bg-gray-900 text-gray-800 dark:text-white shadow-md'>
      <div className='max-w-6xl mx-auto flex justify-between items-center p-4'>
        {/* Logo */}
        <Link href='/' className='text-2xl font-semibold'>
          MedhāWrite<sup>©</sup>
        </Link>

        {/* Desktop Menu */}
        <ul className='hidden md:flex gap-6 items-center'>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className='hover:text-gray-600 dark:hover:text-gray-300 transition-colors'
              >
                {link.name}
              </Link>
            </li>
          ))}
          {/* <li>
            <ModeToggle />
          </li> */}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className='md:hidden'
          onClick={() => setOpen(!open)}
          aria-label='Toggle menu'
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className='md:hidden bg-gray-100 dark:bg-gray-800'>
          <ul className='flex flex-col gap-4 p-4'>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className='hover:text-gray-600 dark:hover:text-gray-300 transition-colors'
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            {/* <li>
              <ModeToggle />
            </li> */}
          </ul>
        </div>
      )}
    </nav>
  );
}
