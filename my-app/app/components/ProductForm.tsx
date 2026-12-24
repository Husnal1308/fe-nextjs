import { Product } from "@/services/data-types/product-type";
import React, { useState, type ChangeEvent, type FormEvent } from "react";
import { Button, TextField } from "@mui/material";

interface ProductFormProps {
  onAdd: (data: Omit<Product, 'id'>) => void;
}

export default function ProductForm({ onAdd }: ProductFormProps) {
  const [form, setForm] = useState({ nama: "", harga: "", stok: "" });
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });};
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.nama.trim()) return;
    onAdd({name: form.nama, price: Number(form.harga), stock: Number(form.stok), });
    setForm({ nama: "", harga: "", stok: "" });
  };
  return (<form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-sm">
      <TextField label="Nama" name="nama"
        value={form.nama} onChange={handleChange} />
      <TextField label="Harga" name="harga" type="number"
        value={form.harga} onChange={handleChange} />
      <TextField label="Stok" name="stok" type="number"
        value={form.stok} onChange={handleChange} />
      <Button type="submit" variant="contained">Tambah</Button></form>
  );
}
