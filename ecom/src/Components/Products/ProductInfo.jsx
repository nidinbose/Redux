import React, { useEffect } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { getById } from '../../Features/productSlice'
import { useParams ,Link} from 'react-router-dom'

const ProductInfo = () => {
const dispatch=useDispatch()
const {id}=useParams()
const {singleProduct,loading,error}=useSelector((state)=>state.product)

useEffect(()=>{
    dispatch(getById(id))
},[dispatch,id])
  return (
    <div>ProductInfo

          <img src={singleProduct?.image} alt=""  className='w-70 h-70'/>
        <h1>{singleProduct?.title}</h1>

      <Link to={`/editProduct/${singleProduct?._id}`}>
        <button className='h-12 w-20 bg-red-500'>Edit product</button>
      </Link>
    </div>
  )
}

export default ProductInfo