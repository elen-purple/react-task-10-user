import { useDispatch, useSelector } from "react-redux";
import { logIn, register } from "../../redux/user/operations";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { selectUser } from "../../redux/selectors";
import {
  Div,
  Img,
  Title,
  Forma,
  Label,
  Input,
  Button,
  ImgWrap,
  Wrap,
  Section,
} from "./FormServiceStyled";
import { selectContacts } from "../../redux/selectors";
import { addContact } from "../../redux/contacts/operations";

export const FormService = ({ type, error = "" }) => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectContacts);

  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        password: "",
        title: "",
        tel: "",
      }}
      validate={(values) => {
        const errors = {};
        if (type === "register") {
          if (!values.email) {
            errors.email = "Required";
          } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
          ) {
            errors.email = "Invalid email address";
          }
          if (!values.name) {
            errors.name = "Required";
          } else if (values.name.split("").length < 4) {
            errors.name = "Name should have at least 4 symbols";
          }
          if (!values.password) {
            errors.password = "Required";
          } else if (values.password.split("").length < 8) {
            errors.password = "Password should have at least 8 symbols";
          }
          return errors;
        } else if (type === "add") {
          if (!values.title) {
            errors.title = "Required";
          } else if (values.name.split("").length < 4) {
            errors.email = "Name should have at least 4 symbols";
          }
          if (!values.tel) {
            errors.tel = "Required";
          } else if (values.tel.split("").length < 5) {
            errors.tel = "Number should have at least 5 symbols";
          }
        }
      }}
      onSubmit={(values, { setSubmitting }) => {
        if (type === "register") {
          setTimeout(() => {
            dispatch(
              register({
                name: values.name,
                email: values.email,
                password: values.password,
              }),
            );
            values.name = "";
            values.email = "";
            values.password = "";
            setSubmitting(false);
          }, 400);
        } else if (type === "login") {
          setTimeout(() => {
            dispatch(
              logIn({
                email: values.email,
                password: values.password,
              }),
            );
            values.email = "";
            values.password = "";
            setSubmitting(false);
          }, 400);
        } else if (type === "add") {
          if (tasks.items.find((item) => item.name === values.title)) {
            alert(`${values.title} is alredy in contacts`);
            setSubmitting(false);
            return;
          }
          dispatch(
            addContact({
              name: values.title,
              number: values.tel,
            }),
          );
          values.title = "";
          values.tel = "";
          setSubmitting(false);
        }
      }}
    >
      {({ isSubmitting }) => (
        <Section>
          <Title>
            {type === "register"
              ? "Sign up"
              : type === "login"
                ? "Log in"
                : type === "add"
                  ? "Add contact"
                  : ""}
          </Title>
          <Forma>
            {type === "register" ? (
              <>
                <Label>
                  <Input type="text" placeholder="Enter name" name="name" />
                </Label>
                <ErrorMessage name="name" component="p" />
              </>
            ) : (
              <></>
            )}
            {type === "register" || type === "login" ? (
              <>
                <Label>
                  <Input type="email" placeholder="Enter email" name="email" />
                </Label>
                <ErrorMessage name="email" component="p" />
                <Label>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    name="password"
                  />
                </Label>
                <ErrorMessage name="password" component="p" />
              </>
            ) : (
              <></>
            )}
            {type === "add" ? (
              <>
                <Label>
                  Name
                  <Input
                    type="text"
                    name="title"
                    pattern="^[a-zA-Zа-яА-Я]+((['\- ][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
                    title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                    required
                    placeholder="Anna"
                  />
                  <ErrorMessage name="title" component="p" />
                </Label>
                <Label>
                  Number
                  <Input
                    type="tel"
                    name="tel"
                    pattern="^\+?\d{1,4}([.\s\-]?\(?\d{1,3}\)?)*([.\s\-]?\d{1,4}){1,3}$"
                    title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                    required
                    placeholder="0555417683"
                  />
                  <ErrorMessage name="tel" component="p" />
                </Label>
              </>
            ) : (
              <></>
            )}

            <p>{error}</p>
            <Button type="submit" disabled={isSubmitting}>
              {type === "register"
                ? "Sign up"
                : type === "login"
                  ? "Log in"
                  : type === "add"
                    ? "Add"
                    : ""}
            </Button>
          </Forma>
        </Section>
      )}
    </Formik>
  );
};

// export const Form = () => {
//   return (
//     <Div>
//       <Forma
//         onSubmit={(e) => {
//           e.preventDefault();
//   if (
//     tasks.items.find(
//       (item) => item.name === e.currentTarget.elements.name.value,
//     )
//   ) {
//     alert(
//       `${e.currentTarget.elements.name.value} is alredy in contacts`,
//     );
//     return;
//   }
//   dispatch(
//     addContact({
//       name: e.currentTarget.elements.name.value,
//       number: e.currentTarget.elements.number.value,
//     }),
//   );
//   e.currentTarget.reset();
//         }}
//       >
//         <Title>Phonebook</Title>
// <Label>
//   Name
//   <Input
//     type="text"
//     name="name"
//     pattern="^[a-zA-Zа-яА-Я]+((['\- ][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
//     title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
//     required
//     placeholder="Anna"
//   />
// </Label>
// <Label>
//   Number
//   <Input
//     type="tel"
//     name="number"
//     pattern="^\+?\d{1,4}([.\s\-]?\(?\d{1,3}\)?)*([.\s\-]?\d{1,4}){1,3}$"
//     title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
//     required
//     placeholder="0555417683"
//   />
// </Label>
//         <Button type="submit">Add contact</Button>
//       </Forma>
//       <Wrap>
//         <ImgWrap src={img} alt="img" />
//         <Img src={img} alt="img" />
//       </Wrap>
//     </Div>
//   );
// };
