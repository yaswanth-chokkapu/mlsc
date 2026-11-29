import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ExternalLink, MessageCircle, QrCode, Smartphone, X } from 'lucide-react';
import qrScannerImg from '../../assets/images/mlsc-whatsapp-qr.png';
import { siteConfig } from '../../data/siteConfig';

interface JoinCommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function JoinCommunityModal({ isOpen, onClose }: JoinCommunityModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    // Prevent background scrolling while modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.communityInviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is restricted
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-community-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#041d37]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-md sm:max-w-lg bg-white rounded-2xl shadow-2xl border border-[#d2e3f5] overflow-hidden z-10 flex flex-col max-h-[92vh]">
        {/* Top Accent Band with Microsoft colors */}
        <div className="h-1.5 w-full grid grid-cols-4" aria-hidden="true">
          <span className="bg-ms-red" />
          <span className="bg-ms-green" />
          <span className="bg-azure" />
          <span className="bg-ms-yellow" />
        </div>

        {/* Modal Header */}
        <div className="p-5 sm:p-6 pb-3 flex items-start justify-between gap-4 border-b border-[#f1f5f9]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e8f5e9] text-[#1b5e20] text-xs font-bold tracking-wide mb-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" aria-hidden="true" />
              <span>Official WhatsApp Community</span>
            </div>
            <h2 id="join-community-title" className="text-xl sm:text-2xl font-bold text-ink">
              Join the Community
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Microsoft Learn Student Community • VIIT (2025–2029)
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-ink hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Scanner Card Container */}
          <div className="flex flex-col items-center justify-center p-4 sm:p-5 bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9] border border-[#e2e8f0] rounded-xl shadow-inner">
            <div className="relative p-3 bg-white rounded-2xl shadow-md border border-slate-200">
              <img
                src={qrScannerImg}
                alt="MLSC VIIT 25-29 WhatsApp group scanner QR code"
                className="w-56 sm:w-64 h-auto object-contain rounded-xl"
              />
            </div>
            <p className="mt-3.5 text-xs font-semibold text-slate-600 flex items-center gap-1.5">
              <QrCode className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
              <span>Scan QR code with your phone or WhatsApp camera</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5">
            <a
              href={siteConfig.communityInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
            >
              <MessageCircle className="w-4 h-4 fill-white" aria-hidden="true" />
              <span>Join WhatsApp Group</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-ink text-xs font-semibold hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-ms-green" aria-hidden="true" />
                  <span className="text-ms-green font-bold">Invite Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                  <span>Copy Group Invite Link</span>
                </>
              )}
            </button>
          </div>

          {/* Device Guidance */}
          <div className="p-3 bg-light-blue/40 border border-[#cbe1f7] rounded-lg text-xs text-navy space-y-1">
            <p className="font-semibold flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
              <span>How to join:</span>
            </p>
            <p className="text-slate-600 leading-relaxed">
              <strong>On Mobile:</strong> Tap <em>Join WhatsApp Group</em> to open directly in WhatsApp.
            </p>
            <p className="text-slate-600 leading-relaxed">
              <strong>On Desktop:</strong> Scan the QR code with your mobile camera or WhatsApp.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-muted">
          <span>Membership is open & free for all VIIT students.</span>
          <Link
            to="/join"
            onClick={onClose}
            className="font-semibold text-azure hover:underline hover:text-navy"
          >
            Learn more →
          </Link>
        </div>
      </div>
    </div>
  );
}
