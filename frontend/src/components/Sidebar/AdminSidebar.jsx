import { NavLink, useNavigate } from 'react-router-dom'
import './AdminSidebar.scss'

import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded'
import AccountBoxRoundedIcon from '@mui/icons-material/AccountBoxRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded'
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded'
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded'
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded'
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded'
import ApiRoundedIcon from '@mui/icons-material/ApiRounded'
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded'
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded'
import WebRoundedIcon from '@mui/icons-material/Web'

import { useDispatch, useSelector } from 'react-redux'
import { logout, reset } from '../../features/auth/authSlice'

const AdminSidebar = ({ collapsed }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { user } = useSelector((state) => state?.auth || {})
    const isAdmin = user?.role === 'admin' || user?.isAdmin === true

    const handleLogout = () => {
        dispatch(logout())
        dispatch(reset())
        localStorage.clear()
        navigate('/login')
    }

    const activeStyle = ({ isActive }) => ({
        textDecoration: 'none',
        backgroundColor: isActive ? '#0f344cb1' : 'transparent'
    })

    return (
        <aside className={`adminsidebar ${collapsed ? 'collapsed' : ''}`}>
            {/* TOP LOGO */}
            <div className='top'>
                <NavLink to='/admin/dashboard' style={{ textDecoration: 'none', color: '#222' }}>
                    {!collapsed && <span className='logo'>Admin Panel</span>}
                </NavLink>
            </div>

            <hr />

            <div className='center'>
                <ul>

                    {/* ========= ADMIN SECTION ========= */}
                    {!collapsed && <p className='title'>ADMIN</p>}

                    <NavLink to='/admin/dashboard' style={activeStyle}>
                        <li>
                            <DashboardRoundedIcon className='icon' />
                            {!collapsed && <span>Dashboard</span>}
                        </li>
                    </NavLink>

                    <NavLink to='/admin/reports' style={activeStyle}>
                        <li>
                            <DescriptionRoundedIcon className='icon' />
                            {!collapsed && <span>Reports</span>}
                        </li>
                    </NavLink>

                    {isAdmin && (
                        <NavLink to='/admin/users' style={activeStyle}>
                            <li>
                                <PeopleRoundedIcon className='icon' />
                                {!collapsed && <span>Manage Users</span>}
                            </li>
                        </NavLink>
                    )}

                    {/* ========= FINANCE SECTION ========= */}
                    {!collapsed && <p className='title'>FINANCE</p>}

                    <NavLink to='/admin/transactions' style={activeStyle}>
                        <li>
                            <CompareArrowsRoundedIcon className='icon' />
                            {!collapsed && <span>All Transactions</span>}
                        </li>
                    </NavLink>

                    <NavLink to='/admin/wallets' style={activeStyle}>
                        <li>
                            <AccountBalanceWalletRoundedIcon className='icon' />
                            {!collapsed && <span>User Wallets</span>}
                        </li>
                    </NavLink>

                    <NavLink to='/admin/requests' style={activeStyle}>
                        <li>
                            <AttachMoneyRoundedIcon className='icon' />
                            {!collapsed && <span>Payment Requests</span>}
                        </li>
                    </NavLink>

                    {/* ========= SECURITY SECTION ========= */}
                    {!collapsed && <p className='title'>SECURITY</p>}

                    <NavLink to='/admin/kyc' style={activeStyle}>
                        <li>
                            <VerifiedUserRoundedIcon className='icon' />
                            {!collapsed && <span>KYC Verification</span>}
                        </li>
                    </NavLink>
                    <NavLink to='/admin/system-logs' style={activeStyle}>
                        <li>
                            <HistoryRoundedIcon className='icon' />
                            {!collapsed && <span>System Logs</span>}
                        </li>
                    </NavLink>

                    <NavLink to='/admin/roles' style={activeStyle}>
                        <li>
                            <SecurityRoundedIcon className='icon' />
                            {!collapsed && <span>Roles & Permissions</span>}
                        </li>
                    </NavLink>

                    {/* ========= SUPPORT SECTION ========= */}
                    {!collapsed && <p className='title'>SUPPORT</p>}

                    <NavLink to='/admin/tickets' style={activeStyle}>
                        <li>
                            <SupportAgentRoundedIcon className='icon' />
                            {!collapsed && <span>Support Tickets</span>}
                        </li>
                    </NavLink>

                    <NavLink to='/admin/notifications' style={activeStyle}>
                        <li>
                            <NotificationsRoundedIcon className='icon' />
                            {!collapsed && <span>Notifications</span>}
                        </li>
                    </NavLink>

                    {/* ========= WEBSITE SECTION ========= */}
                    {!collapsed && <p className='title'>WEBSITE</p>}

                    <NavLink to='/admin/settings' style={activeStyle}>
                        <li>
                            <SettingsRoundedIcon className='icon' />
                            {!collapsed && <span>System Settings</span>}
                        </li>
                    </NavLink>

                    {/* ========= ACCOUNT ========= */}
                    {!collapsed && <p className='title'>ACCOUNT</p>}

                    <NavLink to='/admin/profile' style={activeStyle}>
                        <li>
                            <AccountBoxRoundedIcon className='icon' />
                            {!collapsed && <span>Profile</span>}
                        </li>
                    </NavLink>

                    <li className='logout' onClick={handleLogout}>
                        <LogoutRoundedIcon className='icon' />
                        {!collapsed && <span>Logout</span>}
                    </li>

                </ul>
            </div>
        </aside>
    )
}

export default AdminSidebar
