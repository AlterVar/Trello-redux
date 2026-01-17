import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store";
import type { CardType } from "./types";

const selectCardById = () =>
  createSelector(
    [
      (state: RootState) => state.cards.items,
      (state: RootState) => state.cards.activeCardId,
    ],
    (cards: CardType[], activeCardId: string) => {
      return cards.find((card) => card.id === activeCardId);
    }
  );
const selectCardsForColumn = (columnId: string) =>
  createSelector(
    [
      (state: RootState) => state.cards.items,
      (state: RootState) => state.users.currentUser,
    ],
    (cards: CardType[], currentUser: string) => {
      return cards.filter(
        (card) =>
          card.columnId === columnId &&
          (card.shared.includes(currentUser) || card.author === currentUser)
      );
    }
  );

export { selectCardById, selectCardsForColumn };
