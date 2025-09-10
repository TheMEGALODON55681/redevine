"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 shadow-md bg-white fixed top-0 z-50">
      <div className="text-2xl font-bold text-green-600">Redivine</div>
      <div className="flex gap-6">
        <Link href="/" className="hover:text-green-600 transition">Home</Link>
        <Link href="/about" className="hover:text-green-600 transition">About</Link>
        <Link href="/impact" className="hover:text-green-600 transition">Impact</Link>
        <Link href="/contact" className="hover:text-green-600 transition">Contact</Link>
      </div>
    </nav>
  );
}
