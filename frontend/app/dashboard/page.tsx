'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { dashboardAPI, clientsAPI } from '@/lib/api'
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import StatsCard from '@/components/StatsCard'
import ClientsList from '@/components/ClientsList'

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [clients, setClients] = useState([])

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      router.push('/login')
      return
    }

    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [statsRes, clientsRes] = await Promise.all([
        dashboardAPI.getStats(),
        clientsAPI.list(),
      ])
      setStats(statsRes.data)
      setClients(clientsRes.data)
    } catch (error) {
      toast.error('فشل تحميل البيانات')
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-primary-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">جاري التحميل...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header
          sidebarOpen={sidebarOpen}
          onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
          onLogout={handleLogout}
        />

        {/* Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Stats Grid */}
              {stats && (
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <StatsCard
                    label="إجمالي الدين"
                    value={`₪${stats.total_debt.toFixed(2)}`}
                    icon="📊"
                    trend="up"
                  />
                  <StatsCard
                    label="إجمالي التحصيل"
                    value={`₪${stats.total_collected.toFixed(2)}`}
                    icon="💰"
                    trend="up"
                  />
                  <StatsCard
                    label="الرصيد الصافي"
                    value={`₪${stats.net_balance.toFixed(2)}`}
                    icon="💵"
                    trend={stats.net_balance > 0 ? 'up' : 'down'}
                  />
                  <StatsCard
                    label="عدد العملاء"
                    value={stats.clients_count.toString()}
                    icon="👥"
                  />
                </div>
              )}

              {/* Clients Section */}
              <div className="mt-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">العملاء</h2>
                <ClientsList clients={clients} onDataChange={loadData} />
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
