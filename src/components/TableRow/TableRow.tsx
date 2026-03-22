import React from 'react';
import styled from 'styled-components';
import { TableRowProps } from './TableRow.types';

const StyledRow = styled.tr<{ disabled?: boolean }>`
  background-color: ${(props) => (props.disabled ? '#e0e0e0' : 'transparent')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};

  @media (max-width: 768px) {
    display: block;
  }
`;

const TableRow: React.FC<TableRowProps> = ({ children, disabled }) => {
  return <StyledRow disabled={disabled}>{children}</StyledRow>;
};

export default TableRow;
