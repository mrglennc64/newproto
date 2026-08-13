import api from './axiosConfig'

export const listWorks = (params) => api.get('/works', { params })
export const getWork = (id) => api.get(`/works/${id}`)
