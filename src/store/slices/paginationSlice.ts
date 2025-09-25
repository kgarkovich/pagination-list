import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IPagination } from '../../types';

const initialState: IPagination = {
  page: 1,
  pageSize: 10,
};

const paginationSlice = createSlice({
  name: 'pagination',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload;
    },
  },
});

export const { setPage, setPageSize } = paginationSlice.actions;
export default paginationSlice.reducer;
