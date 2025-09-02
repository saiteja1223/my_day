import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

// Import the reducers from their new slice locations
import appReducer from './appSlice';
import authReducer from './AuthSlice'
import onboardingReducer from './OnboardingSlice';

const rootReducer = combineReducers({
  app: appReducer,
  auth: authReducer,
  onboarding: onboardingReducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'], // We only want to persist the auth slice
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;