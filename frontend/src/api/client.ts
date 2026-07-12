import axios from 'axios'

const api = axios.create({
  baseURL: '/api/esg',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message || err.message || 'Request failed'
    console.error('[API Error]', msg)
    return Promise.reject(new Error(msg))
  }
)

export default api

export const goals = {
  list: (params?: Record<string, any>) => api.get('/goal', { params }).then((r) => r.data),
  get: (id: number) => api.get(`/goal/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/goal', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/goal/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/goal/${id}`).then((r) => r.data),
  start: (id: number) => api.post(`/goal/${id}/start`).then((r) => r.data),
  achieved: (id: number) => api.post(`/goal/${id}/achieved`).then((r) => r.data),
  missed: (id: number) => api.post(`/goal/${id}/missed`).then((r) => r.data),
}

export const challenges = {
  list: (params?: Record<string, any>) => api.get('/challenge', { params }).then((r) => r.data),
  get: (id: number) => api.get(`/challenge/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/challenge', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/challenge/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/challenge/${id}`).then((r) => r.data),
  activate: (id: number) => api.post(`/challenge/${id}/activate`).then((r) => r.data),
  complete: (id: number) => api.post(`/challenge/${id}/complete`).then((r) => r.data),
  join: (challengeId: number, employeeId: number) =>
    api.post(`/challenge/${challengeId}/join`, { employee_id: employeeId }).then((r) => r.data),
}

export const csr = {
  list: (params?: Record<string, any>) => api.get('/csr', { params }).then((r) => r.data),
  get: (id: number) => api.get(`/csr/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/csr', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/csr/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/csr/${id}`).then((r) => r.data),
  confirm: (id: number) => api.post(`/csr/${id}/confirm`).then((r) => r.data),
  complete: (id: number) => api.post(`/csr/${id}/complete`).then((r) => r.data),
  register: (activityId: number, employeeId: number) =>
    api.post(`/csr/${activityId}/register`, { employee_id: employeeId }).then((r) => r.data),
}

export const policies = {
  list: (params?: Record<string, any>) => api.get('/policy', { params }).then((r) => r.data),
  get: (id: number) => api.get(`/policy/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/policy', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/policy/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/policy/${id}`).then((r) => r.data),
  publish: (id: number) => api.post(`/policy/${id}/publish`).then((r) => r.data),
  acknowledge: (policyId: number, employeeId: number) =>
    api.post(`/policy/${policyId}/acknowledge`, { employee_id: employeeId }).then((r) => r.data),
}

export const badges = {
  list: (params?: Record<string, any>) => api.get('/badge', { params }).then((r) => r.data),
  get: (id: number) => api.get(`/badge/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/badge', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/badge/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/badge/${id}`).then((r) => r.data),
}

export const rewards = {
  list: (params?: Record<string, any>) => api.get('/reward', { params }).then((r) => r.data),
  get: (id: number) => api.get(`/reward/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/reward', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/reward/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/reward/${id}`).then((r) => r.data),
}

export const carbon = {
  list: (params?: Record<string, any>) => api.get('/carbon', { params }).then((r) => r.data),
  get: (id: number) => api.get(`/carbon/${id}`).then((r) => r.data),
  create: (data: any) => api.post('/carbon', data).then((r) => r.data),
  update: (id: number, data: any) => api.put(`/carbon/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/carbon/${id}`).then((r) => r.data),
  confirm: (id: number) => api.post(`/carbon/${id}/confirm`).then((r) => r.data),
}

export const dashboard = {
  stats: () => api.get('/dashboard').then((r) => r.data),
}
