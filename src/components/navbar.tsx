"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const path = usePathname();

  const linkStyle = (route: string) =>
    cn(
      "px-4 py-2 rounded-lg text-sm transition",
      path === route
        ? "bg-zinc-800 text-white border border-zinc-700"
        : "text-zinc-400 hover:text-white hover:bg-zinc-800"
    );

  return (
    <nav className='w-full flex justify-between items-center px-10 py-4 border-b border-zinc-800 bg-black/60 backdrop-blur-lg fixed top-0 left-0'>
      <Link href='/' className='text-xl font-bold text-white'>
        VisionForge
      </Link>

      <div className='flex gap-4'>
        <Link href='/' className={linkStyle("/")}>Home</Link>
        <Link href='/dashboard' className={linkStyle("/dashboard")}>Dashboard</Link>
        <Link href='/generate' className={linkStyle("/generate")}>Generate</Link>
      </div>
    </nav>
  );
}
