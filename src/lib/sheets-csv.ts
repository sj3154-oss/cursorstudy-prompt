const DEFAULT_SHEET_ID = "18bPZProZRHt6m0C3Ar8iiEnPKi2cbvYOrZ3B_Zyqbc8";

export function getSheetId(): string {
  return process.env.GOOGLE_SHEET_ID ?? DEFAULT_SHEET_ID;
}

export function getCsvExportUrl(sheetId = getSheetId(), gid = "0"): string {
  return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
}

/** RFC4180-style CSV parser (handles quoted fields) */
export function parseCsvText(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
    } else {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell.trim())) rows.push(row);
  }

  return rows;
}

export async function fetchSheetCsvRows(): Promise<string[][]> {
  const url = getCsvExportUrl();
  const res = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "text/csv" },
  });

  if (!res.ok) {
    throw new Error(`CSV fetch failed: ${res.status}`);
  }

  const text = await res.text();
  const allRows = parseCsvText(text);
  // Skip header row
  return allRows.slice(1).filter((row) => row[0]?.trim());
}
