import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './reducers/couter'
import OauthReducer from './reducers/auth'

export const store = configureStore({
    reducer:{
        counter : counterReducer,
        Oauth : OauthReducer
    }
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;