import styled from "styled-components";
import { Div } from "../Container/ContainerStyled";

export const HeaderStyled = styled.header`
  padding: 24px 0;
  background-color: #303030;
  height: 100px;
`;

export const ContainerStyled = styled(Div)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
`;

export const List = styled.ul`
  display: flex;
  gap: 60px;
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 60px;
`;

export const Text = styled.p`
  color: #ffffff;
  font-size: 20px;
  display: flex;
`;

export const Span = styled.span`
  background: linear-gradient(90deg, #ff913d 0%, #7922e3 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  width: max-content;
  margin-left: 5px;
`;

export const Button = styled.button`
  width: 200px;
  font-size: 24px;
  padding: 12px 0;
  color: #fff;
  margin: 0 auto;
  background: linear-gradient(90deg, #ff913d 0%, #7922e3 100%);
`;
