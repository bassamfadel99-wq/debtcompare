'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { pdfAPI } from '@/lib/api'
import { FiUploadCloud, FiCheck, FiX } from 'react-icons/fi'

interface ExtractedData {
  name: string
  phone: string
  given: number
  taken: number
  net_balance: number
}

export default function PDFUploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [extractedData, setExtractedData] = useState<ExtractedData[]>([])
  const [loading, setLoading] = useState(false)
  const [editingRows, setEditingRows] = useState<Set<number>>(new Set())
  const [editedData, setEditedData] = useState<ExtractedData[]>([])

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile?.type === 'application/pdf') {
      setFile(droppedFile)
    } else {
      toast.error('الرجاء رفع ملف PDF فقط')
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      toast.error('الرجاء اختيار ملف أولاً')
      return
    }

    setLoading(true)
    try {
      const response = await pdfAPI.upload(file)
      setExtractedData(response.data)
      setEditedData(response.data)
      toast.success('تم استخراج البيانات بنجاح')
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'فشل رفع الملف')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      await pdfAPI.saveExtracted(editedData)
      toast.success('تم حفظ البيانات بنجاح')
      setFile(null)
      setExtractedData([])
      setEditedData([])
    } catch (error: any) {
      toast.error('فشل حفظ البيانات')
    } finally {
      setLoading(false)
    }
  }

  const toggleRowEdit = (index: number) => {
    const newSet = new Set(editingRows)
    if (newSet.has(index)) {
      newSet.delete(index)
    } else {
      newSet.add(index)
    }
    setEditingRows(newSet)
  }

  const updateEditedData = (index: number, field: string, value: any) => {
    const updated = [...editedData]
    updated[index] = { ...updated[index], [field]: value }
    setEditedData(updated)
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 mb-8">رفع ملف PDF</h1>

        {/* Upload Area */}
        {!extractedData.length ? (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            className="card border-2 border-dashed border-primary-300 hover:border-primary-500 transition-colors cursor-pointer mb-8"
          >
            <div className="text-center py-16">
              <FiUploadCloud className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">اسحب الملف هنا</h3>
              <p className="text-slate-600 mb-6">أو انقر لاختيار ملف PDF</p>
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
                id="file-input"
              />
              <label htmlFor="file-input" className="btn-primary cursor-pointer">
                اختر ملف
              </label>
              {file && (
                <p className="mt-4 text-sm text-primary-600 font-medium">
                  {file.name}
                </p>
              )}
            </div>
          </div>
        ) : null}

        {/* Action Buttons */}
        {file && !extractedData.length && (
          <div className="mb-8">
            <button
              onClick={handleUpload}
              disabled={loading}
              className="btn-primary disabled:opacity-50"
            >
              {loading ? 'جاري المعالجة...' : 'استخراج البيانات'}
            </button>
          </div>
        )}

        {/* Extracted Data Table */}
        {extractedData.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card mb-8"
          >
            <h2 className="text-2xl font-bold text-slate-900 mb-6">البيانات المستخرجة</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">الاسم</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">الهاتف</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">أعطيت</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">أخذت</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">الرصيد</th>
                    <th className="px-6 py-3 text-sm font-semibold text-slate-700">الإجراء</th>
                  </tr>
                </thead>
                <tbody>
                  {editedData.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="px-6 py-4">
                        {editingRows.has(idx) ? (
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) =>
                              updateEditedData(idx, 'name', e.target.value)
                            }
                            className="input-field text-sm"
                          />
                        ) : (
                          <span className="font-medium">{item.name}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {editingRows.has(idx) ? (
                          <input
                            type="text"
                            value={item.phone}
                            onChange={(e) =>
                              updateEditedData(idx, 'phone', e.target.value)
                            }
                            className="input-field text-sm"
                          />
                        ) : (
                          item.phone || '-'
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {editingRows.has(idx) ? (
                          <input
                            type="number"
                            value={item.given}
                            onChange={(e) =>
                              updateEditedData(idx, 'given', parseFloat(e.target.value))
                            }
                            className="input-field text-sm"
                          />
                        ) : (
                          `${item.given.toFixed(2)}`
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {editingRows.has(idx) ? (
                          <input
                            type="number"
                            value={item.taken}
                            onChange={(e) =>
                              updateEditedData(idx, 'taken', parseFloat(e.target.value))
                            }
                            className="input-field text-sm"
                          />
                        ) : (
                          `${item.taken.toFixed(2)}`
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`font-bold ${
                            item.net_balance > 0
                              ? 'text-danger-600'
                              : 'text-success-600'
                          }`}
                        >
                          {item.net_balance.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {editingRows.has(idx) ? (
                          <button
                            onClick={() => toggleRowEdit(idx)}
                            className="p-2 text-success-600 hover:bg-success-50 rounded"
                          >
                            <FiCheck className="w-5 h-5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => toggleRowEdit(idx)}
                            className="p-2 text-primary-600 hover:bg-primary-50 rounded"
                          >
                            تعديل
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex gap-4">
              <button
                onClick={handleSave}
                disabled={loading}
                className="btn-primary disabled:opacity-50"
              >
                {loading ? 'جاري الحفظ...' : 'حفظ البيانات'}
              </button>
              <button
                onClick={() => {
                  setExtractedData([])
                  setEditedData([])
                  setFile(null)
                }}
                className="btn-secondary"
              >
                إلغاء
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
