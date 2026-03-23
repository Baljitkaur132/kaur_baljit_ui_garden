import { ReactNode } from 'react';

export interface TableRowProps {
  children?: ReactNode; // ✅ FIXED
  disabled?: boolean;
}
