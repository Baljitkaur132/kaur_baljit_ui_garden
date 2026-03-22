import React from 'react';
import styled from 'styled-components';
import { DropdownProps } from './Dropdown.types';

const StyledSelect = styled.select<{ disabled?: boolean }>`
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #ccc;
  background-color: ${(props) => (props.disabled ? '#e0e0e0' : 'white')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
  width: 100%;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  onChange,
  disabled,
}) => {
  return (
    <StyledSelect
      value={value}
      onChange={(e) => onChange && onChange(e.target.value)}
      disabled={disabled}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </StyledSelect>
  );
};

export default Dropdown;
