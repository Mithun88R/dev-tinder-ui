import { configureStore } from "@reduxjs/toolkit";

import UserReducer from "../redux/slices/userSlice";
import FeedReducer from "../redux/slices/feedSlice";
import ConnectionReducer from "../redux/slices/connectionSlice";
import RequestReducer from "../redux/slices/requestSlice";

const store = configureStore({
  reducer: {
    user: UserReducer,
    feed: FeedReducer,
    connections: ConnectionReducer,
    requests: RequestReducer,
  },
});

export default store;
