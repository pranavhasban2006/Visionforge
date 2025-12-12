import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export const metadata = {
  title: 'VisionForge – AI Story-to-Video Generator',
  description: 'Convert any text into high-quality videos automatically',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className='bg-black text-white min-h-screen'>
        <Navbar />
        
        {/* Main content wrapper */}
        <main className='pt-24 px-6 max-w-5xl mx-auto'>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}
