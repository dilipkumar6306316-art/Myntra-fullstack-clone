import {configureStore } from "@reduxjs/toolkit";
import itemsSlice from "./itemsSlice";
import fetchStatusSlice from "./fetchStatusSlice";
import bagSlice from "./bagSlice";







const myntraStore = configureStore({
  reducer: {
  items: itemsSlice.reducer, //esake baad agla kya hoga
  
  fetchStatusSlice: fetchStatusSlice.reducer,
  bag: bagSlice.reducer,
  }
});

export default myntraStore;