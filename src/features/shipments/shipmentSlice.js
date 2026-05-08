import { createSlice } from "@reduxjs/toolkit";

import { shipments as mockShipments } from "../../mock/data";

const shipmentSlice = createSlice({
  name: "shipments",

  initialState: {
    list: mockShipments,
  },

  reducers: {
    addShipment: (state, action) => {
      state.list.push(action.payload);
    },

    updateShipment: (state, action) => {
      const index = state.list.findIndex(
        (shipment) =>
          shipment.id === action.payload.id
      );

      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },

    deleteShipment: (state, action) => {
      state.list = state.list.filter(
        (shipment) =>
          shipment.id !== action.payload
      );
    },
  },
});

export const {
  addShipment,
  updateShipment,
  deleteShipment,
} = shipmentSlice.actions;

export default shipmentSlice.reducer;