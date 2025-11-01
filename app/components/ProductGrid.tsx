"use client";
import { useState } from "react";
import ProductCard from "./ProductCard";
import styles from "../styles/productgrid.module.css";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
};

export default function ProductGrid({ products }: { products: Product[] }) {
  const [sort, setSort] = useState("recommended");

  const sortedProducts = [...products].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return 0;
  });

  return (
    <div className={styles.wrapper}>
      <div className={styles.sortRow}>
        <div>{products.length} ITEMS</div>
        <div>
          <label htmlFor="sort">Sort: </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      <div className={styles.grid}>
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
