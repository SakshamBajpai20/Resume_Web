import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../api/api';

export const fetchResumes = createAsyncThunk('resumes/fetch', async () => { const res = await API.get('/resume'); return res.data; });
export const createResume = createAsyncThunk('resumes/create', async (payload) => { const res = await API.post('/resume', payload); return res.data; });
export const updateResume = createAsyncThunk('resumes/update', async ({ id, data }) => { const res = await API.put(`/resume/${id}`, data); return res.data; });
export const deleteResume = createAsyncThunk('resumes/delete', async (id) => { await API.delete(`/resume/${id}`); return id; });

const slice = createSlice({
  name: 'resumes',
  initialState: { list: [], status: 'idle' },
  reducers: {},
  extraReducers: builder => {
    builder.addCase(fetchResumes.fulfilled, (state, action) => { state.list = action.payload; });
    builder.addCase(createResume.fulfilled, (state, action) => { state.list.push(action.payload); });
    builder.addCase(updateResume.fulfilled, (state, action) => { state.list = state.list.map(r => r.id === action.payload.id ? action.payload : r); });
    builder.addCase(deleteResume.fulfilled, (state, action) => { state.list = state.list.filter(r => r.id !== action.payload); });
  }
});
export default slice.reducer;
