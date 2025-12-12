import Link from 'next/link'
import { Button } from '@/components/button'

export default function Home() {
  return (
    <div className='flex flex-col items-center text-center mt-10'>

      {/* Animated Gradient Title */}
      <h1 className='text-5xl font-extrabold bg-gradient-to-r from-purple-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent animate-pulse'>
        VisionForge
      </h1>

      <p className='text-zinc-400 mt-4 max-w-2xl text-lg'>
        Convert any story or text into a fully AI-generated video.  
        Images, voiceover, subtitles, music — all created automatically.
      </p>

      {/* Buttons */}
      <div className='flex gap-4 mt-8'>
        <Link href='/generate'>
          <Button className='text-lg px-6 py-3'>
            Start Generating →
          </Button>
        </Link>

        <Link href='/dashboard'>
          <Button variant='outline' className='text-lg px-6 py-3'>
            View Dashboard
          </Button>
        </Link>
      </div>

      {/* Hero Section */}
      <div className='mt-16 p-10 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl w-full max-w-4xl'>
        <h2 className='text-2xl font-semibold mb-4'>How VisionForge Works</h2>

        <ul className='text-left text-zinc-400 space-y-3 text-lg'>
          <li>• Paste your story or script</li>
          <li>• AI splits it into scenes</li>
          <li>• Generates images and voiceover</li>
          <li>• Adds subtitles and background music</li>
          <li>• Exports a ready-to-share video</li>
        </ul>
      </div>
    </div>
  )
}
