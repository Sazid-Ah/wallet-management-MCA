import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Home from './pages/Home/Home'
import Transactions from './pages/Transactions/Transactions'
import Request from './pages/Request/Request'
import Profile from './pages/Profile/Profile'
import NotFound from './pages/NotFound/NotFound'

import Admin from './pages/Admin/Admin'
import AdminDashboard from './pages/Admin/AdminDashboard.jsx'
import AdminUsers from './pages/Admin/AdminUsers.jsx'
import AdminTransactions from './pages/Admin/AdminTransactions.jsx'

import ProtectedRoutes from './ProtectedRoutes'
import AdminProtectedRoutes from './AdminProtectedRoutes.jsx'
import ErrorBoundary from './ErrorBoundary'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AdminReports from './components/AdminComponent/Report/Report.jsx'
import FundTransfer from './pages/MoneyTransfer/index.jsx'
import AddBenefiaciary from './pages/addBenefiaciary/AddBenefiaciary.jsx'

function App() {
  return (
    <div className="app">
      <Router>
        <ErrorBoundary>
          <Routes>

            {/* Public Routes */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* ================= USER ROUTES ================= */}
            <Route element={<ProtectedRoutes />}>
              <Route path="/home" element={<Home />} />
              <Route path="/send-money" element={<FundTransfer />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/requests" element={<Request />} />
              <Route path="/add-beneficiary" element={<AddBenefiaciary />} />
              <Route path="/profile" element={<Profile />} />
            </Route>


            {/* ================= ADMIN ROUTES ================= */}
            <Route path="/admin" element={<AdminProtectedRoutes />}>
              <Route element={<Admin />}>  {/* Admin Layout */}
                <Route index element={<AdminDashboard />} />          {/* /admin */}
                <Route path="dashboard" element={<AdminDashboard />} /> {/* /admin/dashboard */}
                <Route path="reports" element={<AdminReports />} /> {/* /admin/dashboard */}
                <Route path="users" element={<AdminUsers />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="transactions" element={<AdminTransactions />} />
              </Route>
            </Route>


            {/* 404 */}
            <Route path="*" element={<NotFound />} />

          </Routes>
        </ErrorBoundary>
      </Router>

      <ToastContainer />
    </div>
  )
}

export default App

