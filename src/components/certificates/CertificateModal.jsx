import { useState } from "react";
import styles from "./CertificateModal.module.css";

export default function CertificateModal({ certificates, onClose }) {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < certificates.length - 1) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const downloadFile = async () => {
    const response = await fetch(certificates[index]);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "certificate.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <img
          src={certificates[index]}
          alt="certificate"
          className={styles.image}
        />

        <div className={styles.controls}>
          <button onClick={prev} disabled={index === 0}>
            ←
          </button>

          <button onClick={downloadFile}>Download</button>

          <button
            onClick={next}
            disabled={index === certificates.length - 1}
          >
            →
          </button>
        </div>

        <button onClick={onClose} className={styles.close}>
          Close
        </button>
      </div>
    </div>
  );
}
