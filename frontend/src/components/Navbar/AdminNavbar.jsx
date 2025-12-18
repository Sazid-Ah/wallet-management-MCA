import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import './AdminNavbar.scss'
import AdminAvatar from '../../assets/avatar.png' // Use separate admin avatar if needed
import { useSelector } from 'react-redux'

const AdminNavbar = () => {
    const admin = useSelector((state) => state.auth?.user)

    const name = admin?.name || "Admin"
    const image = admin?.image || AdminAvatar
    const role = admin?.role === "admin" || admin?.isAdmin ? 'Admin' : ''
    const Amount = 1000

    return (
        <div className='navbar admin-navbar'>
            <div className='wrapper'>
                

                <div className='wallet-display'>
                    Wallet Amount: ₹{Amount}
                </div>

                <div className='items'>
                    <div className='item'>
                        <img
                            src={image}
                            alt={name}
                            className='avatar'
                        />
                    </div>

                    <div className='item admin'>
                        <span className='admin-name'>{name}</span>
                        <p className='admin-role'>{role}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminNavbar
