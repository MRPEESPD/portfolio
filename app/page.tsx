import AboutPage from "@/components/About";
import Navbar from "@/components/Navbar/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-24 mx-auto max-w-6xl">
      <Navbar />
      {/* 2. Hero Section */}
      <section className="flex flex-col items-center text-center mb-32 pt-20">
        <div className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wide text-blue-400 border border-blue-500/30 rounded-full bg-blue-500/10">
          Available for work
        </div>
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-linear-to-b from-white via-white to-gray-500 mb-6">
          Building Digital <br /> Experiences
        </h1>
        <p className="text-gray-400 max-w-lg text-lg mb-8">
          พัฒนาเว็บและดีไซเนอร์ที่หลงใหล<br />ในการสร้างสรรค์เว็บไซต์ที่สวยงามและใช้งานได้จริง
        </p>
        <div className="flex gap-4">
          <Link href="#projects" className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition">
            ดูผลงาน
          </Link>
          <a href="#" target="_blank" className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition">
            Contact
          </a>
        </div>
      </section>

      <AboutPage />

      <footer className="py-10 border-t border-white/10">
        <div className="flex flex-wrap gap-4 justify-center text-gray-400 text-sm font-mono">
          <span>© 2026 YourName. All rights reserved.</span>
        </div>
      </footer>

    </main>
  );
}