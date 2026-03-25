import React from 'react';
import Button from './components/Button';
import Card from './components/Card';
import Text from './components/Text';
import Label from './components/Label';
import Dropdown from './components/Dropdown';
import RadioButton from './components/RadioButton';
import Table from './components/Table';
import TableRow from './components/TableRow';
import TableCell from './components/TableCell';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>UI Component Library Demo</h1>

      {/* TEXT */}
      <h2>Text</h2>
      <Text text="Hello World" />

      {/* BUTTON */}
      <h2>Button</h2>
      <Button label="Click Me" />

      {/* CARD */}
      <h2>Card</h2>
      <Card title="Card Title">This is a sample card</Card>

      {/* LABEL */}
      <h2>Label</h2>
      <Label text="Sample Label" />

      {/* DROPDOWN */}
      <h2>Dropdown</h2>
      <Dropdown
        options={[
          { label: 'Option 1', value: '1' },
          { label: 'Option 2', value: '2' },
        ]}
      />

      {/* RADIO BUTTON */}
      <h2>Radio Button</h2>
      <RadioButton label="Option A" name="group1" value="A" />

      {/* TABLE */}
      <h2>Table</h2>
      <Table>
        <thead>
          <TableRow>
            <TableCell>Header 1</TableCell>
            <TableCell>Header 2</TableCell>
          </TableRow>
        </thead>

        <tbody>
          <TableRow>
            <TableCell>Row 1</TableCell>
            <TableCell>Data</TableCell>
          </TableRow>
        </tbody>
      </Table>
    </div>
  );
}

export default App;
const a = 10
