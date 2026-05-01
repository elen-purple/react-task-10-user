import { ContactsList } from "../../components/ContactsList/ContactsList";
import { Filter } from "../../components/Filter/Filter";
import { FormService } from "../../components/FormService/FormService";

export default function ContactsPage() {
  return (
    <section>
      <FormService type="add" />
      <Filter />
      <ContactsList />
    </section>
  );
}
