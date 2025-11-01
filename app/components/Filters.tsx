"use client";
import { useState } from "react";
import styles from "../styles/filters.module.css";

export default function Filters({ products }: { products: any[] }) {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const [selected, setSelected] = useState<string[]>([]);

  const handleCategoryChange = (category: string) => {
    setSelected((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className={styles.filters}>
      <h3>FILTERS</h3>
      <div className={styles.categorySection}>
        {categories.map((category) => (
          <label key={category} className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={selected.includes(category)}
              onChange={() => handleCategoryChange(category)}
            />
            {category}
          </label>
        ))}
      </div>
    </div>
  );
}
