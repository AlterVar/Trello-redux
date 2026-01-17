import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ColumnType } from "./types";
import { initialColumns } from "../../../../mocks/initialData";

const initialState: { items: ColumnType[] } = {
  items: initialColumns,
};

export const columnSlice = createSlice({
  name: "columns",
  initialState,
  reducers: {
    editColumn: (state, action: PayloadAction<ColumnType>) => {
      state.items = state.items.map((column) => {
        if (column.id === action.payload.id) column.name = action.payload.name;
        return column;
      });
    },
  },
});

export const { editColumn } = columnSlice.actions;

export default columnSlice.reducer;
