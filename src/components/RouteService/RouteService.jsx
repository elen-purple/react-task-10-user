import { Route } from "react-router-dom";
import { RestrictedRoute } from "../RestrictedRoute";
import { PrivateRoute } from "../PrivateRoute";

export const RouteService = ({ element, redirectTo, component }) => {
  return (
    <>
      {element === "restricted" ? (
        <RestrictedRoute redirectTo={redirectTo} component={component} />
      ) : (
        <PrivateRoute redirectTo={redirectTo} component={component} />
      )}
    </>
  );
};
