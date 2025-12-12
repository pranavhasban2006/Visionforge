"use client";

import { Textarea } from "@/components/textarea";
import { Button } from "@/components/button";
import { motion } from "framer-motion";
import { useState } from "react";

export default function GeneratePage() {
  const [text, setText] = useState("");

  return (
    <div className='min-h-screen bg-black text-white px-10 py-12'>
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className='text-4xl font-bold mb-6'>
        Generate Video
      </motion.h1>

      <p className='text-zinc-400 max-w-2xl'>
        Paste your story or script below. VisionForge will convert it into scenes, images, voiceovers, and a cinematic video.
      </p>

      <div className='mt-8 max-w-3xl'>
        <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder='Paste or write your story here...' className='h-60 bg-zinc-900 border border-zinc-700' />
      </div>

      <Button className='mt-6 px-6 py-4 bg-zinc-800 hover:bg-zinc-700'>
        Generate Scenes →
      </Button>
    </div>
  );
}
