'use client'

import { motion } from 'framer-motion'
import { FiLogOut, FiMenu } from 'react-icons/fi'

interface HeaderProps {
  sidebarOpen: boolean
  onSidebarToggle: () => void
  onLogout: () => void
}

export default function Header({
  sidebarOpen,
  onSidebarToggle,
  onLogout,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 glass-effect backdrop-blur-xl border-b border-white/10 h-16">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          onClick={onSidebarToggle}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors lg:hidden"
        >
          <FiMenu className="w-6 h-6 text-slate-600" />
        </button>

        <div className="flex items-center gap-4 mr-auto">
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <FiLogOut className="w-5 h-5" />
            <span className="text-sm font-medium">تسجيل خروج</span>
          </button>
        </div>
      </div>
    </header>
  )
}
