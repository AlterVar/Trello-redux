import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type UsersType, type UserType } from "./types";

const initialState: UsersType = {
	currentUser: "",
	users: []
}

export const usersSlice = createSlice({
  name: "users",
  initialState,
	reducers: {
    addUser: (state: UsersType, action: PayloadAction<UserType>) => {
			state.users.push(action.payload);
			state.currentUser = action.payload.username;
		},
		changeCurrentUser: (state: UsersType, action: PayloadAction<string>) => {
			state.currentUser = action.payload;
		}
  },
});

export const { addUser, changeCurrentUser } = usersSlice.actions;

export default usersSlice.reducer;