import {configureStore} from '@reduxjs/toolkit';
import accessTokenReducer from './slice/accessTokenSlice';
import authError from './slice/authErrorPopUpSlice'

export const store = configureStore({
  reducer: {
    authorisation: accessTokenReducer,
    authError:authError
  },
});
