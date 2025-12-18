import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Spinner from '../../components/Spinner/Spinner'
import { useSelector, useDispatch } from 'react-redux'
import { register, reset } from '../../features/auth/authSlice'
import './Register.scss'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    identificationType: '',
  })

  const { name, email, password, phone, address, identificationType } = formData

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  )

  useEffect(() => {
    if (isError) {
      alert(message)
    }

    if (isSuccess || user) {
      navigate('/home')
    }

    dispatch(reset())
  }, [dispatch, navigate, isError, isSuccess, user, message])

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }))
  }

  const onSubmit = (e) => {
    e.preventDefault()

    const userData = {
      name,
      email,
      password,
      phone,
      address,
      identificationType,
    }

    dispatch(register(userData))
  }

  if (isLoading) {
    return <Spinner />
  }

  return (
    <div className="register">
      <div className="register__container">

        {/* HEADER */}
        <div className="register__header">
          <h1>Create Account</h1>
          <p>Join our platform and get started today</p>
        </div>

        {/* FORM */}
        <form className="register__form" onSubmit={onSubmit}>
          <div className="form__grid">

            <div className="form__control">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={onChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="form__control">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={onChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="form__control">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={phone}
                onChange={onChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="form__control">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={password}
                onChange={onChange}
                placeholder="Create password"
                required
              />
            </div>

            <div className="form__control">
              <label>Identification Type</label>
              <select
                name="identificationType"
                value={identificationType}
                onChange={onChange}
                required
              >
                <option value="">Select ID type</option>
                <option value="aadhaar">Aadhaar</option>
                <option value="pan">PAN</option>
                <option value="passport">Passport</option>
                <option value="driving_license">Driving License</option>
              </select>
            </div>

            <div className="form__control full">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={address}
                onChange={onChange}
                placeholder="Enter full address"
                required
              />
            </div>

          </div>

          <button className="btn register-btn" type="submit">
            Create Account
          </button>

          <p className="small__text" style={{
            textAlign: 'center',
            fontSize: '0.85rem',
            color: '#da3535ff',
          }} >
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </form>

      </div>
    </div>
  )
}

export default Register
