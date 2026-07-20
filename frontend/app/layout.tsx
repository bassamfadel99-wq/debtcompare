import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DebtCompare Pro - إدارة الديون الاحترافية',
  description: 'منصة احترافية لإدارة الديون والتحصيلات مع استخراج ذكي من ملفات PDF',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-arabic bg-gradient-to-br from-slate-50 via-white to-primary-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
