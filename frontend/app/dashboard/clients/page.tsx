'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { clientsAPI } from '@/lib/api'
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'

interface Client {
  id: number
  name: string
  phone?: string
  total_debt: number
  last_update: string
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '' })

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    try {
      const response = await clientsAPI.list()
      setClients(response.data)
    } catch (error) {
      toast.error('فشل تحميل العملاء')
    } finally {
      setLoading(false)
    }
  }

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await clientsAPI.create(formData)
      toast.success('تم إضافة العميل بنجاح')
      setFormData({ name: '', phone: '' })
      setShowForm(false)
      loadClients()
    } catch (error) {
      toast.error('فشل إضافة العميل')
    }
  }

  const handleDeleteClient = async (id: number) => {
    if (!confirm('هل أنت متأكد من حذف هذا العميل؟')) return
    try {
      await clientsAPI.delete(id)
      toast.success('تم حذف العميل بنجاح')
      loadClients()
    } catch (error) {
      toast.error('فشل حذف العميل')
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="card text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">إدارة العملاء</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2"
          >
            <FiPlus />
            إضافة عميل
          </button>
        </div>

        {/* Add Client Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card mb-8"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6">إضافة عميل جديد</h2>
            <form onSubmit={handleAddClient} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  الاسم
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="input-field"
                />
              </div>
              <div className="flex gap-4">
                <button type="submit" className="btn-primary">
                  إضافة
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Clients List */}
        {clients.length > 0 ? (
          <div className="card">
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">
                      الاسم
                    </th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">
                      الهاتف
                    </th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">
                      الرصيد
                    </th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">
                      آخر تحديث
                    </th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">
                      الإجراءات
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((client, idx) => (
                    <motion.tr
                      key={client.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="border-b border-slate-200 hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {client.name}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {client.phone || '-'}
                      </td>
                      <td className="px-6 py-4 font-bold text-primary-600">
                        ﷼{Number(client.total_debt).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {new Date(client.last_update).toLocaleDateString('ar-SA')}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDeleteClient(client.id)}
                          className="p-2 text-danger-600 hover:bg-danger-50 rounded transition-colors"
                        >
                          <FiTrash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-slate-600 mb-4">لا توجد عملاء بعد</p>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <FiPlus />
              إضافة أول عميل
            </button>
          </div>
        )}
      </motion.div>
    </div>
  )
}
