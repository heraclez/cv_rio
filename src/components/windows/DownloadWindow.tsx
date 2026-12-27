import React, { useState } from "react";
import { DownloadFloppyIcon } from "@/components/PixelIcons";
import { cvData } from "@/data/cvData";

interface DownloadWindowProps {
  onClose: () => void;
}

export const DownloadWindow: React.FC<DownloadWindowProps> = ({ onClose }) => {
  const [downloadStarted, setDownloadStarted] = useState(false);

  const startDownload = () => {
    const link = document.createElement("a");
    link.href = cvData.personal.pdfDownloadUrl;
    link.download = "CV_Reunard_Rio_EK.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloadStarted(true);
  };

  const openDirectly = () => {
    window.open(cvData.personal.pdfDownloadUrl, "_blank");
  };

  return (
    <div className="p-3 text-black font-sans selectable-text text-[13px] max-w-[460px]">
      <div className="flex gap-3 items-start mb-3">
        <div className="win98-bevel-out p-1 bg-[#c0c0c0] flex-shrink-0">
          <DownloadFloppyIcon size={36} />
        </div>
        <div>
          <h3 className="font-bold text-[13px] text-[#000080] mb-1">
            File Download: CV Asli Reunard Rio E.K
          </h3>
          <p className="text-[12px] text-[#333333] leading-snug">
            Anda akan mengunduh berkas Curriculum Vitae resmi dalam format PDF.
          </p>
        </div>
      </div>

      <div className="win98-bevel-in bg-white p-3 mb-3 text-[11px] space-y-1">
        <div className="flex justify-between">
          <span className="text-[#606060]">Nama Berkas:</span>
          <span className="font-bold text-black">CV_Reunard_Rio_EK.pdf</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#606060]">Tipe Berkas:</span>
          <span>Adobe Acrobat Document (.pdf)</span>
        </div>
      </div>

      {downloadStarted && (
        <p
          role="status"
          className="mb-3 p-2 win98-bevel-in-gray text-[11px] text-[#333333] leading-snug"
        >
          Permintaan unduhan sudah dikirim ke browser Anda. Periksa folder
          Unduhan; jika berkas tidak muncul, gunakan tombol Buka di Tab Baru
          lalu simpan dari penampil PDF.
        </p>
      )}

      {/* Buttons */}
      <div className="flex justify-end gap-2 pt-1 border-t border-[#dfdfdf]">
        <button
          onClick={openDirectly}
          className="win98-btn text-[12px]"
          type="button"
        >
          <span>👁️</span> Buka di Tab Baru
        </button>
        <button
          onClick={startDownload}
          className="win98-btn font-bold text-[#000080] text-[12px]"
          type="button"
        >
          <span>💾</span> Simpan Berkas
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="win98-btn text-[12px]"
          type="button"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};
