import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  register: (email: string, password: string, businessName?: string) =>
    api.post('/auth/register', { email, password, business_name: businessName }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  refresh: (refreshToken: string) =>
    api.post('/auth/refresh', { refresh_token: refreshToken }),
}

// Clients API
export const clientsAPI = {
  list: () => api.get('/clients'),
  create: (client: any) => api.post('/clients', client),
  update: (id: number, client: any) => api.put(`/clients/${id}`, client),
  delete: (id: number) => api.delete(`/clients/${id}`),
}

// PDF API
export const pdfAPI = {
  upload: (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/pdf/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  saveExtracted: (records: any[]) =>
    api.post('/pdf/save-extracted', records),
  compare: (oldFile: File, newFile: File) => {
    const formData = new FormData()
    formData.append('old_file', oldFile)
    formData.append('new_file', newFile)
    return api.post('/pdf/compare', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
}

export default api
