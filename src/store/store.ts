import { configureStore } from "@reduxjs/toolkit";
import { mealSlice } from "../features/meal/mealSlice";
import { categorySlice } from "../features/category/categorySlice";


const store = configureStore({
  reducer: {
    category: categorySlice.reducer,
    meals: mealSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;