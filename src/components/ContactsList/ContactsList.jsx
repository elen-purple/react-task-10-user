import { ContactsItem } from "../ContactsItem/ContactsItem";
import { List, Section } from "./ContactsListStyled";
import { useDispatch, useSelector } from "react-redux";
import { selectContacts, selectFilteredContacts } from "../../redux/selectors";
import { deleteContact, fetchContacts } from "../../redux/contacts/operations";
import { useEffect } from "react";

export const ContactsList = () => {
  const filteredContacts = useSelector(selectFilteredContacts);
  const { isLoading, error } = useSelector(selectContacts);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <Section>
      <List
        onClick={(e) => {
          if (e.target.dataset.action === "delete") {
            dispatch(deleteContact(e.target.closest("li").id));
          }
        }}
      >
        {filteredContacts.map(({ id, name, number }) => (
          <ContactsItem key={id} id={id} name={name} number={number} />
        ))}
      </List>
    </Section>
  );
};
