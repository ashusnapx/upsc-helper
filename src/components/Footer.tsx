import Link from "next/link";
import { Facebook, Twitter, Instagram, Github } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: Facebook,
    hover: "hover:text-blue-600",
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: Twitter,
    hover: "hover:text-blue-500",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: Instagram,
    hover: "hover:text-pink-500",
  },
  {
    name: "Github",
    href: "https://github.com",
    icon: Github,
    hover: "hover:text-gray-900 dark:hover:text-gray-100",
  },
];

export default function Footer() {
  return (
    <footer className='bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-t dark:border-gray-700 mt-12'>
      <div className='max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8'>
        {/* Brand / About */}
        <div>
          <h2 className='text-xl font-semibold text-gray-900 dark:text-white'>
            MedhāWrite<sup>©</sup>
          </h2>
          <p className='mt-3 text-sm text-gray-600 dark:text-gray-400'>
            A simple tagline or description goes here. Helping users since{" "}
            {new Date().getFullYear()} 🚀
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className='text-lg font-semibold mb-3 text-gray-900 dark:text-white'>
            Quick Links
          </h3>
          <ul className='space-y-2'>
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className='hover:text-gray-900 dark:hover:text-gray-100 transition-colors'
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className='text-lg font-semibold mb-3 text-gray-900 dark:text-white'>
            Follow Us
          </h3>
          <div className='flex gap-4'>
            {socialLinks.map(({ name, href, icon: Icon, hover }) => (
              <Link
                key={name}
                href={href}
                target='_blank'
                rel='noopener noreferrer'
                className={`${hover} transition-colors`}
              >
                <Icon />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className='bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-center py-3 text-sm'>
        © {new Date().getFullYear()} MedhāWrite. All rights reserved.
      </div>
    </footer>
  );
}
