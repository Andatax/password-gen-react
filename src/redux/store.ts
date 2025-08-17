import { configureStore } from "@reduxjs/toolkit";
import passwordGeneratorReducer from "./slice";
export const store = configureStore({
	reducer: {
		passwordGenerator: passwordGeneratorReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
