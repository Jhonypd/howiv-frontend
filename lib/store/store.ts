import { configureStore } from "@reduxjs/toolkit"

import { unidadesApi } from "@/lib/api/unidades-api"

export const store = configureStore({
  reducer: {
    [unidadesApi.reducerPath]: unidadesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(unidadesApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
