// src/app/components/HeroSection.tsx
'use client'

import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-500 to-indigo-600 text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4">
          Unlock Language Fluency with AI-Powered Video Learning
        </h1>
        <p className="text-lg sm:text-xl mb-8 opacity-90">
          Seamlessly learn new words from your favorite YouTube, Bilibili, and Podcast content.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-gray-100 md:py-4 md:text-lg md:px-10 shadow-lg transition-transform transform hover:scale-105"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-500 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10 shadow-lg transition-transform transform hover:scale-105"
          >
            Sign In
          </Link>
        </div>
      </div>

      {/* Subtle background animation/gradient could go here */}
      <div className="absolute inset-0 z-0 opacity-20">
        {/* Example: A simple radial gradient or subtle pattern */}
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-400 via-pink-500 to-red-500 animate-gradient-xy"></div>
      </div>
    </section>
  )
}
