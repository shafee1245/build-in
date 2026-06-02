/**
 * CertificateModal — Premium Certificate Generation & Export System
 *
 * Features:
 * - Per-tier OR full-course certificate with proficiency level display
 * - Dynamic completion timestamp (real Date.now(), never hardcoded)
 * - CSS @media print PDF export via window.print() — no libraries, no watermarks
 * - navigator.share() with graceful clipboard fallback + toast notification
 * - Strictly English font-sans typography, zero regional or placeholder text
 * - Print isolation: only #certificate-print-zone renders to PDF canvas
 */
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X, Trophy, Download, Share2, Check, Copy, Printer,
  ShieldCheck, Award, Star, ExternalLink, Briefcase
} from 'lucide-react';

export interface CertificateModalProps {
  userName: string;
  courseTitle: string;
  courseDomain: string;
  courseId: string;
  /** Proficiency tier that was completed — drives the displayed level label */
  proficiencyLevel?: 'Entry' | 'Intermediate' | 'Advanced' | 'Full Course';
  /** ISO timestamp of completion; defaults to now */
  completedAt?: string;
  onClose: () => void;
  onApplyForJobs: () => void;
}

/* ── Utility: generate a deterministic credential ID from courseId + userName ── */
function generateCredentialId(courseId: string, userName: string): string {
  const base = `${courseId}-${userName}`.toUpperCase().replace(/\s+/g, '-');
  const hash = Array.from(base).reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) & 0xffffff, 0);
  return `BLD-${hash.toString(16).toUpperCase().padStart(6, '0')}`;
}

/* ── Utility: map proficiency level to display label ── */
function getProficiencyLabel(level?: CertificateModalProps['proficiencyLevel']): string {
  switch (level) {
    case 'Entry': return 'Entry-Level Foundations';
    case 'Intermediate': return 'Intermediate Systems Integration';
    case 'Advanced': return 'Advanced Architecture Mastery';
    case 'Full Course':
    default: return 'Full Spectrum Proficiency';
  }
}

/* ── Utility: map proficiency to accent color class ── */
function getProficiencyAccent(level?: CertificateModalProps['proficiencyLevel']) {
  switch (level) {
    case 'Entry': return { border: '#10B981', text: '#065F46', bg: '#ECFDF5' };
    case 'Intermediate': return { border: '#14B8C7', text: '#0E7490', bg: '#ECFEFF' };
    case 'Advanced': return { border: '#F59E0B', text: '#92400E', bg: '#FFFBEB' };
    default: return { border: '#14B8C7', text: '#0E7490', bg: '#ECFEFF' };
  }
}

export default function CertificateModal({
  userName,
  courseTitle,
  courseDomain,
  courseId,
  proficiencyLevel = 'Full Course',
  completedAt,
  onClose,
  onApplyForJobs,
}: CertificateModalProps) {
  const [shareStatus, setShareStatus] = useState<'idle' | 'sharing' | 'shared' | 'copied' | 'error'>('idle');
  const [isPrinting, setIsPrinting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const credentialId = generateCredentialId(courseId, userName);
  const accent = getProficiencyAccent(proficiencyLevel);

  /* ── Dynamic timestamp — NEVER hardcoded ── */
  const completionDate = new Date(completedAt || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const completionYear = new Date(completedAt || Date.now()).getFullYear();

  /* ── Toast helper ── */
  const fireToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  /* ════════════════════════════════════════════════════════
     PDF EXPORT — CSS @media print via window.print()
     The #certificate-print-zone element is the ONLY thing
     that renders during print; everything else is display:none
     via global @media print rules in index.css.
     ════════════════════════════════════════════════════════ */
  const handleDownloadPDF = () => {
    setIsPrinting(true);
    // Small tick to let React flush state before opening print dialog
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.print();
        setIsPrinting(false);
      }, 120);
    });
  };

  /* ════════════════════════════════════════════════════════
     NATIVE WEB SHARE + CLIPBOARD FALLBACK
     ════════════════════════════════════════════════════════ */
  const handleShare = async () => {
    setShareStatus('sharing');
    const shareUrl = window.location.href;
    const sharePayload = {
      title: `${userName} — ${courseTitle} Certificate`,
      text: `${userName} has earned the "${getProficiencyLabel(proficiencyLevel)}" certificate for ${courseTitle} on the Build-In Academy platform.`,
      url: shareUrl,
    };

    try {
      if (
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare(sharePayload)
      ) {
        await navigator.share(sharePayload);
        setShareStatus('shared');
        fireToast('Certificate shared successfully!');
        setTimeout(() => setShareStatus('idle'), 3500);
        return;
      }
      throw new Error('navigator.share not available');
    } catch {
      /* Fallback: copy URL to clipboard */
      try {
        await navigator.clipboard.writeText(shareUrl);
        setShareStatus('copied');
        fireToast('Certificate link copied to clipboard!');
        setTimeout(() => setShareStatus('idle'), 3500);
      } catch {
        /* Last resort: alert with URL */
        alert(`Certificate URL: ${shareUrl}`);
        setShareStatus('idle');
      }
    }
  };

  /* ── Prevent body scroll while modal is open ── */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <>
      {/* ══════════════════════════════════════════════════════
          BACKDROP — hidden during print via @media print rule
          ══════════════════════════════════════════════════════ */}
      <div
        id="cert-modal-backdrop"
        className="fixed inset-0 bg-slate-900/65 backdrop-blur-md flex items-start justify-center z-50 p-4 py-8 overflow-y-auto font-sans"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          id="cert-modal-shell"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >

          {/* ── Modal Header ─────────────────────────────────── */}
          <div
            id="cert-modal-header"
            className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white"
          >
            <div className="flex items-center space-x-2.5">
              <div className="h-8 w-8 bg-amber-50 border border-amber-200 rounded-lg flex items-center justify-center">
                <Trophy className="h-4.5 w-4.5 text-amber-500" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest leading-none">
                  Certificate of Completion
                </h3>
                <p className="text-[10px] text-slate-400 font-light mt-0.5">
                  Credential ID: <span className="font-mono font-bold text-[#0D3B66]">{credentialId}</span>
                </p>
              </div>
            </div>
            <button
              id="cert-modal-close"
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-700 cursor-pointer"
              type="button"
              aria-label="Close certificate"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* ══════════════════════════════════════════════════
              CERTIFICATE CANVAS — This div (#certificate-print-zone)
              is the ONLY element visible during window.print()
              ══════════════════════════════════════════════════ */}
          <div className="bg-slate-50 px-6 py-5 overflow-x-auto">
            <div
              id="certificate-print-zone"
              className="relative bg-white font-sans overflow-hidden"
              style={{
                width: '100%',
                minWidth: '680px',
                aspectRatio: '1.414 / 1', /* A4 landscape ratio */
                boxSizing: 'border-box',
              }}
            >
              {/* ── Outer decorative border frame ── */}
              <div
                className="absolute inset-[14px] pointer-events-none"
                style={{ border: `3px double ${accent.border}`, borderRadius: '2px' }}
              />
              <div
                className="absolute inset-[20px] pointer-events-none"
                style={{ border: `0.5px solid #e2e8f0`, borderRadius: '1px' }}
              />

              {/* ── Corner accent marks ── */}
              {[
                'top-[21px] left-[21px] border-t-2 border-l-2',
                'top-[21px] right-[21px] border-t-2 border-r-2',
                'bottom-[21px] left-[21px] border-b-2 border-l-2',
                'bottom-[21px] right-[21px] border-b-2 border-r-2',
              ].map((pos, i) => (
                <div
                  key={i}
                  className={`absolute w-5 h-5 pointer-events-none ${pos}`}
                  style={{ borderColor: accent.border }}
                />
              ))}

              {/* ── Subtle background watermark grid (decorative, not text) ── */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.018]"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, ${accent.border} 0px, ${accent.border} 1px, transparent 1px, transparent 28px)`,
                }}
              />

              {/* ── Certificate body ── */}
              <div
                className="relative z-10 flex flex-col items-center justify-between h-full"
                style={{ padding: '32px 56px 28px' }}
              >
                {/* Top brand identity row */}
                <div className="text-center space-y-1 w-full">
                  <div className="flex items-center justify-center space-x-3 mb-1">
                    <div
                      className="h-0.5 flex-1 max-w-[80px]"
                      style={{ background: `linear-gradient(to right, transparent, ${accent.border})` }}
                    />
                    <span
                      className="text-[9px] font-black uppercase tracking-[5px] font-sans"
                      style={{ color: accent.border }}
                    >
                      BUILD<span style={{ color: '#0D3B66' }}>IN</span> ACADEMY
                    </span>
                    <div
                      className="h-0.5 flex-1 max-w-[80px]"
                      style={{ background: `linear-gradient(to left, transparent, ${accent.border})` }}
                    />
                  </div>
                  <p className="text-[7.5px] font-mono text-slate-400 uppercase tracking-[3px]">
                    Professional Education & Certification Authority
                  </p>
                </div>

                {/* Main certificate headline */}
                <div className="text-center space-y-0 -mt-1">
                  <h1
                    className="font-sans font-black uppercase leading-none tracking-tight"
                    style={{ fontSize: 'clamp(28px, 5.5vw, 46px)', color: '#0D3B66' }}
                  >
                    Certificate of Completion
                  </h1>
                  <p className="text-slate-400 font-sans font-light italic" style={{ fontSize: 'clamp(9px, 1.2vw, 12px)', marginTop: '6px' }}>
                    This credential confirms that
                  </p>
                </div>

                {/* Awardee name block */}
                <div className="text-center w-full" style={{ maxWidth: '480px' }}>
                  <div
                    className="pb-2 mb-1"
                    style={{ borderBottom: `2px solid ${accent.border}` }}
                  >
                    <h2
                      className="font-sans font-black tracking-tight leading-none"
                      style={{
                        fontSize: 'clamp(22px, 4vw, 36px)',
                        color: '#0f172a',
                      }}
                    >
                      {userName}
                    </h2>
                  </div>
                  <p className="text-slate-400 font-sans font-light italic" style={{ fontSize: 'clamp(9px, 1.1vw, 11px)', marginTop: '4px' }}>
                    has successfully completed all required lessons, phases, and interactive examinations for
                  </p>
                </div>

                {/* Course + tier details */}
                <div className="text-center space-y-2 w-full">
                  <h3
                    className="font-sans font-black uppercase leading-snug"
                    style={{
                      fontSize: 'clamp(13px, 2.2vw, 20px)',
                      color: '#0D3B66',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {courseTitle}
                  </h3>

                  {/* Proficiency level badge */}
                  <div className="flex items-center justify-center space-x-2">
                    <span
                      className="font-sans font-black uppercase tracking-widest inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full"
                      style={{
                        fontSize: '9px',
                        color: accent.text,
                        backgroundColor: accent.bg,
                        border: `1px solid ${accent.border}40`,
                      }}
                    >
                      <Star style={{ height: '9px', width: '9px', fill: accent.text, color: accent.text }} />
                      <span>{getProficiencyLabel(proficiencyLevel)}</span>
                    </span>
                    <span
                      className="font-mono font-bold uppercase tracking-widest"
                      style={{ fontSize: '8px', color: '#94a3b8' }}
                    >
                      {courseDomain}
                    </span>
                  </div>
                </div>

                {/* Footer: date | medallion | verification */}
                <div className="flex items-end justify-between w-full px-4">
                  {/* Date of issue */}
                  <div className="text-center space-y-1">
                    <div className="w-28 border-b border-slate-300 mx-auto mb-1" />
                    <p
                      className="font-sans font-bold uppercase tracking-wider"
                      style={{ fontSize: '10px', color: '#0D3B66' }}
                    >
                      {completionDate}
                    </p>
                    <p
                      className="font-sans font-light uppercase tracking-widest text-slate-400"
                      style={{ fontSize: '8px' }}
                    >
                      Date of Certification
                    </p>
                  </div>

                  {/* Medallion seal */}
                  <div className="flex flex-col items-center space-y-0.5 -mb-1">
                    <div
                      className="relative flex items-center justify-center rounded-full shadow-lg"
                      style={{
                        height: '64px',
                        width: '64px',
                        backgroundColor: '#0D3B66',
                        border: '4px solid #F59E0B',
                      }}
                    >
                      <Trophy style={{ height: '28px', width: '28px', color: '#F59E0B', strokeWidth: 2 }} />
                      {/* Ribbon tails */}
                      <div
                        className="absolute"
                        style={{
                          bottom: '-16px',
                          left: '8px',
                          width: '12px',
                          height: '20px',
                          backgroundColor: '#F59E0B',
                          transform: 'rotate(10deg)',
                          transformOrigin: 'top center',
                          borderRadius: '0 0 2px 2px',
                        }}
                      />
                      <div
                        className="absolute"
                        style={{
                          bottom: '-16px',
                          right: '8px',
                          width: '12px',
                          height: '20px',
                          backgroundColor: '#F59E0B',
                          transform: 'rotate(-10deg)',
                          transformOrigin: 'top center',
                          borderRadius: '0 0 2px 2px',
                        }}
                      />
                    </div>
                  </div>

                  {/* Verification block */}
                  <div className="text-center space-y-1">
                    <div className="w-28 border-b border-slate-300 mx-auto mb-1" />
                    <p
                      className="font-mono font-bold uppercase tracking-widest"
                      style={{ fontSize: '9px', color: '#059669' }}
                    >
                      {credentialId}
                    </p>
                    <p
                      className="font-sans font-light uppercase tracking-widest text-slate-400"
                      style={{ fontSize: '8px' }}
                    >
                      Verified Credential ID
                    </p>
                  </div>
                </div>

              </div>
              {/* /certificate body */}
            </div>
            {/* /certificate-print-zone */}
          </div>

          {/* ── Action Bar ──────────────────────────────────── */}
          <div
            id="cert-modal-actions"
            className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-t border-slate-100 bg-white"
          >
            <div className="flex items-center space-x-2 text-left">
              <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
              <p className="text-[10px] text-slate-400 font-light max-w-xs leading-relaxed">
                Print-ready A4 landscape format. Click{' '}
                <span className="font-bold text-slate-600">"Save as PDF"</span>{' '}
                in your browser's print dialog for a clean, watermark-free export.
              </p>
            </div>

            <div className="flex items-center space-x-2.5">
              {/* Share button */}
              <button
                onClick={handleShare}
                disabled={shareStatus === 'sharing'}
                className={`px-4 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider inline-flex items-center space-x-2 cursor-pointer transition-all border ${
                  shareStatus === 'shared'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : shareStatus === 'copied'
                    ? 'bg-cyan-50 border-cyan-200 text-cyan-700'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
                type="button"
              >
                {shareStatus === 'shared' ? (
                  <><Check className="h-3.5 w-3.5" /><span>Shared!</span></>
                ) : shareStatus === 'copied' ? (
                  <><Copy className="h-3.5 w-3.5" /><span>Copied!</span></>
                ) : shareStatus === 'sharing' ? (
                  <><Share2 className="h-3.5 w-3.5 animate-pulse" /><span>Sharing...</span></>
                ) : (
                  <><Share2 className="h-3.5 w-3.5" /><span>Share Certificate</span></>
                )}
              </button>

              {/* Glowing Apply for Jobs button */}
              <button
                onClick={onApplyForJobs}
                className="px-5 py-2.5 font-black rounded-xl text-[10px] uppercase tracking-widest inline-flex items-center space-x-2 cursor-pointer shadow-md active:scale-95 transition-all bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white animate-pulse"
                type="button"
              >
                <Briefcase className="h-4 w-4" />
                <span>Apply for Jobs Now</span>
              </button>

              {/* Download PDF button */}
              <button
                onClick={handleDownloadPDF}
                disabled={isPrinting}
                className={`px-5 py-2.5 font-black rounded-xl text-[10px] uppercase tracking-widest inline-flex items-center space-x-2 cursor-pointer shadow-md active:scale-95 transition-all ${
                  isPrinting
                    ? 'bg-cyan-400 text-white cursor-not-allowed opacity-80'
                    : 'bg-gradient-to-r from-[#14B8C7] to-[#0D3B66] hover:from-[#0ea5b3] hover:to-[#0a2d52] text-white'
                }`}
                type="button"
              >
                {isPrinting ? (
                  <><Printer className="h-4 w-4 animate-pulse" /><span>Opening Print...</span></>
                ) : (
                  <><Download className="h-4 w-4" /><span>Download PDF</span></>
                )}
              </button>
            </div>
          </div>
          {/* /action bar */}

        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════
          TOAST NOTIFICATION
          Appears outside the modal shell so it renders
          over the backdrop as well
          ══════════════════════════════════════════════ */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-2.5 font-sans border border-slate-700"
          >
            <Check className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
