import { NavLink, useNavigate } from 'react-router-dom'
import './Sidebar.scss'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded'
import AccountBoxRoundedIcon from '@mui/icons-material/AccountBoxRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded'
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded'
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded'
import { logout, reset } from '../../features/auth/authSlice'
import { useDispatch, useSelector } from 'react-redux'
import SendRoundedIcon from '@mui/icons-material/SendRounded'


const Sidebar = ({ collapsed }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user } = useSelector((state) => state.auth || {})
  const walletBalance = user?.wallet || 0
  const isAdmin = user?.isAdmin

  const handleLogout = () => {
    dispatch(logout())
    dispatch(reset())
    navigate('/')
  }

  return (
    <aside className={`sidebar`}>

      <div className="top">
        <span className="logo">{collapsed ? 'EP' : 'EasyPay'}</span>
      </div>


      <div className="center">
        <ul>

          {!collapsed && <p className="title">MAIN</p>}

          <NavLink to="/home" className="link">
            {({ isActive }) => (
              <li className={isActive ? "active" : ""}>
                <DashboardRoundedIcon className="icon" />
                {!collapsed && <span>Dashboard</span>}
              </li>
            )}
          </NavLink>

          {!collapsed && <p className="title">MANAGEMENT</p>}

          {isAdmin && (
            <NavLink to="/users" className="link">
              {({ isActive }) => (
                <li className={isActive ? "active" : ""}>
                  <PeopleRoundedIcon className="icon" />
                  {!collapsed && <span>Users</span>}
                </li>
              )}
            </NavLink>
          )}

          <NavLink to="/send-money" className="link">
            {({ isActive }) => (
              <li className={isActive ? "active" : ""}>
                <SendRoundedIcon className="icon" />
                {!collapsed && <span>Send Money</span>}
              </li>
            )}
          </NavLink>

          <NavLink to="/transactions" className="link">
            {({ isActive }) => (
              <li className={isActive ? "active" : ""}>
                <CompareArrowsRoundedIcon className="icon" />
                {!collapsed && <span>Transactions</span>}
              </li>
            )}
          </NavLink>



          <NavLink to="/requests" className="link">
            {({ isActive }) => (
              <li className={isActive ? "active" : ""}>
                <AttachMoneyRoundedIcon className="icon" />
                {!collapsed && <span>Requests</span>}
              </li>
            )}
          </NavLink>

          {!collapsed && <p className="title">ACCOUNT</p>}

          <NavLink to="/profile" className="link">
            {({ isActive }) => (
              <li className={isActive ? "active" : ""}>
                <AccountBoxRoundedIcon className="icon" />
                {!collapsed && <span>Profile</span>}
              </li>
            )}
          </NavLink>

          <li className="logout" onClick={handleLogout}>
            <LogoutRoundedIcon className="icon" />
            {!collapsed && <span>Logout</span>}
          </li>

        </ul>
      </div>
    </aside>
  )
}

export default Sidebar
