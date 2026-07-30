import React, { useState, useEffect } from 'react';
import { X, FileSpreadsheet, Download, RefreshCw, Trash2, CheckCircle2, Clock, Mail, ExternalLink, Search, Filter, Database, ShieldAlert } from 'lucide-react';
import { fetchAllInquiries, updateInquiryStatus, deleteInquiry, FirestoreInquiry } from '../lib/firebase';
import { googleSignInForSheets, createInquiriesSheet, appendInquiryToSheet } from '../lib/googleSheets';

interface InquiriesHubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InquiriesHubModal: React.FC<InquiriesHubModalProps> = ({ isOpen, onClose }) => {
  const [inquiries, setInquiries] = useState<FirestoreInquiry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Sheets sync state
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState('');
  const [sheetUrl, setSheetUrl] = useState<string>(() => localStorage.getItem('rohaan_sheet_url') || '');

  const loadData = async () => {
    setIsLoading(true);
    try {
      const data = await fetchAllInquiries();
      setInquiries(data);
    } catch (err) {
      console.error('Failed to load inquiries:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStatusChange = async (id: string, newStatus: FirestoreInquiry['status']) => {
    await updateInquiryStatus(id, newStatus);
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this inquiry permanently?')) {
      await deleteInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  // Export all inquiries to CSV file
  const handleExportCSV = () => {
    if (inquiries.length === 0) return;
    const headers = ['Timestamp', 'Name', 'Email', 'YouTube Channel', 'Status', 'Message'];
    const rows = inquiries.map((item) => [
      `"${item.createdAt}"`,
      `"${item.name.replace(/"/g, '""')}"`,
      `"${item.email.replace(/"/g, '""')}"`,
      `"${(item.channelUrl || '').replace(/"/g, '""')}"`,
      `"${item.status}"`,
      `"${item.message.replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Rohaan_Portfolio_Inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 1-Click Sync/Export to Google Sheets
  const handleSyncToGoogleSheets = async () => {
    setIsExporting(true);
    setExportMessage('');

    try {
      const token = await googleSignInForSheets();
      localStorage.setItem('rohaan_sheets_token', token);

      let currentSheetId = localStorage.getItem('rohaan_sheet_id');
      let currentSheetUrl = localStorage.getItem('rohaan_sheet_url');

      if (!currentSheetId) {
        const newSheet = await createInquiriesSheet(token);
        currentSheetId = newSheet.id;
        currentSheetUrl = newSheet.url;
        localStorage.setItem('rohaan_sheet_id', newSheet.id);
        localStorage.setItem('rohaan_sheet_url', newSheet.url);
        setSheetUrl(newSheet.url);
      }

      // Sync items
      let syncedCount = 0;
      for (const item of inquiries) {
        await appendInquiryToSheet(token, currentSheetId, {
          id: item.id || '',
          timestamp: item.createdAt,
          name: item.name,
          email: item.email,
          channelUrl: item.channelUrl,
          message: item.message,
        });
        syncedCount++;
      }

      setExportMessage(`Successfully exported ${syncedCount} inquiries to Google Sheets!`);
    } catch (err: any) {
      console.error('Sheet export error:', err);
      setExportMessage(`Export Error: ${err.message || 'Check OAuth permissions'}`);
    } finally {
      setIsExporting(false);
    }
  };

  const filteredInquiries = inquiries.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 animate-fade-in font-mono">
      <div className="bg-zinc-950 border border-zinc-800 w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-950/60 border border-emerald-800 text-emerald-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-zinc-100 uppercase tracking-wide">
                Client Inquiries Database Hub
              </h2>
              <p className="text-[11px] text-zinc-400 font-sans font-light">
                All direct submissions stored in Cloud Firestore. No client sign-in required.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadData}
              disabled={isLoading}
              className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors"
              title="Refresh List"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-emerald-400' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Controls Bar */}
        <div className="p-4 bg-zinc-900/30 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
          
          {/* Search & Filter Inputs */}
          <div className="flex items-center gap-3 flex-1 min-w-[280px]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email or message..."
                className="w-full bg-zinc-900 border border-zinc-800 pl-9 pr-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <Filter className="w-3.5 h-3.5 text-zinc-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 py-1.5 px-2 focus:outline-none"
              >
                <option value="all">ALL STATUSES ({inquiries.length})</option>
                <option value="new">NEW</option>
                <option value="contacted">CONTACTED</option>
                <option value="in_progress">IN PROGRESS</option>
                <option value="completed">COMPLETED</option>
              </select>
            </div>
          </div>

          {/* Export Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs uppercase font-bold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={handleSyncToGoogleSheets}
              disabled={isExporting}
              className="px-3 py-1.5 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700 text-emerald-300 text-xs uppercase font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>{isExporting ? 'Syncing...' : 'Export to Google Sheets'}</span>
            </button>

            {sheetUrl && (
              <a
                href={sheetUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border border-zinc-800 text-xs uppercase flex items-center gap-1"
              >
                <span>Open Sheet</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {exportMessage && (
          <div className="bg-emerald-950/50 border-b border-emerald-800/80 px-4 py-2 text-xs text-emerald-300 flex items-center justify-between">
            <span>{exportMessage}</span>
            <button onClick={() => setExportMessage('')} className="text-zinc-400 hover:text-white">✕</button>
          </div>
        )}

        {/* Inquiries Table / List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {isLoading ? (
            <div className="text-center py-16 text-zinc-500 text-xs font-mono animate-pulse">
              Loading Cloud Firestore Database...
            </div>
          ) : filteredInquiries.length === 0 ? (
            <div className="text-center py-16 space-y-2 border border-dashed border-zinc-800">
              <Mail className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-xs text-zinc-400 uppercase font-bold">No Inquiries Found</p>
              <p className="text-[11px] text-zinc-500 font-sans font-light">
                Direct contact form submissions will appear here automatically.
              </p>
            </div>
          ) : (
            filteredInquiries.map((item) => (
              <div
                key={item.id}
                className="bg-zinc-900/60 border border-zinc-800/80 p-4 hover:border-zinc-700 transition-all space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/60 pb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-zinc-100 uppercase">{item.name}</span>
                    <a
                      href={`mailto:${item.email}`}
                      className="text-[11px] text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3" /> {item.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-500">{item.createdAt}</span>

                    {/* Status Badge Select */}
                    <select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id!, e.target.value as any)}
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 border focus:outline-none cursor-pointer ${
                        item.status === 'new'
                          ? 'bg-red-950/60 text-red-400 border-red-800'
                          : item.status === 'contacted'
                          ? 'bg-amber-950/60 text-amber-400 border-amber-800'
                          : item.status === 'in_progress'
                          ? 'bg-blue-950/60 text-blue-400 border-blue-800'
                          : 'bg-emerald-950/60 text-emerald-400 border-emerald-800'
                      }`}
                    >
                      <option value="new">NEW</option>
                      <option value="contacted">CONTACTED</option>
                      <option value="in_progress">IN PROGRESS</option>
                      <option value="completed">COMPLETED</option>
                    </select>

                    <button
                      onClick={() => handleDelete(item.id!)}
                      className="p-1 text-zinc-500 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {item.channelUrl && (
                  <div className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                    <span className="text-zinc-500 uppercase text-[10px]">Channel / Social:</span>
                    <a
                      href={item.channelUrl.startsWith('http') ? item.channelUrl : `https://${item.channelUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-300 hover:text-white hover:underline flex items-center gap-1"
                    >
                      {item.channelUrl} <ExternalLink className="w-3 h-3 text-zinc-500" />
                    </a>
                  </div>
                )}

                <div className="text-xs text-zinc-300 font-sans leading-relaxed whitespace-pre-wrap bg-zinc-950/80 p-3 border border-zinc-800/50">
                  {item.message}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-zinc-900/60 border-t border-zinc-800 text-[10px] text-zinc-500 flex justify-between items-center">
          <span>Cloud Database Instance: Active (crucial-plateau-bj1d7)</span>
          <span>{inquiries.length} Total Submissions</span>
        </div>

      </div>
    </div>
  );
};
