import { Container } from "../../components/Container/Container";
import {
  Section,
  Title,
  Img,
  ImgWrap,
  Text,
  Wrap,
  ContainerStyled,
} from "./HomePageStyled";
import img from "../../imgs/phone.png";

export default function HomePage() {
  return (
    <Section>
      <ContainerStyled>
        <div>
          <Title>Phonebook</Title>
          <Text>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque
            officia corrupti facere natus eos sed deleniti aperiam expedita
            incidunt minima impedit, ratione repellendus? Sequi voluptatum eos
            eum nam, debitis possimus inventore recusandae consectetur iure
            deleniti temporibus eligendi dignissimos dolores atque ex
            perspiciatis mollitia hic nihil quos eaque. Eaque, magni eos?
          </Text>
        </div>
        <Wrap>
          <ImgWrap src={img} alt="img" />
          <Img src={img} alt="img" />
        </Wrap>
      </ContainerStyled>
    </Section>
  );
}
