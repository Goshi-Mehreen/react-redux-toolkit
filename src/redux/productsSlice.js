
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const resp = await fetch("https://dummyjson.com/products");

      if (!resp.ok) {
        throw new Error(`HTTP Error: ${resp.status}`);
      }

      const jsonResp = await resp.json();

      console.log("Fetched Products:", jsonResp);

      return jsonResp.products;

    } catch (error) {
      console.error("Fetch Error:", error.message);
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  status: "idle",
  error: null
};

const productsSlice = createSlice({
  name: "productsSlice",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  }
});

export default productsSlice.reducer;
