import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface InputFormProps {
  onSubmit: (passage: string, options: string) => void;
  isLoading: boolean;
}

export function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [passage, setPassage] = useState('');
  const [options, setOptions] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passage.trim()) {
      onSubmit(passage, options);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 mb-8">
      <div className="mb-4">
        <label htmlFor="passage" className="block text-sm font-medium text-stone-700 mb-1">
          성경 본문 입력
        </label>
        <textarea
          id="passage"
          value={passage}
          onChange={(e) => setPassage(e.target.value)}
          placeholder="예: 요한복음 1:1-18 또는 본문 전체를 붙여넣으세요."
          className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px] resize-y"
          required
        />
      </div>
      <div className="mb-6">
        <label htmlFor="options" className="block text-sm font-medium text-stone-700 mb-1">
          추가 옵션 (선택사항)
        </label>
        <input
          type="text"
          id="options"
          value={options}
          onChange={(e) => setOptions(e.target.value)}
          placeholder="예: 바빙크 관점으로 설교 개요 중심, 교의학 연결 강화, 연구 질문 10개"
          className="w-full p-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || !passage.trim()}
        className="w-full bg-stone-900 text-white py-3 px-4 rounded-xl font-medium hover:bg-stone-800 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin mr-2 h-5 w-5" />
            분석 중...
          </>
        ) : (
          <>
            <Search className="mr-2 h-5 w-5" />
            바빙크 신학으로 분석하기
          </>
        )}
      </button>
    </form>
  );
}
