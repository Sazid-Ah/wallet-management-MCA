import React from 'react'
import './UserNavbar.scss'
import NotificationsIcon from '@mui/icons-material/Notifications'

const UserNavbar = () => {
    const user = JSON.parse(localStorage.getItem('userInfo'))

    return (
        <div className="userNavbar">
            <div className="userNavbarWrapper">

                <h3 className="userTitle">
                    Hi, <span>{user?.name || 'User'}</span>
                </h3>

                <div className="userItems">
                    <NotificationsIcon className="icon" />

                    <img
                        src={
                            user?.image ||
                            'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
                        }
                        alt="profile"
                        className="userAvatar"
                    />
                </div>

            </div>
        </div>
    )
}

export default UserNavbar
