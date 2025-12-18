// import React, { useState, useEffect } from 'react'
// import './Login.scss'
// import Spinner from '../../components/Spinner/Spinner'
// import { useSelector, useDispatch } from 'react-redux'
// import { useNavigate, Link } from 'react-router-dom'
// import { login, reset } from '../../features/auth/authSlice'
// import { adminLogin } from '../../features/auth/adminSlice.js' // ✅ Admin API slice
// import VisibilityIcon from '@mui/icons-material/Visibility'
// import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
// import { toast, Toaster } from 'react-hot-toast'

// const Login = () => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()

//   const { user, isError, isSuccess, isLoading, message } = useSelector(
//     (state) => state.auth
//   )
//   const [showPassword, setShowPassword] = useState(false)
//   const [loginType, setLoginType] = useState("user") // user/admin

//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//   })

//   const { email, password } = formData

//   useEffect(() => {

//     if (isError) {
//       toast.error(message)
//     }
//     console.log("isSuccess", isSuccess);
//     console.log("user", user);
//     if (isSuccess && user) {

//       toast.success('Login successful')
//       console.log("Logged in user:", user);
//       // Redirect based on role
//       if (loginType === "admin") {
//         navigate('/admin')
//       } else {
//         navigate('/home')
//       }
//     }

//     dispatch(reset())
//   }, [dispatch, navigate, isError, isSuccess, user, message, loginType])

//   const onSubmit = (e, type) => {
//     e.preventDefault()
//     setLoginType(type)

//     if (!email || !password) {
//       toast.error('All fields are required')
//       return
//     }

//     if (type === 'admin') {
//       // ✅ Dispatch admin API call
//       dispatch(adminLogin({ email, password }))
//     } else {
//       // ✅ Dispatch user login API
//       dispatch(login({ email, password }))
//     }
//   }

//   const onChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }))
//   }

//   if (isLoading) return <Spinner />

//   return (
//     <div className='login'>
//       <Toaster position='top-right' reverseOrder={false} />

//       <div className='login__glass'>
//         <h1>Welcome Back 👋</h1>
//         <p>Login to your EasyPay account</p>

//         <form>
//           <div className='form__control'>
//             <input
//               type='email'
//               name='email'
//               placeholder='Enter your email'
//               value={email}
//               onChange={onChange}
//               required
//             />
//           </div>

//           <div className='form__control password__box'>
//             <input
//               type={showPassword ? 'text' : 'password'}
//               name='password'
//               placeholder='Enter your password'
//               value={password}
//               onChange={onChange}
//               required
//             />

//             <span onClick={() => setShowPassword(!showPassword)}>
//               {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
//             </span>
//           </div>

//           <div className="login__btns">
//             <button
//               type='button'
//               className='btn__login user'
//               onClick={(e) => onSubmit(e, 'user')}
//             >
//               Login as User
//             </button>

//             <button
//               type='button'
//               className='btn__login admin'
//               onClick={(e) => onSubmit(e, 'admin')}
//             >
//               Login as Admin
//             </button>
//           </div>

//           <div className='login__options'>
//             <Link to='/forgot-password'>Forgot password?</Link>
//           </div>

//           <p className='small__text'>
//             Don’t have an account?
//             <Link to='/register'> Create</Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default Login


import React, { useState, useEffect } from 'react'
import './Login.scss'
import Spinner from '../../components/Spinner/Spinner'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { login, reset } from '../../features/auth/authSlice'
import { adminLogin, resetAdmin } from '../../features/auth/adminSlice'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import { toast, Toaster } from 'react-hot-toast'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // USER STATE
  const {
    user,
    isError: userError,
    isSuccess: userSuccess,
    isLoading: userLoading,
    message: userMessage,
  } = useSelector((state) => state.auth)

  // ADMIN STATE  ✅
  const {
    admin,
    isError: adminError,
    isSuccess: adminSuccess,
    isLoading: adminLoading,
    message: adminMessage,
  } = useSelector((state) => state.admin)

  const [showPassword, setShowPassword] = useState(false)
  const [loginType, setLoginType] = useState('user')

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const { email, password } = formData

  // ✅ USER LOGIN EFFECT
  useEffect(() => {
    if (userError) {
      toast.error(userMessage)
    }

    if (userSuccess && user) {
      toast.success('User Login Successful ✅')
      navigate('/home')
    }

    dispatch(reset())
  }, [userError, userSuccess, user, userMessage, navigate, dispatch])

  // ✅ ADMIN LOGIN EFFECT (IMPORTANT FIX)
  useEffect(() => {
    if (adminError) {
      toast.error(adminMessage)
    }

    if (adminSuccess && admin) {
      toast.success('Admin Login Successful ✅')
      navigate('/admin')
    }

    dispatch(resetAdmin())
  }, [adminError, adminSuccess, admin, adminMessage, navigate, dispatch])

  const onSubmit = (e, type) => {
    e.preventDefault()
    setLoginType(type)

    if (!email || !password) {
      toast.error('All fields are required')
      return
    }

    if (type === 'admin') {
      dispatch(adminLogin({ email, password }))
    } else {
      dispatch(login({ email, password }))
    }
  }

  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (userLoading || adminLoading) return <Spinner />

  return (
    <div className='login'>
      <Toaster position='top-right' reverseOrder={false} />

      <div className='login__glass'>
        <h1>Welcome Back 👋</h1>
        <p>Login to your EasyPay account</p>

        <form>
          <div className='form__control'>
            <input
              type='email'
              name='email'
              placeholder='Enter your email'
              value={email}
              onChange={onChange}
            />
          </div>

          <div className='form__control password__box'>
            <input
              type={showPassword ? 'text' : 'password'}
              name='password'
              placeholder='Enter your password'
              value={password}
              onChange={onChange}
            />

            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </span>
          </div>

          <div className="login__btns">
            <button
              type='button'
              className='btn__login user'
              onClick={(e) => onSubmit(e, 'user')}
            >
              Login as User
            </button>

            <button
              type='button'
              className='btn__login admin'
              onClick={(e) => onSubmit(e, 'admin')}
            >
              Login as Admin
            </button>
          </div>

          <div className='login__options'>
            <Link to='/forgot-password'>Forgot password?</Link>
          </div>

          <p className='small__text'>
            Don’t have an account?
            <Link to='/register'> Create</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login

