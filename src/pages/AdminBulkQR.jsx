import QRCodeCanvas from "qrcode.react";
import styles from "./AdminBulkQR.module.css";
import { UI_BASE } from "../config";

const TOKENS = [
  "2fc9a1f5f2b9d064cbff6a22d138612f",
  "62a891f24e502da8510c52f2cef08e8b",
  "d08738d07589920ea186b45dbf6060af"
];

export default function AdminBulkQR() {
  return (
    <div className={styles.container}>
      {TOKENS.map((token) => (
        <div key={token} className={styles.card}>
          <QRCodeCanvas value={`${UI_BASE}/preview/${token}`} size={180} />
          <p>{token.slice(0, 8)}...</p>
        </div>
      ))}
    </div>
  );
}
