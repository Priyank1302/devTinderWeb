import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { BASE_URL } from './utils/constant';
import { addUser } from './utils/userSlice';

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(store => store.user)

  // redirect to feed if already logged in
  useEffect(() => {
    if(user) navigate("/feed")
  }, [user])

  const handleLogin = async () => {
    setError("")
    try {
        const res = await axios.post(BASE_URL + "/login", {
            emailId,
            password
        }, { withCredentials: true })

        dispatch(addUser(res.data.data));
        navigate("/feed")

    } catch(err) {
        setError(err?.response?.data || "Something went wrong!")
    }
  }

  return (
    <div className='flex justify-center items-center min-h-screen bg-base-200'>
      <div className="card bg-base-100 w-96 shadow-xl">
        <div className="card-body">

          <h2 className="card-title text-3xl font-bold justify-center mb-2">
            Welcome Back 👋
          </h2>
          <p className="text-center text-sm opacity-60 mb-4">
            Login to your DevTinder account
          </p>

          <div className="form-control mb-3">
            <label className="label">
              <span className="label-text font-semibold">Email</span>
            </label>
            <input
              type="email"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              placeholder="Enter your email"
              className="input input-bordered w-full"
            />
          </div>

          <div className="form-control mb-5">
            <label className="label">
              <span className="label-text font-semibold">Password</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="input input-bordered w-full"
            />
          </div>

          {error && (
            <p className='text-red-500 text-sm mb-2'>{error}</p>
          )}

          <button
            onClick={handleLogin}
            className="btn btn-primary w-full"
          >
            Login
          </button>

          <p className="text-center text-sm mt-4 opacity-70">
            Don't have an account?
            <Link to="/signup" className="link link-primary ml-1 font-semibold">
              Sign up
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login