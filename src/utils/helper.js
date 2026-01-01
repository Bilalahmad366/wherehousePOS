import { useApi } from '@/services/apiService'
import { setLocalStorage } from '@/services/localStorage'
const { request } = useApi()

export const Login = async (data) => {
  let response = await request('/auth/login', 'POST', data)
  setLocalStorage(response)
  return response
}

export const AddUnit = async (data) => {
  return await request('/units/add', 'POST', data)
}

export const UpdateUnit = async (id, data) => {
  return await request(`/units/update/${id}`, 'PUT', data)
}
export const DeleteUnit = async (id) => {
  return await request(`/units/delete/${id}`, 'DELETE')
}

export const getUnits = async () => {
  return await request(`/units/all`, 'GET')
}

export const GetIngredients = async () => {
  return await request(`/ingredient/`, 'GET')
}

export const AddIngredients = async (data) => {
  return await request(`/ingredient/`, 'POST', data)
}

export const UpdateIngredient = async (id, data) => {
  return await request(`/ingredient/${id}`, 'PUT', data)
}

export const DeleteIngredient = async (id) => {
  return await request(`/ingredient/delete/${id}`, 'DELETE')
}

export const AddMenu = async (data) => {
  return await request(`/menu/`, 'POST', data)
}

export const FetchMenu = async () => {
  return await request(`/menu/`, 'GET')
}
export const GetMenuById = async (id) => {
  return await request(`/menu/${id}`, 'GET')
}

export const UpdateMenu = async (id, data) => {
  return await request(`/menu/${id}`, 'PUT', data)
}

export const DeleteMenu = async (id) => {
  return await request(`/menu/${id}`, 'DELETE')
}

export const GetSales = async () => {
  return await request(`/sales`, 'GET')
}

export const AddSale = async (data) => {
  return await request(`/sales`, 'POST', data)
}

export const UpdateSale = async (id, data) => {
  return await request(`/sales/${id}`, 'PUT', data)
}

export const DeleteSale = async (id) => {
  return await request(`/sales/${id}`, 'DELETE')
}

export const DashboardSummary = async () => {
  return await request(`/dashboard/`, 'GET')
}
