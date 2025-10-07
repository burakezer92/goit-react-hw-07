import { configureStore } from "@reduxjs/toolkit";
import filterReducer from "./filtersSlice";
import contactReducer from "./contactsSlice";

export const store = configureStore({
  reducer: {
    contact: contactReducer,
    filter: filterReducer,
  },
});
