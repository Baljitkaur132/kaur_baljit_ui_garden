import React from "react";
import styled from "styled-components";
import { TextProps } from "./Text.types";

const StyledText = styled.p<{ disabled?: boolean; color?: string }>`
  color: ${(props) => (props.disabled ? "gray" : props.color || "black")};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "default")};
  font-size: 16px;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Text: React.FC<TextProps> = ({ content, disabled, color }) => {
  return <StyledText disabled={disabled} color={color}>{content}</StyledText>;
};

export default Text;