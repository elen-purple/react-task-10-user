import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const userApi = axios.create({
  baseURL: "https://connections-api.goit.global/",
});

const setAuthHeader = (token) => {
  userApi.defaults.headers.common.Authorization = `Bearer ${token}`;
};

const clearAuthHeader = () => {
  userApi.defaults.headers.common.Authorization = "";
};

export const register = createAsyncThunk(
  "user/register",
  async (credentials, thunkAPI) => {
    try {
      const res = await userApi.post("/users/signup", credentials);
      setAuthHeader(res.data.token);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue("The same email is already exist");
    }
  },
);

export const logIn = createAsyncThunk(
  "user/logIn",
  async (credentials, thunkAPI) => {
    try {
      const res = await userApi.post("/users/login", credentials);
      setAuthHeader(res.data.token);
      return res.data;
    } catch ({ message }) {
      return thunkAPI.rejectWithValue(
        "You've entered an incorrect password, name or email",
      );
    }
  },
);

export const logOut = createAsyncThunk("user/logOut", async (_, thunkAPI) => {
  try {
    await userApi.post("/users/logout");
    clearAuthHeader();
  } catch ({ message }) {
    return thunkAPI.rejectWithValue(message);
  }
});

export const refresh = createAsyncThunk("user/refresh", async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  const persistedToken = state.user.token;

  if (!persistedToken) {
    return thunkAPI.rejectWithValue("Unable to fetch user");
  }
  try {
    setAuthHeader(persistedToken);
    const res = await userApi.get("/users/current");
    return res.data;
  } catch ({ message }) {
    return thunkAPI.rejectWithValue(message);
  }
});
