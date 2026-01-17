import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store";
import type { ColumnType } from "./types";

const selectColumn = (id: string) =>
  createSelector(
    [(state: RootState) => state.columns.items],
    (columns: ColumnType[]) => {
      return columns.find((column) => column.id === id);
    }
  );

export { selectColumn };
