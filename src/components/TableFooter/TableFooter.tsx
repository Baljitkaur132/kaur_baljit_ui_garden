import React from 'react';
import styled from 'styled-components';
import { TableFooterProps } from './TableFooter.types';

const StyledFooter = styled.tfoot<{ disabled?: boolean }>`
  background-color: ${(props) => (props.disabled ? '#ddd' : '#222')};
  color: white;
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};
`;

const TableFooter: React.FC<TableFooterProps> = ({ children, disabled }) => {
  return <StyledFooter disabled={disabled}>{children}</StyledFooter>;
};

export default TableFooter;
