import { useSelector } from "react-redux";
import { selectUser } from "../../redux/selectors";
import { List, Section, Span, Text, Title } from "./UserPageStyled";
import { Container } from "../../components/Container/Container";

export default function UserPage() {
  const {
    user: { name, email },
  } = useSelector(selectUser);

  return (
    <Section>
      <Container>
        <Title>See your private information:</Title>
        <List>
          <li>
            <Text>
              Name:
              <Span>{name}</Span>
            </Text>
          </li>
          <li>
            <Text>
              Email:
              <Span>{email}</Span>
            </Text>
          </li>
        </List>
      </Container>
    </Section>
  );
}
