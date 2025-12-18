import axios from 'axios'
import { API_URL } from '../constants'

// ------------------------------
// User login
// ------------------------------
const login = async (userData) => {
  const response = await axios.post(`${API_URL}/api/users/login`, userData)
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data))
  }
  return response.data
}

// ------------------------------
// Admin login
// ------------------------------
const adminLogin = async (adminData) => {
  const response = await axios.post(`${API_URL}/api/users/admin/login`, adminData) // ✅ separate endpoint
  if (response.data) {
    localStorage.setItem('admin', JSON.stringify(response.data))
  }
  return response.data
}

// ------------------------------
// Register new user
// ------------------------------
const register = async (userData) => {
  const response = await axios.post(`${API_URL}/api/users/register`, userData)
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data))
  }
  return response.data
}

// ------------------------------
// Get all users (admin protected)
// ------------------------------
const getAllUsers = async (token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } }
  const response = await axios.get(`${API_URL}/get_users`, config)
  return response.data
}

// ------------------------------
// Logout
// ------------------------------
const logout = () => {
  localStorage.removeItem('user')
  localStorage.removeItem('admin')
}

const authService = {
  login,
  adminLogin,
  register,
  getAllUsers,
  logout,
}

export default authService
