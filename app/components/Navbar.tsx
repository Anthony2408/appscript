"use client";
import styles from "../styles/navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>ShopEase</div>
      <nav className={styles.navLinks}>
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}
