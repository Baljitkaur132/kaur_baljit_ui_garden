import React from 'react';
import styled from 'styled-components';
import { TableCellProps } from './TableCell.types';

const StyledCell = styled.td<{ disabled?: boolean }>`
  padding: 10px;
  border: 1px solid #ddd;
  background-color: ${(props) => (props.disabled ? '#f5f5f5' : 'white')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};

  @media (max-width: 768px) {
    display: block;
  }
`;

const TableCell: React.FC<TableCellProps> = ({ children, disabled }) => {
  return <StyledCell disabled={disabled}>{children}</StyledCell>;
};

export default TableCell;
