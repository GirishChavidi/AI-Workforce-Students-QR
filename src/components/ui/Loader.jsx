import Spinner from "./Spinner";
import styles from "./Loader.module.css";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className={styles.wrapper}>
      <Spinner />
      <p>{text}</p>
    </div>
  );
}

