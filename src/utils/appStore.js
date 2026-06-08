import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feeReducer from "./feedSlice"

const appStore = configureStore({
    reducer:{
        user: userReducer,
        feed: feeReducer
    },
})

export default appStore;