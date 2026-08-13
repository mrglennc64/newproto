import api from './axiosConfig'

export const generateReport = (payload) => api.post('/reports/generate', payload)
export const listReports = (params) => api.get('/reports', { params })
