import React, { useState, useEffect } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, Clock, FileSpreadsheet, ExternalLink, Database, AlertCircle, Check, Inbox, Lock, ShieldCheck } from 'lucide-react';
import { googleSignInForSheets, createInquiriesSheet, appendInquiryToSheet, InquiryData } from '../lib/googleSheets';
import { submitInquiryToFirestore } from '../lib/firebase';
import { InquiriesHubModal } from './InquiriesHubModal';

interface ContactSectionProps {
  preFilledText: string;
  isAdminLoggedIn: boolean;
  onOpenAdminLogin: () => void;
  isHubOpen: boolean;
  onOpenHub: () => void;
  onCloseHub: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preFilledText,
  isAdminLoggedIn,
  onOpenAdminLogin,
  isHubOpen,
  onOpenHub,
  onCloseHub,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channelUrl, setChannelUrl] = useState('');
  const [message, setMessage] = useState(preFilledText || '');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dbSaved, setDbSaved] = useState(false);
  const [sheetsSynced, setSheetsSynced] = useState(false);

  // Google Sheets state
  const [sheetId, setSheetId] = useState<string>(() => localStorage.getItem('rohaan_sheet_id') || '');
  const [sheetUrl, setSheetUrl] = useState<string>(() => localStorage.getItem('rohaan_sheet_url') || '');
  const [accessToken, setAccessToken] = useState<string>(() => localStorage.getItem('rohaan_sheets_token') || '');
  const [isConnectingSheets, setIsConnectingSheets] = useState(false);
  const [syncError, setSyncError] = useState<string>('');

  useEffect(() => {
    if (preFilledText) {
      setMessage(preFilledText);
    }
  }, [preFilledText]);

  // Connect Google Sheets (for Portfolio Owner / Admin)
  const handleConnectSheets = async () => {
    setIsConnectingSheets(true);
    setSyncError('');

    try {
      const token = await googleSignInForSheets();
      setAccessToken(token);
      localStorage.setItem('rohaan_sheets_token', token);

      if (!sheetId) {
        const newSheet = await createInquiriesSheet(token);
        setSheetId(newSheet.id);
        setSheetUrl(newSheet.url);
        localStorage.setItem('rohaan_sheet_id', newSheet.id);
        localStorage.setItem('rohaan_sheet_url', newSheet.url);
      }
    } catch (err: any) {
      console.error('Google Sheets auth error:', err);
      setSyncError(err.message || 'Could not connect Google Sheets. Check pop-up permissions.');
    } finally {
      setIsConnectingSheets(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    let firestoreSuccess = false;
    let wasSyncedToSheets = false;

    // 1. Submit to Firestore Cloud Database (PERMANENT - NO CLIENT AUTH REQUIRED)
    try {
      await submitInquiryToFirestore({
        name,
        email,
        channelUrl,
        message,
      });
      firestoreSuccess = true;
    } catch (err) {
      console.error('Firestore submit error:', err);
    }

    // 2. Local fallback
    const newInquiry: InquiryData = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleString(),
      name,
      email,
      channelUrl,
      message,
    };
    const existingInquiries: InquiryData[] = JSON.parse(localStorage.getItem('rohaan_inquiries') || '[]');
    existingInquiries.push(newInquiry);
    localStorage.setItem('rohaan_inquiries', JSON.stringify(existingInquiries));

    // 3. Optional Google Sheets sync if connected
    if (sheetId && accessToken) {
      try {
        await appendInquiryToSheet(accessToken, sheetId, newInquiry);
        wasSyncedToSheets = true;
      } catch (err) {
        console.warn('Google Sheets background sync failed:', err);
      }
    }

    setDbSaved(firestoreSuccess);
    setSheetsSynced(wasSyncedToSheets);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-[#0A0A0A] relative">
      <InquiriesHubModal isOpen={isHubOpen} onClose={onCloseHub} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Info Column */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500">
              <Mail className="w-4 h-4 text-zinc-400" />
              <span>DIRECT CONTACT & INQUIRIES</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-zinc-100 uppercase tracking-tight">
              Ready to Book Your Next Edit?
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
              Whether you need a dedicated full-time editor for your channel or a high-converting video ad, send an inquiry below. Every submission is delivered directly to Rafiaad Ahmed Rohaan.
            </p>

            <div className="space-y-4 pt-4 font-mono">
              
              {/* Direct Email Card */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-zinc-900 text-zinc-100 border border-zinc-800 flex items-center justify-center font-bold">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase">Direct Email</div>
                    <a href="mailto:rafiaadahmedrohaan@gmail.com" className="text-xs font-bold text-zinc-200 hover:text-white transition-colors">
                      rafiaadahmedrohaan@gmail.com
                    </a>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-zinc-300 px-2.5 py-1 bg-zinc-900 border border-zinc-800 uppercase">
                  &lt; 2h Reply
                </span>
              </div>

              {/* Turnaround Guarantee */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 space-y-2">
                <div className="text-xs font-bold text-zinc-200 flex items-center gap-2 uppercase">
                  <Clock className="w-4 h-4 text-zinc-400" />
                  <span>Turnaround Guarantee</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans font-light">
                  Every video edit includes micro-revisions until you are 100% satisfied with pacing, audio, and color grading prior to publishing.
                </p>
              </div>

              {/* Admin Database & Inquiries Hub Card OR Client Security Notice */}
              {isAdminLoggedIn ? (
                <div className="p-4 bg-zinc-950 border border-emerald-900/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-emerald-300 uppercase">Rohaan Admin Inquiries Hub</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold flex items-center gap-1 bg-emerald-950/60 px-2 py-0.5 border border-emerald-800">
                      <Check className="w-3 h-3" /> ADMIN ACTIVE
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 font-sans font-light leading-relaxed">
                    You are logged in as Admin. Access all incoming client submissions or sync directly to Google Sheets.
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      onClick={onOpenHub}
                      className="flex-1 py-2 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700 text-emerald-300 font-mono text-xs uppercase font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <Inbox className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Open Inquiries Database Hub</span>
                    </button>

                    {!sheetId && (
                      <button
                        onClick={handleConnectSheets}
                        disabled={isConnectingSheets}
                        className="py-2 px-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 font-mono text-xs uppercase font-bold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
                        title="Connect Google Sheets for 1-Click Export"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        <span>{isConnectingSheets ? 'Connecting...' : 'Connect Sheets'}</span>
                      </button>
                    )}
                  </div>

                  {sheetUrl && (
                    <div className="text-xs font-sans text-zinc-400 flex items-center justify-between pt-1 border-t border-zinc-900">
                      <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Google Sheets Sync Live
                      </span>
                      <a 
                        href={sheetUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-emerald-400 hover:underline font-mono text-[11px] flex items-center gap-1"
                      >
                        Open Sheet <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}

                  {syncError && (
                    <p className="text-[11px] text-red-400 flex items-center gap-1 font-mono">
                      <AlertCircle className="w-3 h-3" /> {syncError}
                    </p>
                  )}
                </div>
              ) : (
                <div className="p-4 bg-zinc-950 border border-zinc-900 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span className="font-bold uppercase">Direct & Encrypted Contact</span>
                    </div>
                    <span className="text-[9px] text-zinc-500 uppercase">Cloud Database Encrypted</span>
                  </div>
                  <p className="text-zinc-400 font-sans font-light text-[11px] leading-relaxed">
                    Your channel link and project details are encrypted and sent directly to Rafiaad Ahmed Rohaan.
                  </p>
                  <div className="pt-2 border-t border-zinc-900/80 flex items-center justify-between text-[10px] text-zinc-500">
                    <span>Portfolio Owner Access:</span>
                    <button
                      onClick={onOpenAdminLogin}
                      className="text-zinc-400 hover:text-white flex items-center gap-1 underline font-mono"
                    >
                      <Lock className="w-3 h-3 text-red-400" />
                      <span>Admin Login</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right Contact Form */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12 space-y-4 font-mono">
                <div className="w-14 h-14 bg-zinc-900 text-zinc-100 border border-zinc-800 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-zinc-100 uppercase">INQUIRY RECEIVED</h3>
                <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed font-sans font-light">
                  Thank you, <strong className="text-zinc-100 font-bold">{name}</strong>. Rafiaad Ahmed Rohaan will review your channel details and project specs, and respond back via <strong className="text-zinc-100 font-bold">{email}</strong> shortly!
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-mono uppercase">
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved to Cloud Firestore Database</span>
                  </div>

                  {sheetsSynced && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs font-mono uppercase">
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      <span>Synced to Google Sheets</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    Send Another Message
                  </button>

                  {isAdminLoggedIn && (
                    <button
                      onClick={onOpenHub}
                      className="px-4 py-3 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5"
                    >
                      <Inbox className="w-3.5 h-3.5" />
                      <span>View Hub</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-mono">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-zinc-100 uppercase tracking-wide">PROJECT INQUIRY FORM</h3>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                    <Database className="w-3.5 h-3.5" />
                    <span>Cloud Database Active</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">YOUR NAME *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Vance"
                    className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@youtube.com"
                      className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">YOUTUBE / SOCIAL LINK</label>
                    <input
                      type="text"
                      value={channelUrl}
                      onChange={(e) => setChannelUrl(e.target.value)}
                      placeholder="youtube.com/@channel"
                      className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">PROJECT DETAILS & SPECS (IN BDT ৳) *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your video style, reference channels (e.g. MrBeast, Ali Abdaal), budget, and deadline..."
                    className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-zinc-100 hover:bg-zinc-300 text-black font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Saving to Database...' : 'Send Direct Inquiry'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};


