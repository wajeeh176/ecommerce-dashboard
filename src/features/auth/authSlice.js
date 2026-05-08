import { createSlice } from "@reduxjs/toolkit";
import { users } from "../../mock/data";

const savedUser = JSON.parse(localStorage.getItem("user"));

const initialState = {
  user: savedUser || null,
};


const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload;

      const foundUser = users.find(
        (user) =>
          user.email === email &&
          user.password === password
      );

      if (foundUser) {
        state.user = foundUser;

        localStorage.setItem(
          "user",
          JSON.stringify(foundUser)
        );
      } else {
        alert("Invalid credentials");
      }
    },

    logout: (state) => {
      state.user = null;

      localStorage.removeItem("user");
    },
  },
});


export const { login, logout } =
  authSlice.actions;

export default authSlice.reducer;