import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Register from './Components/Auth/Register'
import Login from './Components/Auth/Login'
import Admin from './Components/Dashboard/Admin'
import AddProduct from './Components/Products/AddProduct'
import GetProduct from './Components/Products/GetProduct'
import ProductInfo from './Components/Products/ProductInfo'
import EditProduct from './Components/Products/EditProduct'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='register' Component={Register}/>
        <Route path='login' Component={Login}/>
         <Route path='admin' Component={Admin}/>
               <Route path='addProduct' Component={AddProduct}/>
                  <Route path='/' Component={GetProduct}/>
                    <Route path='/productInfo/:id' Component={ProductInfo}/>
                        <Route path='/editProduct/:id' Component={EditProduct}/>
        
        
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App