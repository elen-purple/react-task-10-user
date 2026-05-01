import { useDispatch, useSelector } from "react-redux";
import { register } from "../../redux/user/operations";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { selectUser } from "../../redux/selectors";
import { FormService } from "../../components/FormService/FormService";

export default function RegisterPage() {
  const dispatch = useDispatch();
  const { registerError } = useSelector(selectUser);

  return (
    <section>
      <FormService type="register" error={registerError} />
    </section>
  );
}
