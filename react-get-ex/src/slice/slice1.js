import api1 from "../api/api1";
import { createSlice } from "@reduxjs/toolkit";

const slice1 = createSlice({
  name: "users",
  initialState: {
    data: [],
    loading: false,
    error: ""
  },
  extraReducers: (builder) => {
    builder
      .addCase(api1.pending, (state, action) => {
        state.data = [];
        state.loading = true;     
        state.error = "";
      })
      .addCase(api1.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;  
        state.error = "";
      })
      .addCase(api1.rejected, (state, action) => {
        state.data = [];
        state.loading = false;   
        state.error = "Network Error";
      });
  }
});

export default slice1.reducer;
