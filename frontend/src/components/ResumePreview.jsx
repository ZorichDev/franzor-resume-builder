import { forwardRef, useState } from "react";
import { Download } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { getTemplate } from "../templates";
import api from "../services/api";

const ResumePreview = forwardRef(function ResumePreview({ resume, resumeId, showExport = true }, ref) {
  const [exporting, setExporting] = useState(false);
  const Template = getTemplate(resume.template).component;

  const exportPdf = async () => {
    const node = document.getElementById("resume-preview-node");
    if (!node) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(node, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${(resume.personalInfo?.fullName || resume.title || "resume").replace(/\s+/g, "_")}.pdf`);
      if (resumeId) api.post(`/resumes/${resumeId}/download`).catch(() => {});
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {showExport && (
        <button onClick={exportPdf} disabled={exporting} className="btn-primary self-end">
          <Download size={16} /> {exporting ? "Exporting..." : "Export PDF"}
        </button>
      )}
      <div className="overflow-auto rounded-xl border border-slate-200 bg-slate-100 p-2 dark:border-slate-800 sm:p-4">
        <div id="resume-preview-node" ref={ref} className="mx-auto shadow-lg">
          <Template resume={resume} />
        </div>
      </div>
    </div>
  );
});

export default ResumePreview;
