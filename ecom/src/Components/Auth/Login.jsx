import React from 'react'
import { useState } from 'react';
import { useDispatch,useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login } from '../../Features/authSlice';
import {jwtDecode} from 'jwt-decode'
const Login = () => {

    const dispatch=useDispatch();
    const navigate=useNavigate();
     
    const {error,loading}=useSelector((state)=>state.auth)

    const [form,setForm]=useState({
        email:"",
        password:""
    })

    const handleChange=(e)=>{
        setForm((prev)=>({...prev,[e.target.name]:e.target.value}))
    }

    const submitUser=async(e)=>{
        e.preventDefault();
        try {
            const User=await dispatch(login(form)).unwrap()
            if(!User?.token){
              console.log("token not receved");
              
            }
            const token=User.token
              localStorage.setItem("token",token)

              const decode=jwtDecode(token)
            
              const role=decode.role

               if(role=="admin"){
                navigate(`/admin`)
               }else{
                navigate(`/profile`)
               }
        } catch (error) {
              alert(err || "Login failed");
        }
    }
  return (
   <form onSubmit={submitUser}>
      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  )
}

export default Login