import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { InputForm } from './components/InputForm';
import { ResultView } from './components/ResultView';
import { analyzePassage } from './services/geminiService';
import { TheologicalAnalysis } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ data: TheologicalAnalysis; passage: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (passage: string, options: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzePassage(passage, options);
      setResult({ data, passage });
    } catch (err: any) {
      console.error(err);
      setError(err.message || String(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900">
      <header className="bg-stone-900 text-white py-6 shadow-md">
        <div className="max-w-5xl mx-auto px-4 flex items-center">
          <BookOpen className="mr-3 h-8 w-8 text-indigo-400" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">헤르만 바빙크 신학 연구 도우미</h1>
            <p className="text-stone-400 text-sm mt-1">개혁파 정통 신학 기반 성경 본문 분석 및 설교 준비</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <InputForm onSubmit={handleAnalyze} isLoading={isLoading} />

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-xl overflow-auto">
            <p className="text-red-700 font-medium">분석 중 오류가 발생했습니다:</p>
            <pre className="text-red-600 text-sm mt-2 whitespace-pre-wrap">{error}</pre>
          </div>
        )}

        {result && !isLoading && (
          <ResultView data={result.data} passage={result.passage} />
        )}
      </main>
      
      <footer className="max-w-5xl mx-auto px-4 py-8 text-center text-stone-500 text-sm border-t border-stone-200 mt-12">
        <p>Herman Bavinck Theological Research Assistant &copy; {new Date().getFullYear()}</p>
        <p className="mt-1">Powered by Gemini AI Studio</p>
      </footer>
    </div>
  );
}
