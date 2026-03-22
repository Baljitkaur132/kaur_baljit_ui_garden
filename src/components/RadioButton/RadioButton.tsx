import React from 'react';
import styled from 'styled-components';

interface RadioButtonProps {
  label: string;
  name: string;
  value: string;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Wrapper = styled.label<{ disabled?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #000;

  ${({ disabled }) =>
    disabled &&
    `
      color: #999;
      cursor: not-allowed;
    `}
`;

const StyledRadio = styled.input`
  cursor: pointer;
`;

const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  name,
  value,
  checked,
  disabled = false,
  onChange,
}) => {
  return (
    <Wrapper disabled={disabled}>
      <StyledRadio
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      {label}
    </Wrapper>
  );
};

export default RadioButton;
