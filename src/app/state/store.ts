import { combineReducers, configureStore } from "@reduxjs/toolkit";
import usersSlice from "./ducks/users/slice";
import cardsSlice from "./ducks/cards/slice";
import columnSlice from "./ducks/columns/slice";
import {FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import storage from "redux-persist/es/storage";

const persistConfig = {
	key: "root",
	storage,
};

const rootReducer = combineReducers({
    users: usersSlice,
    cards: cardsSlice,
    columns: columnSlice,
});
const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
	reducer: persistedReducer,
	middleware: (getDefaultMiddleware) => getDefaultMiddleware({
		serializableCheck: {
			ignoredActions: [FLUSH, REHYDRATE, PURGE, PAUSE, PERSIST, REGISTER]
		}
	}),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
