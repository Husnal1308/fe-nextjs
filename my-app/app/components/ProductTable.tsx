import { Product } from "@/services/data-types/product-type";
import { Button, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import React from "react";

interface ProductTableProps {
  items: Product[];
  onDelete: (id: number) => void;
}

export default function ProductTable({ items, onDelete }: ProductTableProps) {
  return (<Table size="small">
      <TableHead><TableRow><TableCell>Name</TableCell>
          <TableCell align="right">Price</TableCell>
          <TableCell align="right">Stock</TableCell><TableCell /></TableRow></TableHead>
      <TableBody>{items.map((p) => (<TableRow key={p.id}>
            <TableCell>{p.name}</TableCell>
            <TableCell align="right">{p.price.toLocaleString("id-ID")}</TableCell>
            <TableCell align="right">{p.stock}</TableCell>
            <TableCell align="right"><Button color="error" size="small" 
              onClick={() => onDelete(p.id)}>Hapus</Button></TableCell>
          </TableRow>))}</TableBody></Table>);
}
