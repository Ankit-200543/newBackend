import {createSlice} from '@reduxjs/toolkit';


const authErrorSlice=createSlice({
    name:'authError',
    initialState:{
        authError:false
    },
    reducers :{
        setAuthError:(state,action)=>{
            state.authError=action.payload

        }
    }
})


export const {setAuthError}=authErrorSlice.actions;
export default authErrorSlice.reducer;