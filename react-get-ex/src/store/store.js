import slice from "../slice/slice";
import { configureStore } from "@reduxjs/toolkit";

const  store = configureStore({
    reducer:{
        "users":slice
    }
})

export default store;