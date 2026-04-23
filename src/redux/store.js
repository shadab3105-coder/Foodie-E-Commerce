import { configureStore } from "@reduxjs/toolkit";

import cartSlice from "./cartSlice"
export const store=configureStore({
    reducer:{
        cart:cartSlice    //1st reducer store hogaya
    }
})