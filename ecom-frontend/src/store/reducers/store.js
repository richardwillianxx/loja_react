import {configureStore } from "@reduxjs/toolkit"
import { productReducer } from "./productReducer";
import { authReducer } from "./authReducer";
import { cartReducer } from "./cartReducer";

import { errorReducer } from "./errorReducer";


import { paymentMethodReducer } from "./paymentMethodReducer"

const cartItems = localStorage.getItem("cartItems")
    ? JSON.parse(localStorage.getItem("cartItems"))
    : [];

const user = localStorage.getItem("auth")
    ? JSON.parse(localStorage.getItem("auth"))
    : null;
  
const initialState = {
    carts: { cart: cartItems },
    auth:  { user: user },
};    
    

const store = configureStore({
    reducer:{
        products: productReducer,
        errors: errorReducer,
        carts: cartReducer,
        auth: authReducer,
        payment: paymentMethodReducer
    },
    preloadedState:initialState
})

export default store;