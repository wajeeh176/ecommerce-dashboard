import { createSlice } from "@reduxjs/toolkit";

import { users as mockUsers } from "../../mock/data";


const userSlice = createSlice({
    name: "users",

    initialState: {
        list: mockUsers,
    },

    reducers: {
        addUser: (state, action) => {
            state.list.push(action.payload);
        },
    },

    updateUser: (state, action) => {
        const index = state.list.findIndex(
            (user) => user.id === action.payload.id
        );

        if (index !== -1) {
            state.list[index] = action.payload;
        }
    },

    deleteUser: (state, action) => {
        state.list = state.list.filter(
            (user) => user.id !== action.payload
        );
    },
});

export const {
    addUser,
    updateUser,
    deleteUser,
} = userSlice.actions;

export default userSlice.reducer;