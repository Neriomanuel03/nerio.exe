import { useRef } from "react";
import { Download, FileText, X } from "lucide-react";

export function CvViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <button
        type="button"
        className="button-secondary cv-open"
        onClick={() => dialog.current?.showModal()}
      >
        Ver currículo <FileText size={17} />
      </button>
      <dialog
        ref={dialog}
        className="cv-dialog"
        aria-label="Currículo de Nério Manuel"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="cv-bar">
          <span>Currículo</span>
          <a
            className="button-primary"
            href="/cv-nerio-manuel.pdf"
            download="cv-nerio-manuel.pdf"
          >
            Descarregar <Download size={16} />
          </a>
          <button
            type="button"
            className="cv-close"
            onClick={close}
            aria-label="Fechar"
          >
            <X size={18} />
          </button>
        </div>
        <div className="cv-page">
          <img
            src="/images/curriculo-nerio-manuel.webp"
            alt="Currículo de Nério Manuel"
            loading="lazy"
          />
        </div>
      </dialog>
    </>
  );
}
