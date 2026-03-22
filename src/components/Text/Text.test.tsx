import React from 'react';
import styled from 'styled-components';

interface TextProps {
  text: string;
  disabled?: boolean;
}

const StyledText = styled.p<{ disabled?: boolean }>`
  color: ${({ disabled }) => (disabled ? '#999' : '#000')};
`;

const Text: React.FC<TextProps> = ({ text, disabled }) => {
  return <StyledText disabled={disabled}>{text}</StyledText>;
};

export default Text;
