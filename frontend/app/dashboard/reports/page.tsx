'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { pdfAPI } from '@/lib/api'
import { FiUploadCloud, FiDownload } from 'react-icons/fi'

export default function ReportsPage() {
  const [oldFile, setOldFile] = useState<File | null>(null)
  const [newFile, setNewFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [comparison, setComparison] = useState<any[]>([])

  const handleCompare = async () => {
    if (!oldFile || !newFile) {
      toast.error('الرجاء اختيار ملفي PDF')
      return
    }

    setLoading(true)
    try {
      const response = await pdfAPI.compare(oldFile, newFile)
      setComparison(response.data)
      toast.success('تمت المقارنة بنجاح')
    } catch (error: any) {
      toast.error('فشل المقارنة')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 mb-8">المقارنات والتقارير</h1>

        {/* Upload Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Old File */}
          <div className="card border-2 border-dashed border-primary-300 p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-4">التقرير القديم</h3>
            <div className="text-center">
              <FiUploadCloud className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setOldFile(e.target.files?.[0] || null)}
                className="hidden"
                id="old-file"
              />
              <label htmlFor="old-file" className="btn-secondary cursor-pointer inline-block">
                اختر ملف
              </label>
              {oldFile && (
                <p className="mt-4 text-sm text-primary-600 font-medium">{oldFile.name}</p>
              )}
            </div>
          </div>

          {/* New File */}
          <div className="card border-2 border-dashed border-primary-300 p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-4">التقرير الجديد</h3>
            <div className="text-center">
              <FiUploadCloud className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setNewFile(e.target.files?.[0] || null)}
                className="hidden"
                id="new-file"
              />
              <label htmlFor="new-file" className="btn-secondary cursor-pointer inline-block">
                اختر ملف
              </label>
              {newFile && (
                <p className="mt-4 text-sm text-primary-600 font-medium">{newFile.name}</p>
              )}
            </div>
          </div>
        </div>

        {/* Compare Button */}
        <div className="mb-8">
          <button
            onClick={handleCompare}
            disabled={loading || !oldFile || !newFile}
            className="btn-primary disabled:opacity-50"
          >
            {loading ? 'جاري المقارنة...' : 'مقارنة التقارير'}
          </button>
        </div>

        {/* Comparison Results */}
        {comparison.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6">نتائج المقارنة</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">الاسم</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">الرصيد السابق</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">الرصيد الجديد</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">التغيير</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                      <td className="px-6 py-4">
                        {Number(item.old_balance).toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        {Number(item.new_balance).toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`font-bold ${
                            item.delta_balance > 0
                              ? 'text-danger-600'
                              : 'text-success-600'
                          }`}
                        >
                          {item.delta_balance > 0 ? '+' : ''}
                          {Number(item.delta_balance).toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="badge badge-warning">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
