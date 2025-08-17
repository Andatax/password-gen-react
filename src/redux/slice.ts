import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
	password: string;
}

const initialState: CounterState = {
	password: "",
};

export const passwordGeneratorSlice = createSlice({
	name: "passwordGenerator",
	initialState,
	reducers: {
		setPassword: (state, action: PayloadAction<string>) => {
			state.password = action.payload;
		},
	},
});

export const { setPassword } = passwordGeneratorSlice.actions;
export default passwordGeneratorSlice.reducer;
