import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  headers: { 'Content-Type': 'application/json' },
});

// ── Categorias ────────────────────────────────────────────────
export const getCategorias = () => api.get('/categorias').then(r => r.data);
export const getCategoria  = (id) => api.get(`/categorias/${id}`).then(r => r.data);
export const createCategoria = (data) => api.post('/categorias', data).then(r => r.data);
export const updateCategoria = (id, data) => api.put(`/categorias/${id}`, data).then(r => r.data);
export const deleteCategoria = (id) => api.delete(`/categorias/${id}`).then(r => r.data);

// ── Pontos de Coleta ──────────────────────────────────────────
export const getPontos = (params) => api.get('/pontos', { params }).then(r => r.data);
export const getPonto  = (id) => api.get(`/pontos/${id}`).then(r => r.data);
export const createPonto = (data) => api.post('/pontos', data).then(r => r.data);
export const updatePonto = (id, data) => api.put(`/pontos/${id}`, data).then(r => r.data);
export const deletePonto = (id) => api.delete(`/pontos/${id}`).then(r => r.data);

// ── Descartes ─────────────────────────────────────────────────
export const getDescartes = (params) => api.get('/descartes', { params }).then(r => r.data);
export const getDescarte  = (id) => api.get(`/descartes/${id}`).then(r => r.data);
export const createDescarte = (data) => api.post('/descartes', data).then(r => r.data);
export const updateDescarte = (id, data) => api.put(`/descartes/${id}`, data).then(r => r.data);
export const deleteDescarte = (id) => api.delete(`/descartes/${id}`).then(r => r.data);
export const getResumo = () => api.get('/descartes/stats/resumo').then(r => r.data);

export default api;
