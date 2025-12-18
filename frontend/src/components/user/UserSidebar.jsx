import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import HomeIcon from '@mui/icons-material/Home'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import PersonIcon from '@mui/icons-material/Person'
import LogoutIcon from '@mui/icons-material/Logout'
import './UserSidebar.scss'

const UserSidebar = () => {
    const navigate = useNavigate()

    const logoutHandler = () => {
        localStorage.removeItem('userInfo')
        navigate('/login')
    }

    return (
        <aside className="userSidebar">
            <div className="userLogo">
                <h2>My Panel</h2>
            </div>

            <ul className="userMenu">

                <li>
                    <NavLink
                        to="/home"
                        className={({ isActive }) => (isActive ? 'active' : '')}
                    >
                        <HomeIcon />
                        <span>Home</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/transactions"
                        className={({ isActive }) => (isActive ? 'active' : '')}
                    >
                        <ReceiptLongIcon />
                        <span>Transactions</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/requests"
                        className={({ isActive }) => (isActive ? 'active' : '')}
                    >
                        <SupportAgentIcon />
                        <span>Requests</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/profile"
                        className={({ isActive }) => (isActive ? 'active' : '')}
                    >
                        <PersonIcon />
                        <span>Profile</span>
                    </NavLink>
                </li>

                <li onClick={logoutHandler} className="logout">
                    <LogoutIcon />
                    <span>Logout</span>
                </li>

            </ul>
        </aside>
    )
}

export default UserSidebar
