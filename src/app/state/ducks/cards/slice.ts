import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CardType } from "./types";
import { initialCards } from "../../../../mocks/initialData";

interface InitialState {
	items: CardType[],
	activeCardId: string
}

const initialState: InitialState = {
  items: initialCards,
  activeCardId: "",
};

export const cardsSlice = createSlice({
  name: "cards",
  initialState,
  reducers: {
    addCard: (state, action: PayloadAction<CardType>) => {
      state.items.push(action.payload);
    },
    deleteCard: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((card) => card.id !== action.payload);
    },
    editCard: (state, action: PayloadAction<CardType>) => {
      state.items = state.items.map((card) => {
        if (card.id === action.payload.id) return action.payload;
        return card;
      });
		},
		setActiveCardId: (state, action: PayloadAction<string>) => {
			state.activeCardId = action.payload;
		}
  },
});

export const { addCard, editCard, deleteCard, setActiveCardId } = cardsSlice.actions;

export default cardsSlice.reducer;
