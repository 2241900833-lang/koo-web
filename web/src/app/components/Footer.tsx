// src/app/components/Footer.tsx

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p>&copy; 2026 Koo. All rights reserved.</p>
        </div>
        <div className="flex space-x-6">
          <Link href="https://github.com/your-repo" className="text-gray-300 hover:text-white">
            GitHub
          </Link>
          <Link href="/terms" className="text-gray-300 hover:text-white">
            Terms
          </Link>
          <Link href="/privacy" className="text-gray-300 hover:text-white">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}
