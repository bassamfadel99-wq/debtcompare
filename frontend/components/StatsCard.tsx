'use client'

import { motion } from 'framer-motion'
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi'

interface StatsCardProps {
  label: string
  value: string
  icon: string
  trend?: 'up' | 'down'
}

export default function StatsCard({
  label,
  value,
  icon,
  trend,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-slate-600 mb-1">{label}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
      {trend && (
        <div
          className={`flex items-center gap-1 text-sm font-medium ${
            trend === 'up' ? 'text-success-600' : 'text-danger-600'
          }`}
        >
          {trend === 'up' ? (
            <FiTrendingUp className="w-4 h-4" />
          ) : (
            <FiTrendingDown className="w-4 h-4" />
          )}
          <span>{trend === 'up' ? 'في ارتفاع' : 'في انخفاض'}</span>
        </div>
      )}
    </motion.div>
  )
}
