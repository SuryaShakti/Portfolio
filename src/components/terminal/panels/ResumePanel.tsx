'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { RESUME } from '@/data/resume';
import styles from './ResumePanel.module.css';

type ResumeFmt = 'json' | 'pdf';

/* ------------------------------------------------------------------ */
/* JSON syntax highlighting                                            */
/* ------------------------------------------------------------------ */

function renderJson(obj: unknown): string {
  const raw = JSON.stringify(obj, null, 2);
  const escaped = raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const highlighted = escaped.replace(
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?/g,
    (m, s?: string, colon?: string, lit?: string) => {
      if (s) {
        if (colon)
          return `<span class="${styles.jk}">${s}</span>${colon}`;
        const inner = s.slice(1, -1);
        if (/^https?:\/\//.test(inner) || /^[\w.+-]+@[\w.-]+$/.test(inner)) {
          return `<span class="${styles.jl}">${s}</span>`;
        }
        return `<span class="${styles.js}">${s}</span>`;
      }
      if (lit) return `<span class="${styles.jb}">${lit}</span>`;
      return `<span class="${styles.jn}">${m}</span>`;
    },
  );

  const lines = highlighted.split('\n');
  let html = '';
  for (let i = 0; i < lines.length; i++) {
    html += `<span class="${styles.jr}"><span class="${styles.jln}">${String(i + 1).padStart(3, ' ')}</span><span class="${styles.jlc}">${lines[i]}</span></span>\n`;
  }
  return html;
}

/* ------------------------------------------------------------------ */
/* SVG icons                                                           */
/* ------------------------------------------------------------------ */

const JSON_ICON = (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M4 1H2v10h2M8 1h2v10H8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const PDF_ICON = (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2 1h5l3 3v7H2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M7 1v3h3" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const COPY_ICON = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" />
    <path d="M1 7V2a1 1 0 0 1 1-1h5" stroke="currentColor" />
  </svg>
);

const DOWNLOAD_ICON = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
    <path d="M5.5 1v7M2.5 5.5l3 3 3-3M1 10h9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const OPEN_ICON = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
    <path d="M4 1h6v6M10 1L5 6M6 3H1v7h7V5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DOWNLOAD_LG_ICON = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M7 1v9M3 7l4 4 4-4M1 13h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function ResumePanel() {
  const [fmt, setFmt] = useLocalStorage<ResumeFmt>('resume.fmt', 'json');
  const [copyLabel, setCopyLabel] = useState('copy');
  const [pdfInjected, setPdfInjected] = useState(false);
  const pdfViewerRef = useRef<HTMLDivElement>(null);

  const jsonHtml = useMemo(() => renderJson(RESUME), []);

  const handleDownloadJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(RESUME, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'surya-shakti-resume.json';
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(RESUME, null, 2));
      setCopyLabel('copied ✓');
    } catch {
      setCopyLabel('failed');
    }
    setTimeout(() => setCopyLabel('copy'), 1600);
  }, []);

  const handleFmtChange = useCallback(
    (newFmt: ResumeFmt) => {
      setFmt(newFmt);
      if (newFmt === 'pdf' && !pdfInjected) {
        setPdfInjected(true);
      }
    },
    [setFmt, pdfInjected],
  );

  const breadcrumbFile = fmt === 'pdf' ? 'resume.pdf' : 'resume.json';

  return (
    <>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <span className={styles.breadcrumb}>
          <span className={styles.folder}>surya/portfolio</span>
          <span className={styles.sep}>/</span>
          <span className={styles.file}>{breadcrumbFile}</span>
        </span>

        {/* Segmented toggle */}
        <div className={styles.fmtToggle} role="tablist" aria-label="Resume format">
          <button
            type="button"
            className={`${styles.fmtBtn} ${fmt === 'json' ? styles.fmtBtnActive : ''}`}
            onClick={() => handleFmtChange('json')}
            role="tab"
            aria-selected={fmt === 'json'}
          >
            {JSON_ICON}
            <span>.json</span>
          </button>
          <button
            type="button"
            className={`${styles.fmtBtn} ${fmt === 'pdf' ? styles.fmtBtnActive : ''}`}
            onClick={() => handleFmtChange('pdf')}
            role="tab"
            aria-selected={fmt === 'pdf'}
          >
            {PDF_ICON}
            <span>.pdf</span>
          </button>
        </div>

        <span className={styles.toolbarSpacer} />

        {/* JSON-only actions */}
        {fmt === 'json' && (
          <>
            <span className={styles.chip}>json · 74 lines</span>
            <button className={styles.btn} type="button" onClick={handleCopy}>
              {COPY_ICON}
              <span>{copyLabel}</span>
            </button>
            <button className={styles.btn} type="button" onClick={handleDownloadJson}>
              {DOWNLOAD_ICON}
              <span>.json</span>
            </button>
          </>
        )}

        {/* PDF-only actions */}
        {fmt === 'pdf' && (
          <>
            <span className={styles.chip}>application/pdf · 1 page</span>
            <a className={styles.btn} href="/resume.pdf" target="_blank" rel="noreferrer">
              {OPEN_ICON}
              <span>open in new tab</span>
            </a>
            <a
              className={`${styles.btn} ${styles.btnPrimary}`}
              href="/resume.pdf"
              download="Surya-Shakti-Resume.pdf"
            >
              {DOWNLOAD_ICON}
              <span>download .pdf</span>
            </a>
          </>
        )}
      </div>

      {/* JSON view */}
      {fmt === 'json' && (
        <div className={styles.fmtView}>
          <pre
            className={styles.json}
            dangerouslySetInnerHTML={{ __html: jsonHtml }}
          />
        </div>
      )}

      {/* PDF view */}
      {fmt === 'pdf' && (
        <div className={styles.fmtView}>
          <div className={styles.pdfFrame}>
            {/* Meta strip */}
            <div className={styles.pdfMeta}>
              <div className={styles.pdfMetaCol}>
                <span className={styles.pdfMetaK}>file</span>
                <span className={styles.pdfMetaV}>Surya-Shakti-Resume.pdf</span>
              </div>
              <div className={styles.pdfMetaCol}>
                <span className={styles.pdfMetaK}>modified</span>
                <span className={styles.pdfMetaV}>Apr 2026</span>
              </div>
              <div className={styles.pdfMetaCol}>
                <span className={styles.pdfMetaK}>pages</span>
                <span className={styles.pdfMetaV}>1</span>
              </div>
              <div className={styles.pdfMetaCol}>
                <span className={styles.pdfMetaK}>size</span>
                <span className={styles.pdfMetaV}>~140 KB</span>
              </div>
            </div>

            {/* PDF embed */}
            <div className={styles.pdfViewer} ref={pdfViewerRef}>
              {pdfInjected ? (
                <object
                  data="/resume.pdf#view=FitH&toolbar=0&navpanes=0"
                  type="application/pdf"
                  className={styles.pdfObject}
                  aria-label="Surya Shakti resume PDF preview"
                >
                  {/* Fallback */}
                  <div className={styles.pdfFallback}>
                    <div className={styles.pdfFallbackCard}>
                      <div className={styles.pdfFallbackHead}>
                        <span>RESUME · 2026</span>
                        <span>01 / 01</span>
                      </div>
                      <div className={styles.pdfFallbackTitle}>Surya Shakti</div>
                      <div className={styles.pdfFallbackSub}>
                        Frontend Engineer — React · Next · TypeScript
                      </div>
                      <div className={styles.pdfFallbackRule} />
                      <div className={styles.pdfFallbackLines}>
                        <div className={styles.pdfFallbackLine} style={{ width: '92%' }} />
                        <div className={styles.pdfFallbackLine} style={{ width: '88%' }} />
                        <div className={styles.pdfFallbackLine} style={{ width: '94%' }} />
                        <div className={styles.pdfFallbackLine} style={{ width: '76%' }} />
                        <div className={styles.pdfFallbackLine} style={{ width: '90%' }} />
                        <div className={styles.pdfFallbackLine} style={{ width: '82%' }} />
                        <div className={styles.pdfFallbackLine} style={{ width: '70%' }} />
                      </div>
                    </div>
                    <div className={styles.pdfFallbackNote}>
                      Your browser can&apos;t preview PDFs inline. Use the buttons above to
                      open or download.
                    </div>
                  </div>
                </object>
              ) : null}
            </div>

            {/* Actions bar */}
            <div className={styles.pdfActions}>
              <div className={styles.pdfActionsHint}>
                <span className={styles.pdfActionsKbd}>⌘</span>
                <span className={styles.pdfActionsKbd}>S</span>
                {' to save · '}
                <span className={styles.pdfActionsKbd}>⌘</span>
                <span className={styles.pdfActionsKbd}>P</span>
                {' to print'}
              </div>
              <a
                className={styles.pdfActionsCta}
                href="/resume.pdf"
                download="Surya-Shakti-Resume.pdf"
              >
                {DOWNLOAD_LG_ICON}
                <span>Download r{'é'}sum{'é'} · PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
