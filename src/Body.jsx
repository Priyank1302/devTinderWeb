import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Outlet, useNavigate } from 'react-router-dom'
import Footer from './Footer'
import NavBar from './NavBar'
import { BASE_URL } from './utils/constant'
import { addUser } from './utils/userSlice'

const Body = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const fetchUser = async()=>{
       try {
        const res = await axios.get(BASE_URL+"/profile/view",{
            withCredentials:true
        })
        dispatch(addUser(res.data));
           
       } catch (error) {

           console.log(error)
           navigate("/login")
       }
    }

  useEffect(()=>{
    fetchUser();  
  },[])
    
  return (
    <div>
        <NavBar/>
        {/* <Outlet/>any children roues of body like profile login will rneder here */}
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default Body