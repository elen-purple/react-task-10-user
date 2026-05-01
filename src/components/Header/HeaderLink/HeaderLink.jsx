import { useSelector } from "react-redux";
import { selectUser } from "../../../redux/selectors";
import { NavLink } from "react-router-dom";
import { NavLinkStyled } from "./HeaderLinkStyled";

export const HeaderLink = ({ name, link, logged = false, main = false }) => {
  const { isLoggedIn } = useSelector(selectUser);
  return (
    <li hidden={name, logged !== isLoggedIn && !main}>
      <NavLinkStyled to={link}>{name}</NavLinkStyled>
    </li>
  );
};
