import { ContactsList } from "./components/ContactsList/ContactsList";
import { Filter } from "./components/Filter/Filter";
import { GlobalStyle } from "./components/GlobalStyle/GlobalStyle";
import { Title } from "./components/ContactsList/ContactsListStyled";
import { useDispatch, useSelector } from "react-redux";
import { selectContacts } from "./redux/selectors";
import { Suspense, useEffect } from "react";
import { fetchContacts } from "./redux/contacts/operations";
import { Routes, Route } from "react-router-dom";
import { SharedLayout } from "./components/SharedLayout/SharedLayout";
import { RestrictedRoute } from "./components/RestrictedRoute";
import { PrivateRoute } from "./components/PrivateRoute";
import { useAuth } from "./hooks/useAuth";
import { refresh } from "./redux/user/operations";
import { RouteService } from "./components/RouteService/RouteService";
import {
  ContactsPage,
  HomePage,
  LoginPage,
  RegisterPage,
  UserPage,
} from "./services/lazies";
import { Main } from "./AppStyled";

const App = () => {
  const dispatch = useDispatch();
  const { isRefreshing } = useAuth();

  useEffect(() => {
    dispatch(refresh());
  }, [dispatch]);
  return isRefreshing ? (
    <b>Refreshing user...</b>
  ) : (
    <Main>
      <GlobalStyle />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<SharedLayout />}>
            <Route index element={<HomePage />} />
            <Route
              path="/register"
              element={
                <RouteService
                  element="restricted"
                  redirectTo="/contacts"
                  component={<RegisterPage />}
                />
              }
            />
            <Route
              path="/login"
              element={
                <RouteService
                  element="restricted"
                  redirectTo="/contacts"
                  component={<LoginPage />}
                />
              }
            />
            <Route
              path="/contacts"
              element={
                <RouteService
                  element="private"
                  redirectTo="/login"
                  component={<ContactsPage />}
                />
              }
            />
            <Route
              path="/user"
              element={
                <RouteService
                  element="private"
                  redirectTo="/login"
                  component={<UserPage />}
                />
              }
            />
          </Route>
        </Routes>
      </Suspense>
    </Main>
  );
};

export default App;
