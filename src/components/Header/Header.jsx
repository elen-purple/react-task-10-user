import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { selectUser } from "../../redux/selectors";
import { logOut } from "../../redux/user/operations";
import { data } from "./HeaderLink/data";
import { HeaderLink } from "./HeaderLink/HeaderLink";
import {
  Button,
  ContainerStyled,
  HeaderStyled,
  List,
  Right,
  Span,
  Text,
} from "./HeaderStyled";

export const Header = () => {
  const {
    isLoggedIn,
    user: { name },
  } = useSelector(selectUser);
  const dispatch = useDispatch();

  return (
    <HeaderStyled>
      <ContainerStyled>
        <List>
          {data.map(({ name, link, logged = false, main = false }) => (
            <HeaderLink
              key={name}
              name={name}
              link={link}
              logged={logged}
              main={main}
            />
          ))}
        </List>
        {isLoggedIn ? (
          <Right>
            <Text>
              Hi, <Span>{name}</Span>!
            </Text>
            <Button onClick={() => dispatch(logOut())} type="button">
              Log out
            </Button>
          </Right>
        ) : (
          <></>
        )}
      </ContainerStyled>
    </HeaderStyled>
  );
};
