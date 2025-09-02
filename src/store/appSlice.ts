import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

interface AppState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  notifications: Notification[];
}

const initialState: AppState = {
  sidebarOpen: true,
  theme: 'light',
  notifications: [],
};

export const addNotification = createAsyncThunk(
  'app/addNotification',
  async (notification: Omit<Notification, 'id'>, { dispatch }) => {
    const id = Date.now().toString();
    const newNotification = { ...notification, id };
    dispatch(appSlice.actions.addNotificationInternal(newNotification));
    const duration = notification.duration || 5000;
    setTimeout(() => {
      dispatch(appSlice.actions.removeNotification(id));
    }, duration);
    return newNotification;
  }
);

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    addNotificationInternal: (state, action: PayloadAction<Notification>) => {
      state.notifications.push(action.payload);
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter((n) => n.id !== action.payload);
    },
  },
});

export const { setSidebarOpen, toggleTheme, removeNotification } = appSlice.actions;
export default appSlice.reducer;