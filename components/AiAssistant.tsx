import React, { useState } from 'react';
import { Sparkles, Send, Loader2, AlertCircle, FileText } from 'lucide-react';
import { analyzeMedicalNotes } from '../services/geminiService';

const AiAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    setError('');
    setResponse('');

    try {
      const result = await analyzeMedicalNotes(input);
      setResponse(result);
    } catch (err) {
      setError('Gagal menghubungi layanan AI. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const predefinedPrompts = [
    "Pasien mengeluh sakit kepala berdenyut sebelah kanan, mual, dan sensitif terhadap cahaya.",
    "Laki-laki 50 tahun, nyeri dada menjalar ke lengan kiri, keringat dingin, riwayat hipertensi.",
    "Anak 5 tahun, demam tinggi 3 hari, bintik merah di kulit, nyeri ulu hati."
  ];

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center">
          <Sparkles className="text-teal-500 mr-2" />
          Soleh Smart Assistant
        </h2>
        <p className="text-slate-500">Asisten medis berbasis AI untuk analisis awal dan ringkasan rekam medis.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        {/* Input Section */}
        <div className="flex flex-col bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
            <h3 className="font-semibold text-slate-700">Input Catatan Medis</h3>
            <button 
              onClick={() => setInput('')} 
              className="text-xs text-slate-500 hover:text-red-500"
            >
              Reset
            </button>
          </div>
          
          <div className="p-4 flex-1 flex flex-col">
            <textarea
              className="flex-1 w-full p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none text-slate-700"
              placeholder="Ketik gejala pasien, hasil lab, atau catatan dokter di sini..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            
            <div className="mt-4">
              <p className="text-xs text-slate-500 mb-2 font-medium">Contoh Cepat:</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {predefinedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(prompt)}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-full transition-colors truncate max-w-xs border border-slate-200"
                  >
                    {prompt.substring(0, 40)}...
                  </button>
                ))}
              </div>

              <button
                onClick={handleAnalyze}
                disabled={isLoading || !input.trim()}
                className={`w-full py-3 rounded-lg flex items-center justify-center font-medium transition-all ${
                  isLoading || !input.trim()
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-teal-600 text-white hover:bg-teal-700 shadow-md hover:shadow-lg'
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={20} />
                    Menganalisis...
                  </>
                ) : (
                  <>
                    <Send className="mr-2" size={18} />
                    Analisis dengan Gemini AI
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="flex flex-col bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <h3 className="font-semibold text-slate-700">Hasil Analisis</h3>
          </div>
          
          <div className="p-6 flex-1 overflow-y-auto bg-slate-50/50">
            {error ? (
              <div className="flex items-center text-red-500 bg-red-50 p-4 rounded-lg border border-red-100">
                <AlertCircle className="mr-3" />
                {error}
              </div>
            ) : response ? (
              <div className="prose prose-slate max-w-none">
                 <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                    <p className="text-xs text-blue-700 font-medium">
                      Disclaimer: Ini adalah hasil yang dihasilkan oleh AI dan bukan pengganti diagnosis medis profesional. 
                      Selalu verifikasi dengan dokter spesialis.
                    </p>
                 </div>
                 <div className="whitespace-pre-wrap text-slate-800 leading-relaxed">
                   {response}
                 </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <FileText size={32} className="text-slate-300" />
                </div>
                <p>Belum ada analisis.</p>
                <p className="text-sm">Masukkan catatan medis di panel kiri untuk memulai.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiAssistant;