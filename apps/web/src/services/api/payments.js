import api from './axiosConfig'

export const requestPayment = (payload) => api.post('/payments/request', payload)
export const listPayments = (params) => api.get('/payments', { params })
