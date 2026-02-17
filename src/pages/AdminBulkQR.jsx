import { QRCodeCanvas } from "qrcode.react";
import { toPng } from "html-to-image";
import { saveAs } from "file-saver";
import styles from "./AdminBulkQR.module.css";
import { UI_BASE } from "../config";

const TOKENS = [
  "2fc9a1f5f2b9d064cbff6a22d138612f",
  "62a891f24e502da8510c52f2cef08e8b",
  "d08738d07589920ea186b45dbf6060af",
  "b1cc4dc102a0dd37247e5a692641acae",
  "ff348a1f2e4de80127038b9c22eaecee",
  "1700a86bfd0d2a9eb97baefebfd09a15",
  "427977c7be391c53658ba7ab1e9e1271",
  "86653d92d05546c94c203bde3bbbcc55",
  "9675102c590f6cbfcf6986b4dba9615d"
];

export default function AdminBulkQR() {

  const downloadQR = async (token) => {
    const node = document.getElementById(`qr-${token}`);
    if (!node) return;

    try {
      const dataUrl = await toPng(node);
      saveAs(dataUrl, `QR-${token}.png`);
    } catch (err) {
      console.error("Download failed", err);
    }
  };

  return (
    <div className={styles.container}>
      {TOKENS.map((token) => (
        <div key={token} className={styles.card}>

          <div id={`qr-${token}`} className={styles.qrWrapper}>
            <QRCodeCanvas
              value={`${UI_BASE}/preview/${token}`}
              size={180}
              includeMargin
            />
          </div>

          <p className={styles.tokenText}>
            {token.slice(0, 8)}...
          </p>

          <button
            className={styles.downloadBtn}
            onClick={() => downloadQR(token)}
          >
            Download QR
          </button>

        </div>
      ))}
    </div>
  );
}
