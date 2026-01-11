import React from 'react'
import { useState } from 'react';
import {useSelector,useDispatch} from 'react-redux'
import { registerUser } from '../../Features/authSlice';
import { useNavigate } from 'react-router-dom';


const Register = () => {

    const dispatch=useDispatch();
    const navigate=useNavigate();
    const {loading,error}=useSelector((state)=>state.auth)

    const [form,setForm]=useState({
        email:"",
        password:"",
        conformPassword:"",
        name:"",
        role:"admin"
    })

    const handleChange=(e)=>{
        setForm((pre)=>({...pre,[e.target.name]:e.target.value}))
    }

    const submitUser=async(e)=>{
        e.preventDefault()
        try {
            await(dispatch(registerUser(form))).unwrap()
            alert("user registred successfully")
            setForm({
                    email:"",
        password:"",
        conformPassword:"",
        name:"",
        role:""
            })
            e.target.reset()
        navigate(`/login`)
        } catch (error) {
           alert("Errror ")
            
        }
    }
  return (
    <div>
          <div>
      <form onSubmit={submitUser}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <input name="conformPassword" type="password" placeholder="Conform Password" onChange={handleChange} />

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
    </div>
  )
}

export default Register