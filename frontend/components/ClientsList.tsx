'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { clientsAPI } from '@/lib/api'
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi'

interface Client {
  id: number
  name: string
  phone?: string
  total_debt: number
  last_update: string
}

interface ClientsListProps {
  clients: Client[]
  onDataChange: () => void
}

export default function ClientsList({
  clients,
  onDataChange,
}: ClientsListProps) {
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editForm, setEditForm] = useState<Partial<Client>>({})

  const handleDelete = async (id: number) => {
    if (!confirm('هل أنت متأكد من حذف هذا العميل؟')) return

    try {
      await clientsAPI.delete(id)
      toast.success('تم حذف العميل بنجاح')
      onDataChange()
    } catch (error) {
      toast.error('فشل حذف العميل')
    }
  }

  const handleEdit = (client: Client) => {
    setEditingId(client.id)
    setEditForm(client)
  }

  const handleSaveEdit = async (id: number) => {
    try {
      await clientsAPI.update(id, editForm)
      toast.success('تم تحديث العميل بنجاح')
      setEditingId(null)
      onDataChange()
    } catch (error) {
      toast.error('فشل تحديث العميل')
    }
  }

  if (clients.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-slate-600 mb-4">لا توجد عملاء بعد</p>
        <button className="btn-primary inline-flex items-center gap-2">
          <FiPlus />
          إضافة عميل
        </button>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <motion.table
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full text-right"
      >
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="px-6 py-3 text-sm font-semibold text-slate-700">الاسم</th>
            <th className="px-6 py-3 text-sm font-semibold text-slate-700">الهاتف</th>
            <th className="px-6 py-3 text-sm font-semibold text-slate-700">الرصيد</th>
            <th className="px-6 py-3 text-sm font-semibold text-slate-700">آخر تحديث</th>
            <th className="px-6 py-3 text-sm font-semibold text-slate-700">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client, idx) => (
            <motion.tr
              key={client.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="border-b border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <td className="px-6 py-4">
                {editingId === client.id ? (
                  <input
                    type="text"
                    value={editForm.name || ''}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="input-field text-sm"
                  />
                ) : (
                  <span className="font-medium text-slate-900">{client.name}</span>
                )}
              </td>
              <td className="px-6 py-4 text-slate-600">
                {editingId === client.id ? (
                  <input
                    type="text"
                    value={editForm.phone || ''}
                    onChange={(e) =>
                      setEditForm({ ...editForm, phone: e.target.value })
                    }
                    className="input-field text-sm"
                  />
                ) : (
                  client.phone || '-'
                )}
              </td>
              <td className="px-6 py-4">
                <span className="font-bold text-primary-600">
                  ₪{Number(client.total_debt).toFixed(2)}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">
                {new Date(client.last_update).toLocaleDateString('ar-SA')}
              </td>
              <td className="px-6 py-4">
                <div className="flex gap-2">
                  {editingId === client.id ? (
                    <>
                      <button
                        onClick={() => handleSaveEdit(client.id)}
                        className="px-3 py-1 bg-success-600 text-white rounded text-sm hover:bg-success-700"
                      >
                        حفظ
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1 bg-slate-300 text-slate-700 rounded text-sm hover:bg-slate-400"
                      >
                        إلغاء
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(client)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded transition-colors"
                      >
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(client.id)}
                        className="p-2 text-danger-600 hover:bg-danger-50 rounded transition-colors"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </motion.table>
    </div>
  )
}
