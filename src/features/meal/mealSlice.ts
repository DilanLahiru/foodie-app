import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Meal } from "../../types/mealPropTypes";
import { API_PATH, baseURL } from "../../utils/BaseUrl";

interface MealState {
  meals: Meal[];
  loading: boolean;
  error: string | null;
  selectedMeal: Meal | null;
  selectedMealLoading: boolean;
  favorites: string[]; // Array of meal IDs
}

const initialState: MealState = {
  meals: [],
  selectedMeal: null,
  loading: false,
  selectedMealLoading: false,
  error: null,
  favorites: [],
};

export const fetchMeals = createAsyncThunk(
  "meals/fetchMeals",
  async (searchTerm: string, { rejectWithValue }) => {
    try {
      const response = await baseURL.get(API_PATH.MEALS.LIST(searchTerm));
      if (!response.data.meals) {
        return rejectWithValue("No meals found");
      }
      return response.data.meals;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch meals");
    }
  }
);

export const fetchSelectedMeal = createAsyncThunk(
  "meals/fetchSelectedMeal",
  async (mealId: string, { rejectWithValue }) => {
    try {
      const response = await baseURL.get(API_PATH.MEALS.MEAL_DETAILS(mealId));
      if (!response.data.meals?.[0]) {
        return rejectWithValue("Meal not found");
      }
      return response.data.meals[0];
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch meal details");
    }
  }
);

export const mealSlice = createSlice({
  name: "meals",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const mealId = action.payload;
      const index = state.favorites.indexOf(mealId);
      if (index === -1) {
        state.favorites.push(mealId);
      } else {
        state.favorites.splice(index, 1);
      }
    },
    clearSelectedMeal: (state) => {
      state.selectedMeal = null;
      state.selectedMealLoading = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeals.fulfilled, (state, action) => {
        state.loading = false;
        state.meals = action.payload;
      })
      .addCase(fetchMeals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.meals = [];
      });

    builder
      .addCase(fetchSelectedMeal.pending, (state) => {
        state.selectedMealLoading = true;
        state.error = null;
      })
      .addCase(fetchSelectedMeal.fulfilled, (state, action) => {
        state.selectedMealLoading = false;
        state.selectedMeal = action.payload;
      })
      .addCase(fetchSelectedMeal.rejected, (state, action) => {
        state.selectedMealLoading = false;
        state.error = action.payload as string;
        state.selectedMeal = null;
      });
  }
});

export const { toggleFavorite, clearSelectedMeal } = mealSlice.actions;
export default mealSlice.reducer;