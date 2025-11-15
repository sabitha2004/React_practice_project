import React, { createContext, useReducer } from "react";
import data from "../data/users.json";
import { userReducer, initialUI } from "./userReducer";

export const UserContext = createContext();

const initialState = {
  list: data,
  editing: null,
  ui: initialUI
};

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialState);
  const { search, ratingMin, priceBand, assuredOnly, sortBy } = state.ui;

  let filtered = [...state.list];

  if (search?.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p =>
      [
        p.title,
        p.brand,
        p.color,
        p.channel,
        String(p.discountedPrice),
        String(p.rating)
      ]
        .filter(Boolean)
        .some(v => String(v).toLowerCase().includes(q))
    );
  }

  if (ratingMin) {
    const r = parseFloat(ratingMin);
    filtered = filtered.filter(p => Number(p.rating) >= r);
  }

  if (priceBand) {
    const [min, max] = priceBand.split("-").map(Number);
    filtered = filtered.filter(
      p =>
        p.discountedPrice >= (isNaN(min) ? 0 : min) &&
        p.discountedPrice <= (isNaN(max) ? Number.MAX_SAFE_INTEGER : max)
    );
  }

  if (assuredOnly) {
    filtered = filtered.filter(p => p.assured);
  }

  if (sortBy === "NAME") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "PRICE") {
    filtered.sort((a, b) => a.discountedPrice - b.discountedPrice);
  } else if (sortBy === "RATING") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <UserContext.Provider value={{ state, dispatch, filtered }}>
      {children}
    </UserContext.Provider>
  );
}