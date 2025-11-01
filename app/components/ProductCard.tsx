import styles from "../styles/productcard.module.css";

export default function ProductCard({ product }: any) {
  return (
    <div className={styles.card}>
      <img
        src={product.image}
        alt={`${product.title} image`}
        className={styles.image}
      />
      <h2>{product.title}</h2>
      <p className={styles.price}>₹{product.price}</p>
      <button className={styles.button}>Add to Cart</button>
    </div>
  );
}
