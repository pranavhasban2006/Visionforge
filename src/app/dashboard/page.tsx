"use client";

import Link from "next/link";
import { Button } from "@/components/button";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <div className='min-h-screen bg-black text-white px-10 py-16'>
      <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className='text-4xl font-bold mb-6'>
        Dashboard
      </motion.h1>

      <p className='text-zinc-400 mb-10'>Choose what you want to do:</p>

      <div className='flex gap-6'>
        <Link href='/generate'>
          <Button className='bg-zinc-800 hover:bg-zinc-700 px-6 py-4'>
            Generate Video
          </Button>
        </Link>

        <Button className='bg-zinc-900 border border-zinc-700 px-6 py-4'>
          My Projects
        </Button>
      </div>
    </div>
  );
}
