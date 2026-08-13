import api from './axiosConfig'

export const login = (credentials) => api.post('/auth/login', credentials)
export const logout = () => api.post('/auth/logout')
export const me = () => api.get('/auth/me')
