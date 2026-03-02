import React from "react";
import styled from "styled-components";

export interface LabelProps {
  text: string;
  color?: string;
  disabled?: boolean;
}

const StyledLabel = styled.label<{
  color?: string;
  disabled?: boolean;
}>`
  font-size: 16px;
  color: ${(props) =>
    props.disabled ? "gray" : props.color || "black"};
`;

const Label = ({
  text,
  color,
  disabled = false,
}: LabelProps) => {
  return (
    <StyledLabel color={color} disabled={disabled}>
      {text}
    </StyledLabel>
  );
};

export default Label;