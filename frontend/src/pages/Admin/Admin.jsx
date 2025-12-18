import { useEffect } from 'react'
import './Admin.scss'
import Sidebar from '../../components/Sidebar/Sidebar'
import Navbar from '../../components/Navbar/Navbar'

import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import Paper from '@mui/material/Paper'
import { TableContainer, TableHead, TableRow } from '@mui/material'

import { useDispatch, useSelector } from 'react-redux'
import { getusers } from '../../features/auth/authSlice'
import { verify, verifyReset } from '../../features/verify/verifySlice'
import Loader from '../../components/Loader/Loader'
import AdminSidebar from '../../components/Sidebar/AdminSidebar'
import AdminNavbar from '../../components/Navbar/AdminNavbar'
import { Outlet } from 'react-router-dom'

const Admin = () => {
  const dispatch = useDispatch()

  const { users, isLoading } = useSelector((state) => state?.auth || {})
  const { verifySuccess } = useSelector((state) => state?.verify || {})

  // ✅ Make sure users is ALWAYS an array
  const safeUsers = Array.isArray(users) ? users : []

  useEffect(() => {
    dispatch(getusers())

    if (verifySuccess) {
      dispatch(verifyReset())
    }
  }, [dispatch, verifySuccess])

  const handleVerify = (user) => {
    const verifiedUser = {
      _id: user._id,
      isVerified: true,
    }

    dispatch(verify(verifiedUser))
  }

  return (
    <div className='list'>
      <AdminSidebar />

      <div className='listContainer'>
        <AdminNavbar />
        <div>
          <Outlet></Outlet>
        </div>
        {/* <div className='usersList'>
          <h1>Users</h1>

          <div className='usersListContainer'>
            {isLoading ? (
              <Loader />
            ) : (
              <TableContainer component={Paper} className='table'>
                <Table sx={{ minWidth: 650 }}>

                  <TableHead>
                    <TableRow>
                      <TableCell className='tableCell tableHead'>
                        Acc No
                      </TableCell>

                      <TableCell className='tableCell tableHead'>
                        Name
                      </TableCell>

                      <TableCell className='tableCell tableHead'>
                        Email
                      </TableCell>

                      <TableCell className='tableCell tableHead'>
                        Phone
                      </TableCell>

                      <TableCell className='tableCell tableHead'>
                        Status
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {safeUsers.length > 0 ? (
                      safeUsers.map((user) => (
                        <TableRow key={user._id}>

                          <TableCell className='tableCell'>
                            {user._id}
                          </TableCell>

                          <TableCell className='tableCell'>
                            <div className='cellWrapper'>
                              <img
                                src={user.image || '/placeholder.png'}
                                alt={user.name || 'User'}
                                className='image'
                              />
                              {user.name}
                            </div>
                          </TableCell>

                          <TableCell className='tableCell'>
                            {user.email}
                          </TableCell>

                          <TableCell className='tableCell'>
                            {user.phone}
                          </TableCell>

                          <TableCell className='tableCell'>
                            {user.isVerified ? (
                              <button className='verifiedBtn' disabled>
                                Verified ✅
                              </button>
                            ) : (
                              <button
                                className='verifyBtn'
                                onClick={() => handleVerify(user)}
                              >
                                Verify
                              </button>
                            )}
                          </TableCell>

                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} align='center'>
                          No Users Found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>

                </Table>
              </TableContainer>
            )}
          </div>
        </div> */}
      </div>
    </div>
  )
}

export default Admin
