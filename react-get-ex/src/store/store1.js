import slice1 from "../slice/slice1";
import { configureStore } from "@reduxjs/toolkit";

const  store1 = configureStore({
    reducer:{
        "users":slice1
    }
})

export default store1;