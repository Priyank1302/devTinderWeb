import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from './utils/constant';
import { addUser } from './utils/userSlice';

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password,setPassword] = useState("")
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
        const res = await axios.post(BASE_URL+"/login", {
            emailId,
            password
        }, { withCredentials: true }) //sends/receives cookies

        console.log(res.data)
        // redirect to feed after login

        dispatch(addUser(res.data.data));
        navigate("/feed")
        // navigate("/user/feed")

    } catch(err) {
        console.error(err.response?.data || err.message)
    }
}
  return (
    <div className='flex justify-center items-center min-h-screen bg-base-200'>
    <div className="card bg-base-100 w-96 shadow-xl">
      <div className="card-body">
        
        {/* Header */}
        <h2 className="card-title text-3xl font-bold justify-center mb-4">
          Welcome Back 👋
        </h2>
        <p className="text-center text-sm text-gray-500 mb-4">
          Login to your DevTinder account
        </p>
  
        {/* Email */}
        <div className="form-control mb-3">
          <label className="label">
            <span className="label-text font-semibold">Email</span>
          </label>
          <input 
            type="email"
            value={emailId}
            onChange = {(e)=>setEmailId(e.target.value)}
            placeholder="Enter your email" 
            className="input input-bordered w-full" 
          />
        </div>
  
        {/* Password */}
        <div className="form-control mb-5">
          <label className="label">
            <span className="label-text font-semibold">Password</span>
          </label>
          <input 
            type="password"
            value={password}
            onChange = {(e)=>setPassword(e.target.value)}
            placeholder="Enter your password" 
            className="input input-bordered w-full" 
          />
          {/* <label className="label">
            <a href="#" className="label-text-alt link link-hover text-primary">
              Forgot password?
            </a>
          </label> */}
        </div>
  
        {/* Button */}
        <div className="card-actions">
          <button onClick={handleLogin} className="btn btn-primary w-full">
            Login
          </button>
        </div>
  
        {/* Signup link */}
        <p className="text-center text-sm mt-4">
          Don't have an account? 
          <a href="#" className="link link-primary ml-1">Sign up</a>
        </p>
  
      </div>
    </div>
  </div>
  )
}

export default Login