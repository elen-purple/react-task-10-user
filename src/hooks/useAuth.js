import { useSelector } from "react-redux";
import { selectUser } from "../redux/selectors";

export const useAuth = () => {
  const { user, isLoggedIn, isRefreshing } = useSelector(selectUser);

  return {
    isLoggedIn,
    isRefreshing,
    user,
  };
};
