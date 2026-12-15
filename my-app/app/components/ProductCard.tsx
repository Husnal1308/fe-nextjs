'use client';

import React from "react";
import { Card, CardContent, Typography, Chip, Button } from "@mui/material";
import Link from "next/link";

export default function ProductCard({
  id,
  name,
  price,
  stock,
  description,
  categories,
}: {
  id?: string;
  name: string;
  price: number;
  stock: number;
  description?: string; //(?) menunjukkan opsional
  categories?: string;
}) {
  return (
    <Card variant="outlined">
      <CardContent className="flex flex-col gap-2">
        <Typography variant="h6">{name}</Typography>

        <Typography>Rp {price.toLocaleString("id-ID")}</Typography>

        <Chip
          size="small"
          className="w-fit"
          label={stock > 0 ? `Stok: ${stock}` : "Habis"}
          color={stock > 0 ? "success" : "error"}
        />

        <Button
          component={Link}
          href={`/produk/${id}`}
          variant="contained"
          size="small"
        >
          Detail
        </Button>
      </CardContent>
    </Card>
  );
}

//     <div className="border rounded p-4">
//       {/* Latihan 3: label kategori, tampilhanya jika kategori dikirim */}
//       {categories && (
//         <span className="text-xs bg-gray-200 text-gray-800 rounded px-2 py-1">
//           {categories}
//         </span>
//       )}

//       <h3 className="font-bold">{name}</h3>

//       <p>Rp {price.toLocaleString('id-ID')}</p>

//       {/*Latihan 2: jika stok 0 tampil "Habis", jika tidak tampil jumlah stok */ }
//       {stock === 0 ? (
//         <p className="text-red-600 font-bold">Habis</p>
//       ) : (
//       <p>Stock: {stock}</p>
//       )}

//       {description && <p>{description}</p>}
//     </div>
//   );
// }
