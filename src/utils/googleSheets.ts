/**
 * Utility to fetch and parse Google Sheets as CSV.
 * This does not require any OAuth or API Keys; the sheet just needs to be public/shared with "Anyone with the link can view".
 */

export interface GSheetEvent {
  id: string;
  category: string;
  title: string;
  date: string;
  time: string;
  slotsRegistered: number;
  slotsTotal: number;
  buttonText: string;
  registrationUrl?: string;
}

export interface GSheetAnnouncement {
  id: string;
  title: string;
  date: string;
  tag: string;
}

// Simple robust CSV parser that handles double quotes, escaped quotes, and newlines
export function parseCSV(text: string): string[][] {
  const result: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === '"') {
        if (nextChar === '"') {
          cell += '"';
          i++; // Skip next quote
        } else {
          inQuotes = false;
        }
      } else {
        cell += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        row.push(cell.trim());
        cell = '';
      } else if (char === '\n' || char === '\r') {
        row.push(cell.trim());
        cell = '';
        if (row.some(cellValue => cellValue !== '')) {
          result.push(row);
        }
        row = [];
        if (char === '\r' && nextChar === '\n') {
          i++; // Skip LF after CR
        }
      } else {
        cell += char;
      }
    }
  }
  // Add last item
  if (cell !== '' || row.length > 0) {
    row.push(cell.trim());
    result.push(row);
  }
  return result;
}

// Published CSV Feeds for ASCEND
export const EVENTS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTdaiGnY_WtAMTDHZB-8FR7UPHC2p15RHlqXLR3Dao3wfPfEfeSLZP3A9ATjQbcKjb6LTXL7nc1D4uk/pub?gid=1539750601&single=true&output=csv';
export const ANNOUNCEMENTS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTdaiGnY_WtAMTDHZB-8FR7UPHC2p15RHlqXLR3Dao3wfPfEfeSLZP3A9ATjQbcKjb6LTXL7nc1D4uk/pub?gid=2117396871&single=true&output=csv';

export async function fetchEvents(): Promise<GSheetEvent[]> {
  try {
    // Append a cache-busting query parameter to force fetching the newest sheet content
    const url = `${EVENTS_CSV_URL}&t=${Date.now()}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch events: ${response.statusText}`);
    }
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    
    // Skip header row
    if (rows.length <= 1) return [];
    
    return rows.slice(1)
      .filter(row => row.some(cell => cell.trim() !== '')) // skip completely empty rows
      .map((row, index) => {
        const title = row[0] || '';
        if (!title && !row[1] && !row[2]) return null; // skip rows with no core info
        
        return {
          id: `event-${index}-${Math.random().toString(36).substring(2, 6)}`,
          title: title || 'Untitled Event',
          date: row[1] || '',
          time: row[2] || '',
          category: (row[3] || 'EVENT').toUpperCase(),
          registrationUrl: row[4] || '',
          slotsRegistered: 0,
          slotsTotal: 0,
          buttonText: 'REGISTER',
        };
      })
      .filter(Boolean) as GSheetEvent[];
  } catch (error) {
    console.error('Error fetching events from Google Sheets:', error);
    throw error; // Let calling component handle error state
  }
}

export async function fetchAnnouncements(): Promise<GSheetAnnouncement[]> {
  try {
    // Append a cache-busting query parameter to force fetching the newest sheet content
    const url = `${ANNOUNCEMENTS_CSV_URL}&t=${Date.now()}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch announcements: ${response.statusText}`);
    }
    const csvText = await response.text();
    const rows = parseCSV(csvText);
    
    // Skip header row
    if (rows.length <= 1) return [];
    
    return rows.slice(1)
      .filter(row => row.some(cell => cell.trim() !== '')) // skip completely empty rows
      .map((row, index) => {
        const date = row[0] || '';
        const announcement = row[1] || '';
        if (!date && !announcement) return null; // skip rows with no core info
        
        return {
          id: `announcement-${index}-${Math.random().toString(36).substring(2, 6)}`,
          date: date,
          title: announcement || 'Untitled Announcement',
          tag: 'UPDATE', // Default tag as columns are Date and Announcement
        };
      })
      .filter(Boolean) as GSheetAnnouncement[];
  } catch (error) {
    console.error('Error fetching announcements from Google Sheets:', error);
    throw error; // Let calling component handle error state
  }
}

