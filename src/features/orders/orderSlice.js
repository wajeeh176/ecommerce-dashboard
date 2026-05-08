import { createSlice } from "@reduxjs/toolkit";

import { orders as mockOrders } from "../../mock/data";

const orderSlice = createSlice({
  name: "orders",

  initialState: {
    list: mockOrders,
  },

  reducers: {
    addOrder: (state, action) => {
      state.list.push(action.payload);
    },

    updateOrder: (state, action) => {
      const index = state.list.findIndex(
        (order) =>
          order.id === action.payload.id
      );

      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
  },
});

export const {
  addOrder,
  updateOrder,
} = orderSlice.actions;

export default orderSlice.reducer;