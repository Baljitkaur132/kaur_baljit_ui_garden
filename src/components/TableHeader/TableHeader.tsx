import React from 'react';
import styled from 'styled-components';
import { TableHeaderProps } from './TableHeader.types';

const StyledHeader = styled.thead<{ disabled?: boolean }>`
  background-color: ${(props) => (props.disabled ? '#ccc' : '#007bff')};
  color: white;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};
`;

const TableHeader: React.FC<TableHeaderProps> = ({ children, disabled }) => {
  return <StyledHeader disabled={disabled}>{children}</StyledHeader>;
};

export default TableHeader;
