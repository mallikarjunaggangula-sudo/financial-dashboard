import axios from "axios";
import { createAsyncThunk} from "@reduxjs/toolkit"; 

const api1 = createAsyncThunk("users", async()=>{
  try{
    const {data} = await axios.get(`"https://jsonplaceholder.typicode.com/comments/"`);
     return data;

  }catch(error){
    console.log(error);
  }
})
export default api1;