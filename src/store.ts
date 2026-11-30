import { configureStore } from "@reduxjs/toolkit";
import patientCategoriesReducer from "./slices/patientCategoriesSlice";
import userReducer from "./slices/userSlice";

export const store = configureStore({
  reducer: {
    patientCategories: patientCategoriesReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
