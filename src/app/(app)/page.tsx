import { FC } from "react";
import styles from "./page.module.css";

const HomePage: FC<PageProps<"/">> = () => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>
        TENNIS STORE — интернет-магазин товаров для большого тенниса: ракетки,
        мячи, экипировка
      </h2>
      <p className={styles.text}>
        Всё для большого тенниса в магазине TENNIS STORE: ракетки Babolat,
        Wilson, Head, мячи, струны и экипировка. Профессиональная натяжка струн,
        консультации экспертов и доставка по всей России
      </p>
    </section>
  );
};

export default HomePage;
