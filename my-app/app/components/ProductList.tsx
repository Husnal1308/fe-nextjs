import { FormControlLabel, Switch } from "@mui/material";
import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "../data/product";


export default function ProductList( ) {
  const [hanya, setHanya] = useState(false); // untuk menyimpan file sementara 

  const tampil = hanya ? products.filter((p) => p.stock > 0) : products;

  return (
    <>
      <FormControlLabel
        label="Hanya yang tersedia"
        control={
          <Switch
            checked={hanya}
            onChange={(e) => setHanya(e.target.checked)}
          />
        }
      />

      {tampil.length === 0 && <p>Tidak ada produk.</p>}

      <div className="grid gap-4 md:grid-cols-3">
        {tampil.map((p: any) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </>
  );
}
