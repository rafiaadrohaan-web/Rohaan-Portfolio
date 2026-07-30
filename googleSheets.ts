// Google Sheets Integration for Portfolio Inquiries
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

declare global {
  interface Window {
    google?: any;
  }
}

export interface InquiryData {
  id: string;
  timestamp: string;
  name: string;
  email: string;
  channelUrl: string;
  message: string;
  syncedToSheets?: boolean;
}

const SCOPES = 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file';

// Initialize Firebase App safely
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);

/**
 * Authenticate via Firebase Google Auth popup and return Google OAuth Access Token
 */
export const googleSignInForSheets = async (): Promise<string> => {
  const provider = new GoogleAuthProvider();
  provider.addScope('https://www.googleapis.com/auth/spreadsheets');
  provider.addScope('https://www.googleapis.com/auth/drive.file');

  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to acquire OAuth access token');
    }
    return credential.accessToken;
  } catch (err: any) {
    console.warn('Firebase Popup failed, trying GIS fallback:', err);
    const fallbackClientId = (firebaseConfig as any).oAuthClientId || '1081702524768-ais.apps.googleusercontent.com';
    return requestGoogleAccessToken(fallbackClientId);
  }
};

/**
 * Request OAuth token using Google Identity Services GIS token client
 */
export const requestGoogleAccessToken = (clientId: string): Promise<string> => {
  const targetClientId = clientId || (firebaseConfig as any).oAuthClientId || '1081702524768-ais.apps.googleusercontent.com';
  return new Promise((resolve, reject) => {
    if (!window.google?.accounts?.oauth2) {
      reject(new Error('Google Identity Services script not loaded yet. Please refresh.'));
      return;
    }

    const tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: targetClientId,
      scope: SCOPES,
      callback: (response: any) => {
        if (response.error) {
          reject(new Error(response.error_description || response.error));
        } else if (response.access_token) {
          resolve(response.access_token);
        } else {
          reject(new Error('Failed to acquire access token'));
        }
      },
    });

    tokenClient.requestAccessToken({ prompt: 'consent' });
  });
};

/**
 * Create a new Google Spreadsheet for storing inquiries
 */
export const createInquiriesSheet = async (accessToken: string): Promise<{ id: string; url: string }> => {
  const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title: 'Video Editing Inquiries - Rohaan Portfolio',
      },
      sheets: [
        {
          properties: {
            title: 'Inquiries',
            gridProperties: {
              frozenRowCount: 1,
            },
          },
          data: [
            {
              startRow: 0,
              startColumn: 0,
              rowData: [
                {
                  values: [
                    { userEnteredValue: { stringValue: 'Timestamp' } },
                    { userEnteredValue: { stringValue: 'Name' } },
                    { userEnteredValue: { stringValue: 'Email' } },
                    { userEnteredValue: { stringValue: 'YouTube / Channel Link' } },
                    { userEnteredValue: { stringValue: 'Project Details & Specs' } },
                    { userEnteredValue: { stringValue: 'Status' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'Failed to create Google Sheet');
  }

  const data = await response.json();
  return {
    id: data.spreadsheetId,
    url: data.spreadsheetUrl,
  };
};

/**
 * Append an inquiry row to the specified Google Sheet
 */
export const appendInquiryToSheet = async (
  accessToken: string,
  spreadsheetId: string,
  inquiry: InquiryData
): Promise<boolean> => {
  const range = 'Inquiries!A1';
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED`;

  const values = [
    [
      inquiry.timestamp,
      inquiry.name,
      inquiry.email,
      inquiry.channelUrl || 'N/A',
      inquiry.message,
      'New Inquiry',
    ],
  ];

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      values,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'Failed to sync row to Google Sheet');
  }

  return true;
};
