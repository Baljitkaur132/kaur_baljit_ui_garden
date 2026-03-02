import React from "react";
import styled from "styled-components";
import { CardProps } from "./Card.types";

const StyledCard = styled.div<{ disabled?: boolean }>`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  background-color: ${(props) => (props.disabled ? "#f0f0f0" : "white")};
  box-shadow: ${(props) =>
    props.disabled
      ? "none"
      : "0 2px 8px rgba(0, 0, 0, 0.1)"};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "default")};
  max-width: 400px;
  width: 100%;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const Title = styled.h3`
  margin: 0 0 12px;
`;

const Card: React.FC<CardProps> = ({
  title,
  children,
  disabled,
}) => {
  return (
    <StyledCard disabled={disabled}>
      <Title>{title}</Title>
      {children}
    </StyledCard>
  );
};

export default Card;