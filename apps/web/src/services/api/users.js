import api from './axiosConfig'

export const getUser = (id) => api.get(`/users/${id}`)
export const listUsers = (params) => api.get('/users', { params })
