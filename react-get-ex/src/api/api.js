import axios from "axios";
import {createAsyncThunk} from "@reduxjs/toolkit";
 const api = createAsyncThunk("users",async()=>{
   try{
    const {data} = await axios.get("https://jsonplaceholder.typicode.com")
    return data;
   }catch(err){
    console.log(err);
   }
 });
 export default api;