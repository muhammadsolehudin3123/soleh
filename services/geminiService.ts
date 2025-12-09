import { GoogleGenAI } from "@google/genai";

// Initialize Gemini with API Key directly from process.env as per guidelines.
// The key must be configured in the environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeMedicalNotes = async (notes: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Anda adalah asisten medis AI untuk rumah sakit bernama "Soleh RSU".
      Tugas anda adalah menganalisis catatan medis berikut dan memberikan ringkasan profesional, 
      kemungkinan diagnosis (hanya saran), dan rekomendasi tindakan selanjutnya.
      Gunakan bahasa Indonesia yang formal dan medis.
      
      Catatan Medis: "${notes}"
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster response on flash
      }
    });

    return response.text || "Tidak dapat menghasilkan analisis.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, terjadi kesalahan saat menghubungi layanan AI. Silakan coba lagi.";
  }
};

export const suggestTreatment = async (diagnosis: string, patientAge: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Berikan saran rencana perawatan umum untuk pasien berusia ${patientAge} tahun dengan diagnosis: ${diagnosis}. Sertakan disclaimer bahwa ini hanya saran AI.`,
    });
    return response.text || "Tidak ada saran tersedia.";
  } catch (error) {
    console.error("Treatment suggestion error:", error);
    return "Gagal mengambil saran perawatan.";
  }
}