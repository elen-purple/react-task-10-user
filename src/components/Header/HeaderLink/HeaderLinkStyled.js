import { NavLink } from "react-router-dom";
import styled from "styled-components";

export const NavLinkStyled = styled(NavLink)`
  color: #ffffff;
  font-size: 20px;

  &.active {
    background: linear-gradient(90deg, #ff913d 0%, #7922e3 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    width: max-content;
  }
`;
