
import './Navbar.scss'
import Avatar from '../../assets/avatar.png'
import { useSelector } from 'react-redux'
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded'

const Navbar = () => {
  const user = useSelector((state) => state.auth?.user)

  const name = user?.name || "Guest"
  const image = user?.image
  const isAdmin = user?.role === "admin" || user?.isAdmin

  return (
    <div className='navbar'>
      <div className='wrapper'>
        <div className="walletBox">
          <AccountBalanceWalletRoundedIcon className="walletIcon" />
          <div>
            <p className="walletLabel">Wallet Balance</p>
            <h2 className="walletAmount">₹ 2,000</h2>
          </div>
        </div>


        <div className='items'>
          <div className='item'>
            <img
              src={image || Avatar}
              alt={name}
              className='avatar'
            />
          </div>

          <div className='item admin'>
            {name}
            <p>{isAdmin ? 'Admin' : ''}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
