'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiHome,
  FiUsers,
  FiUploadCloud,
  FiFileText,
  FiBarChart2,
  FiX,
} from 'react-icons/fi'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  { icon: FiHome, label: 'الرئيسية', href: '/dashboard' },
  { icon: FiUsers, label: 'العملاء', href: '/dashboard/clients' },
  { icon: FiUploadCloud, label: 'رفع PDF', href: '/dashboard/upload' },
  { icon: FiFileText, label: 'التقارير', href: '/dashboard/reports' },
  { icon: FiBarChart2, label: 'الإحصائيات', href: '/dashboard/analytics' },
]

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: 256 }}
            animate={{ x: 0 }}
            exit={{ x: 256 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed lg:static top-0 right-0 w-64 h-screen bg-white border-l border-slate-200 z-40 flex flex-col"
          >
            {/* Close Button */}
            <div className="flex items-center justify-between p-6 border-b border-slate-200 lg:hidden">
              <h1 className="text-lg font-bold text-slate-900">القائمة</h1>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Logo */}
            <div className="hidden lg:flex items-center gap-3 p-6 border-b border-slate-200">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">DC</span>
              </div>
              <div>
                <h1 className="font-bold text-slate-900">DebtCompare</h1>
                <p className="text-xs text-slate-500">Pro</p>
              </div>
            </div>

            {/* Menu Items */}
            <nav className="flex-1 p-4 space-y-2">
              {menuItems.map((item, idx) => {
                const Icon = item.icon
                return (
                  <Link key={idx} href={item.href}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors cursor-pointer group"
                    >
                      <Icon className="w-5 h-5 group-hover:text-primary-600" />
                      <span className="font-medium">{item.label}</span>
                    </motion.div>
                  </Link>
                )
              })}
            </nav>

            {/* Footer Info */}
            <div className="p-4 border-t border-slate-200">
              <p className="text-xs text-slate-500 text-center">
                © 2024 DebtCompare Pro
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
