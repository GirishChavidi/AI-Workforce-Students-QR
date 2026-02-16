import styles from "./Button.module.css";

export default function Button({ children, onClick, type = "primary" }) {
  return (
    <button
      onClick={onClick}
      className={`${styles.button} ${styles[type]}`}
    >
      {children}
    </button>
  );
}
