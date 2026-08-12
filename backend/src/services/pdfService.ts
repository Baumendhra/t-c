import pdfParse from 'pdf-parse';

export async function extractTextFromPDF(pdfBuffer: Buffer): Promise<string> {
  try {
    const data = await pdfParse(pdfBuffer);
    if (!data.text || data.text.trim().length === 0) {
      throw new Error("Extracted PDF content is empty or unreadable text. Scanned images inside PDFs are not currently supported.");
    }
    return data.text.trim();
  } catch (error: any) {
    if (error.message && error.message.includes("empty or unreadable")) {
      throw error;
    }
    throw new Error(`Failed to parse PDF document: ${error.message || "Unknown PDF parsing error"}`);
  }
}
