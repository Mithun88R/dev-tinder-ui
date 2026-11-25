import { configureStore } from "@reduxjs/toolkit";

import UserReducer from "../redux/slices/userSlice";

const store = configureStore({
  reducer: {
    user: UserReducer,
  },
});

export default store;
