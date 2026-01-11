import React, { useState } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { addProduct } from '../../Features/productSlice'

const AddProduct = () => {
 
    const dispatch=useDispatch()
const {loading,error}=useSelector((state)=>state.product)
    const [form,setForm]=useState({
        image:"",
        title:"",
        description:"",
        price:""
    })

    const handleChange=(e)=>{
        setForm((prev)=>({...prev,[e.target.name]:e.target.value}))
    }

    const handleFileChange=(e)=>{
        const file=e.target.files[0]
        if(!file) return

        const reader=new FileReader()
        reader.readAsDataURL(file)

        reader.onload=()=>{
            setForm((prev)=>({...prev,image:reader.result}))
        }
    
    }
        const submitProduct=async(e)=>{
            e.preventDefault()
            try {
               await dispatch(addProduct(form)).unwrap()
               alert("Product added successfully")
               setForm({
                      image:"",
        title:"",
        description:"",
        price:""
               }) 
               e.target.reset()
            } catch (error) {
                alert(`Error in response `)
            }
        }
  return (
    <div>  <form onSubmit={submitProduct}>
      <h2>Add Product</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        required
      />

      <input
        type="text"
        name="title"
        placeholder="Title"
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        onChange={handleChange}
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Product"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form></div>
  )
}

export default AddProduct