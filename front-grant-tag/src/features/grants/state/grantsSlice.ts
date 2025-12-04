import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { grantsApi, type Grant, type CreateGrantDto } from '../api/grantsApi';

interface GrantsState {
  items: Grant[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: GrantsState = {
  items: [],
  status: 'idle',
  error: null,
};

export const createGrant = createAsyncThunk(
  'grants/createGrant',
  async (grantData: CreateGrantDto) => {
    const response = await grantsApi.createGrant(grantData);
    return response;
  }
);

export const fetchGrants = createAsyncThunk(
  'grants/fetchGrants',
  async () => {
    const response = await grantsApi.fetchGrants();
    return response;
  }
);

const grantsSlice = createSlice({
  name: 'grants',
  initialState,
  reducers: {
    addGrant: (state, action: PayloadAction<Grant>) => {
      state.items.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createGrant.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(createGrant.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items.push(action.payload);
      })
      .addCase(createGrant.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to create grant';
      })
      .addCase(fetchGrants.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchGrants.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchGrants.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Failed to fetch grants';
      });
  },
});


export const { addGrant } = grantsSlice.actions;
export default grantsSlice.reducer;
