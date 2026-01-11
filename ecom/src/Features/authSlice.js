import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
import axios from 'axios'


const API="http://localhost:3003/api"

export const registerUser=createAsyncThunk(
    'auth/Createuser',
    async(userData,{rejectWithValue})=>{
     try {
        const res=await axios.post(`${API}/register`,userData)
        return res.data
     } catch (error) {
        return rejectWithValue(error.response?.data?.message)
     }
    }
)

export const login=createAsyncThunk(
    'auth/login',
    async(userData,{rejectWithValue})=>{
        try {
            const res=await axios.post(`${API}/userLogin`,userData)
            return res.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message)
        }
    }
)


const authSlice=createSlice({
    name:"auth",
    initialState:{
     loading:false,
     user:null,
     token:null
    },

    reducers:{
        logout:(state)=>{
            state.user=null,
            state.token=null,
            state.error=null
        }
    },
    extraReducers:(builder)=>{
        builder

        .addCase(registerUser.pending,(state)=>{
        state.loading=true
        })

        .addCase(registerUser.fulfilled,(state,action)=>{
          state.loading=false,
          state.user=(action.payload)
        })

        .addCase(registerUser.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload
        })

        .addCase(login.pending,(state)=>{
            state.loading=true
        })

        .addCase(login.fulfilled,(state,action)=>{
            state.loading=false,
              state.user = action.payload.user; 
        state.token = action.payload.token;
        })

           .addCase(login.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.payload
        })
    }
})
export const { logout } = authSlice.actions;
export default authSlice.reducer