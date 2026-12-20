import { sitePath } from "@/lib/site-path";
import styles from "@/features/landing/landing.module.css";

export function Brand() {
  return (
    <a className={styles.brand} href="#top" draggable={false}>
      <img
        className={styles.monogram}
        src={sitePath("/images/brand-monogram.svg")}
        alt=""
        draggable={false}
        width={23}
        height={23}
      />
      <span>LUMPY</span>
    </a>
  );
}
