'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCheck, FiTrendingUp, FiFileText } from 'react-icons/fi'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const features = [
  {
    icon: '📄',
    title: 'استخراج ذكي من PDF',
    description: 'تحليل ملفات PDF العربية بذكاء اصطناعي لاستخراج بيانات العملاء والديون',
  },
  {
    icon: '📊',
    title: 'لوحة تحكم متقدمة',
    description: 'عرض إحصائيات وتقارير مفصلة عن الديون والتحصيلات',
  },
  {
    icon: '🔄',
    title: 'مقارنة التقارير',
    description: 'قارن بين تقارير قديمة وحديثة لتتبع التغييرات والتحصيلات',
  },
  {
    icon: '👥',
    title: 'إدارة العملاء',
    description: 'أدر قائمة العملاء والديون والمدفوعات بسهولة',
  },
  {
    icon: '📁',
    title: 'تصدير Excel',
    description: 'صدر التقارير إلى ملفات Excel احترافية',
  },
  {
    icon: '🔒',
    title: 'أمان عالي',
    description: 'حماية كاملة لبيانات العملاء والديون',
  },
]

const steps = [
  { number: 1, title: 'تسجيل الحساب', description: 'إنشء حسابك الخاص بسهولة' },
  { number: 2, title: 'رفع الملفات', description: 'رفع ملفات PDF من نظامك المحاسبي' },
  { number: 3, title: 'مراجعة البيانات', description: 'تحقق من البيانات المستخرجة وعدلها' },
  { number: 4, title: 'التقارير', description: 'احصل على تقارير شاملة وإحصائيات' },
]

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    setIsLoggedIn(!!token)
  }, [])

  return (
    <div className="overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass-effect backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">DC</span>
              </div>
              <h1 className="text-xl font-bold text-slate-900">DebtCompare Pro</h1>
            </div>
            <div className="flex gap-4">
              {isLoggedIn ? (
                <>
                  <Link href="/dashboard" className="btn-primary">
                    لوحة التحكم
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/login" className="btn-secondary">
                    دخول
                  </Link>
                  <Link href="/register" className="btn-primary">
                    تسجيل
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              إدارة الديون بطريقة{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                احترافية
              </span>
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              منصة متكاملة لاستخراج البيانات من ملفات PDF وإدارة الديون والعملاء بسهولة وأمان
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/register" className="btn-primary flex items-center gap-2">
                ابدأ الآن
                <FiArrowRight />
              </Link>
              <button className="btn-secondary">شاهد العرض التوضيحي</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-primary-50/50">
        <div className="max-w-7xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12 text-slate-900"
          >
            المميزات الرئيسية
          </motion.h3>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, idx) => (
              <motion.div key={idx} variants={item} className="card group hover:bg-gradient-to-br hover:from-primary-50 hover:to-white">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h4>
                <p className="text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12 text-slate-900"
          >
            كيفية الاستخدام
          </motion.h3>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="card text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {step.number}
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{step.title}</h4>
                <p className="text-sm text-slate-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-6"
          >
            هل أنت مستعد؟
          </motion.h3>
          <p className="text-lg text-white/90 mb-8">انضم إلى آلاف المستخدمين الذين يديرون ديونهم بطريقة احترافية</p>
          <Link href="/register" className="inline-flex px-8 py-3 bg-white text-primary-600 font-bold rounded-lg hover:bg-slate-100 transition-colors duration-200">
            ابدأ مجاناً اليوم
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="mb-4">© 2024 DebtCompare Pro. جميع الحقوق محفوظة</p>
          <p className="text-slate-400">منصة احترافية لإدارة الديون والعملاء</p>
        </div>
      </footer>
    </div>
  )
}
