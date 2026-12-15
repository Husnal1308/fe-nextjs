'use client';

import { Button } from "@mui/material";
import React, { useState } from "react";

export default function QtyCounter() {
  const [qty, setQty] = useState<number>(1); // useState adalah Hook tidak boleh ada di server components

  return (
    <div className="flex items-center gap-2">
      <Button variant="outlined" onClick={() => setQty(qty - 1)}>-</Button>
      <span>{qty}</span>
      <Button variant="outlined" onClick={() => setQty(qty + 1)}>+</Button>
    </div>
  );
}
