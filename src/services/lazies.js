import { lazy } from "react";

export const HomePage = lazy(() => import("../pages/HomePage/HomePage"));
export const RegisterPage = lazy(
  () => import("../pages/RegisterPage/RegisterPage"),
);
export const LoginPage = lazy(() => import("../pages/LoginPage/LoginPage"));
export const ContactsPage = lazy(
  () => import("../pages/ContactsPage/ContactsPage"),
);
export const UserPage = lazy(() => import("../pages/UserPage/UserPage"));
