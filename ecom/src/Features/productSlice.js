import { createAsyncThunk ,createSlice} from "@reduxjs/toolkit";
import axios from 'axios'

const API="http://localhost:3003/api"


export const addProduct=createAsyncThunk(
    'admin/addProduct',
    async(productData,{rejectWithValue})=>{
     try {
        const res=await axios.post(`${API}/addProduct`,productData)
         return res.data
     } catch (error) {
        return rejectWithValue(error.response?.data?.message)
     }
    }
)

export const getProducts=createAsyncThunk(
    'getProduct',
    async(__,{rejectWithValue})=>{
        try {
            const res=await axios.get(`${API}/getProduct`)
            return res.data
        } catch (error) {
              return rejectWithValue(error.response?.data?.message)
        }
    }
)

export const getById=createAsyncThunk(
    'viewProduct',
    async(id,{rejectWithValue})=>{
        try {
            const res= await axios.get(`${API}/getProductId/${id}`)
            return res.data
        } catch (error) {
             return rejectWithValue(error.response?.data?.message)
        }
    }
)

export const updateProduct = createAsyncThunk(
  "product/updateProduct",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await axios.put(
        `${API}/updateProduct/${id}`,
        data
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
);





const productSlice=createSlice({
    name:"products",
    initialState:{
        products:[],
        error:null,
        loading:false,
        singleProduct:null
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
    
      .addCase(addProduct.pending,(state)=>{
        state.loading=true
      })
        .addCase(addProduct.fulfilled,(state,action)=>{
        state.loading=false,
        state.products.push(action.payload)
      })
        .addCase(addProduct.rejected,(state,action)=>{
        state.loading=false,
        state.error=action.payload
      })

    //   get
      .addCase(getProducts.pending,(state,action)=>{
        state.loading=true
      })

      .addCase(getProducts.fulfilled,(state,action)=>{
        state.loading=false,
        state.products=action.payload
      })

         .addCase(getProducts.rejected,(state,action)=>{
        state.loading=false,
        state.error=action.payload
      })
//    i
       .addCase(getById.pending,(state,action)=>{
        state.loading=true
      })

      .addCase(getById.fulfilled,(state,action)=>{
        state.loading=false,
        state.singleProduct=action.payload
      })

         .addCase(getById.rejected,(state,action)=>{
        state.loading=false,
        state.error=action.payload
      })

    //   upd

        .addCase(updateProduct.pending,(state,action)=>{
        state.loading=true
      })

      .addCase(updateProduct.fulfilled,(state,action)=>{
        state.loading=false,
        state.singleProduct=action.payload
      })

         .addCase(updateProduct.rejected,(state,action)=>{
        state.loading=false,
        state.error=action.payload
      })
    }
})

export default productSlice.reducer