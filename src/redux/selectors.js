import { createSelector } from "reselect";

export const selectUser = (state) => state.user;

export const selectContacts = (state) => state.contacts;

export const selectFilter = (state) => state.filter;

export const selectFilteredContacts = createSelector(
  [selectContacts, selectFilter],
  (contacts, filter) => {
    return contacts.items.filter(({ name }) =>
      name.toLowerCase().includes(filter.toLowerCase()),
    );
  },
);
