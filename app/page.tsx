"use client";

import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  data: Record<string, any> | null;
};

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]); 

  useEffect(() => {
    fetch("https://api.restful-api.dev/objects")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Products</h1>
      {products.map(p => (
        <div key={p.id}>{p.name}</div>
      ))}
    </div>
  );
}
