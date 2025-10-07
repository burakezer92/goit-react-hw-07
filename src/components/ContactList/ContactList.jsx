import Contact from "../Contact/Contact";
import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../../../redux/contactsOps";
import { useState, useEffect } from "react";

function ContactList() {
  const dispatch = useDispatch();
  const personList = useSelector((state) => state.contact.contacts.items);
  const isLoading = useSelector((state) => state.contact.contacts.loading);
  const isError = useSelector((state) => state.contact.contacts.error);

  const name = useSelector((state) => state.filter.filters.name);
  const [personListFilter, setpersonListFilter] = useState(personList);

  useEffect(() => {
    setpersonListFilter(personList);
  }, [personList]);

  useEffect(() => {
    setpersonListFilter(
      personList.filter((person) => person.name.toLowerCase().includes(name))
    );
  }, [name]);

  const listItems = personListFilter.map((person) => (
    <Contact
      key={person.id}
      id={person.id}
      name={person.name}
      number={person.number}
      onDeleteItem={() => dispatch(deleteContact(person.id))}
    />
  ));
  return (
    <div>
      {isLoading && <p>yükleniyor</p>}
      {isError && <p>hata</p>}
      <ul>{listItems}</ul>
    </div>
  );
}

export default ContactList;
