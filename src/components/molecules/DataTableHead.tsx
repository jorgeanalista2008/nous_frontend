import { TableCell, TableHead, TableRow } from '@mui/material'

type Column = { label: string; align?: 'left' | 'center' | 'right' }
export function DataTableHead({ columns }: { columns: Column[] }) {
  return <TableHead><TableRow>{columns.map(column => <TableCell key={column.label} align={column.align}>{column.label}</TableCell>)}</TableRow></TableHead>
}
