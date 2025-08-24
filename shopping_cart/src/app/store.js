import { configureStore, createReducer } from "@reduxjs/toolkit";
import productReducer from '../Feature/shopCart/ProductSlice';
import cartReducer from '../Feature/shopCart/CartSlice';

export const store = configureStore({
    reducer:{
        products:productReducer,
        cart:cartReducer
    }

})