import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Базовый URL для API - замени YOUR_PROJECT_ID на свой Project ID от mockapi.io
// Например: https://675f123456789abc123.mockapi.io/contacts
const API_URL = 'https://68b41bbf45c90167876f8e99.mockapi.io/contacts';

// Операция для получения всех контактов
export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Операция для добавления контакта
export const addContact = createAsyncThunk(
  'contacts/addContact',
  async (contact, thunkAPI) => {
    try {
      const response = await axios.post(API_URL, contact);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Операция для удаления контакта
export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async (contactId, thunkAPI) => {
    try {
      await axios.delete(`${API_URL}/${contactId}`);
      return contactId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
