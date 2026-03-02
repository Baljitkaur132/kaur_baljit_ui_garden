import React from "react";
import styled from "styled-components";

export interface ButtonProps {
  label: string;
  backgroundColor?: string;
  disabled?: boolean;
}

const StyledButton = styled.button<{
  backgroundColor?: string;
  disabled?: boolean;
}>`
  padding: 10px 20px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  color: white;
  background-color: ${(props) =>
    props.disabled ? "gray" : props.backgroundColor || "blue"};
`;

const Button = ({
  label,
  backgroundColor,
  disabled = false,
}: ButtonProps) => {
  return (
    <StyledButton backgroundColor={backgroundColor} disabled={disabled}>
      {label}
    </StyledButton>
  );
};

export default Button;