import styled from "styled-components";

export const Section = styled.section`
  padding: 120px 0;
`;

export const Title = styled.h1`
  font-family: "Kumar One", serif;
  font-weight: 400;
  font-size: 60px;
  background: linear-gradient(90deg, #ff913d 0%, #7922e3 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  width: max-content;
  margin-bottom: 60px;
`;

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-left: 80px;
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
