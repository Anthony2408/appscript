
import Filters from "@/app/components/Filters";
import ProductGrid from "@/app/components/ProductGrid";

async function getProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || ""}/api/products`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function HomePage() {
  const products = await getProducts();

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>Curated items for your lifestyle. Filter and browse across categories.</p>
      </div>

      <div className={styles.contentWrapper}>
        <aside className={styles.sidebar}>
          <Filters products={products} />
        </aside>
        <div className={styles.productsSection}>
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
