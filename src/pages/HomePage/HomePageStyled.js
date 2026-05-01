import styled from "styled-components";
import { Div } from "../../components/Container/ContainerStyled";

export const Section = styled.section`
  padding: 120px 0;
`;

export const ContainerStyled = styled(Div)`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Title = styled.h1`
  font-family: "Kumar One", serif;
  font-weight: 400;
  font-size: 80px;
  background: linear-gradient(90deg, #ff913d 0%, #7922e3 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  width: max-content;
  margin-bottom: 8px;
`;

export const Text = styled.p`
  color: #ffffff;
  font-size: 20px;
  display: flex;
  width: 500px;
  padding-bottom: 100px;
`;

export const Wrap = styled.div`
  position: relative;
  width: 650px;
`;

export const Img = styled.img`
  width: 650px;
  position: absolute;
  top: 0;
  left: 0;
`;

export const ImgWrap = styled.img`
  width: 650px;
  filter: blur(20px);
`;
