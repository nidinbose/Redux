import React, { useEffect } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { getProducts } from '../../Features/productSlice';
import { Link } from 'react-router-dom';
const GetProduct = () => {

    const dispatch=useDispatch();
    const {products,error,loading}=useSelector((state)=>state.product)

    useEffect(()=>{
        dispatch(getProducts())
    },[dispatch])
  return (
    <div>
       {products.map((item,index)=>(
       <Link to={`/productInfo/${item._id}`}>
        <div key={index}>
        <img src={item.image} alt=""  className='w-10 h-10'/>
        <p>{item.price}</p>
        <h1>{item.title}</h1>
        <h2>{item.description}</h2>
        </div>
       </Link>
       ))}
    </div>
  )
}

export default GetProduct