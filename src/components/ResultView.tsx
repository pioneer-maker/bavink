import React from 'react';
import { Download, BookOpen, Key, Layers, AlertTriangle, Lightbulb, HelpCircle, Target } from 'lucide-react';
import { TheologicalAnalysis } from '../types';
import { generateDocx } from '../utils/docxGenerator';

interface ResultViewProps {
  data: TheologicalAnalysis;
  passage: string;
}

export function ResultView({ data, passage }: ResultViewProps) {
  const handleSaveDocx = async () => {
    try {
      await generateDocx(data, passage);
    } catch (error) {
      console.error("Failed to generate DOCX", error);
      alert("워드 문서 생성에 실패했습니다.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
      <div className="bg-stone-50 border-b border-stone-200 p-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-stone-900 flex items-center">
          <BookOpen className="mr-3 text-indigo-600" />
          분석 결과: {passage}
        </h2>
        <button
          onClick={handleSaveDocx}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center shadow-sm"
        >
          <Download className="mr-2 h-4 w-4" />
          워드(.docx)로 저장
        </button>
      </div>

      <div className="p-8 space-y-10">
        {/* 1. 본문 요약 */}
        <section>
          <h3 className="text-lg font-bold text-stone-900 mb-3 flex items-center border-b pb-2">
            <BookOpen className="mr-2 h-5 w-5 text-stone-500" />
            1. 본문 요약 (문맥 포함)
          </h3>
          <p className="text-stone-700 leading-relaxed whitespace-pre-wrap">{data.summary}</p>
        </section>

        {/* 2. 핵심 주제 키워드 */}
        <section>
          <h3 className="text-lg font-bold text-stone-900 mb-3 flex items-center border-b pb-2">
            <Key className="mr-2 h-5 w-5 text-stone-500" />
            2. 핵심 주제 키워드
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.keywords?.map((keyword, idx) => (
              <span key={idx} className="bg-stone-100 text-stone-800 px-3 py-1 rounded-full text-sm font-medium border border-stone-200">
                {keyword}
              </span>
            ))}
          </div>
        </section>

        {/* 3. 바빙크 신학 렌즈로 본 핵심 논지 */}
        <section>
          <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center border-b pb-2">
            <Target className="mr-2 h-5 w-5 text-stone-500" />
            3. 바빙크 신학 렌즈로 본 핵심 논지
          </h3>
          <div className="space-y-4">
            {data.bavinckLens?.map((lens, idx) => (
              <div key={idx} className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                <p className="font-bold text-stone-900 mb-2">{idx + 1}. {lens.point}</p>
                <div className="text-sm text-stone-600 flex flex-col sm:flex-row sm:gap-4 mt-2">
                  <span className="flex items-center">
                    <span className="font-semibold mr-1">근거:</span> {lens.basis}
                  </span>
                  <span className="flex items-center mt-1 sm:mt-0">
                    <span className="font-semibold mr-1">강도:</span> 
                    <span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded text-xs ml-1">
                      {lens.strength}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 교의학적 연결 지도 */}
        <section>
          <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center border-b pb-2">
            <Layers className="mr-2 h-5 w-5 text-stone-500" />
            4. 교의학적 연결 지도
          </h3>
          <ul className="space-y-3">
            {data.dogmaticMap?.map((map, idx) => (
              <li key={idx} className="flex items-start">
                <span className="bg-stone-800 text-white text-xs font-bold px-2 py-1 rounded mr-3 mt-0.5 whitespace-nowrap">
                  {map.category}
                </span>
                <span className="text-stone-700">{map.connection}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. 오해 방지 / 논쟁 지점 */}
        {data.misunderstandings && data.misunderstandings.length > 0 && (
          <section>
            <h3 className="text-lg font-bold text-stone-900 mb-3 flex items-center border-b pb-2">
              <AlertTriangle className="mr-2 h-5 w-5 text-amber-500" />
              5. 오해 방지 / 논쟁 지점
            </h3>
            <ul className="list-disc list-inside space-y-2 text-stone-700 ml-2">
              {data.misunderstandings.map((m, idx) => (
                <li key={idx}>{m}</li>
              ))}
            </ul>
          </section>
        )}

        {/* 6. 설교 / 교육 적용 */}
        <section>
          <h3 className="text-lg font-bold text-stone-900 mb-4 flex items-center border-b pb-2">
            <Lightbulb className="mr-2 h-5 w-5 text-stone-500" />
            6. 설교 / 교육 적용
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-indigo-50/50 p-5 rounded-xl border border-indigo-100">
              <h4 className="font-bold text-indigo-900 mb-3">설교 개요</h4>
              <ul className="list-decimal list-inside space-y-2 text-stone-700">
                {data.application?.sermonOutline?.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-6">
              <div className="bg-emerald-50/50 p-5 rounded-xl border border-emerald-100">
                <h4 className="font-bold text-emerald-900 mb-3">적용 질문</h4>
                <ul className="list-disc list-inside space-y-2 text-stone-700">
                  {data.application?.applicationQuestions?.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-amber-50/50 p-5 rounded-xl border border-amber-100">
                <h4 className="font-bold text-amber-900 mb-3">공동체 적용</h4>
                <ul className="list-disc list-inside space-y-2 text-stone-700">
                  {data.application?.communityApplication?.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7. 연구 질문 */}
        <section>
          <h3 className="text-lg font-bold text-stone-900 mb-3 flex items-center border-b pb-2">
            <HelpCircle className="mr-2 h-5 w-5 text-stone-500" />
            7. 연구 질문
          </h3>
          <ul className="list-disc list-inside space-y-2 text-stone-700 ml-2">
            {data.researchQuestions?.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
