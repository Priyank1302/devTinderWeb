import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feeReducer from "./feedSlice"
import connectionReducer from "./connectionSlice"
import requestReducer from './requestSlice'

const appStore = configureStore({
    reducer:{
        user: userReducer,
        feed: feeReducer,
        connections: connectionReducer,
        requests: requestReducer
    },
})

export default appStore;