import { useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { CV_PRINT_ID } from "./CvPrintArea.jsx";

export default function CvDownloadButton({ className, children }) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    setLoading(true);
    try {
      const el = document.getElementById(CV_PRINT_ID);
      const canvas = await html2canvas(el, {
        scale:           2,
        useCORS:         true,
        allowTaint:      true,
        backgroundColor: "#FAFAF8",
        logging:         false,
      });

      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const w   = pdf.internal.pageSize.getWidth();
      const h   = pdf.internal.pageSize.getHeight();
      pdf.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, w, h);
      pdf.save("Nathan_Vilquin_CV.pdf");
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button className={className} onClick={handleDownload} disabled={loading}>
      {children ?? (loading ? "…" : "CV")}
    </button>
  );
}
