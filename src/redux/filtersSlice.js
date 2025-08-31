import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    name: '',
  },
  reducers: {
    changeFilter: (state, action) => {
      state.name = action.payload;
    },
  },
});

// Экспорт экшенов
export const { changeFilter } = filtersSlice.actions;

// Экспорт редьюсера
export const filtersReducer = filtersSlice.reducer;

// Селектор
export const selectNameFilter = (state) => state.filters.name;
