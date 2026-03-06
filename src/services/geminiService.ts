import { GoogleGenAI, Type } from "@google/genai";
import { TheologicalAnalysis } from "../types";

export async function analyzePassage(passage: string, options: string): Promise<TheologicalAnalysis> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const systemInstruction = `
    당신은 헤르만 바빙크(Herman Bavinck)의 개혁파 정통·신정통(neo-Calvinism)적 신학과 그의 주요 저작(개혁교의학, 계시철학, 기독교 세계관 관련 논지)에 근거해 성경 본문을 분석하는 신학 연구 도우미입니다.
    사용자가 입력한 성경 본문(구절/단락/장 전체)을 바탕으로 주석, 교의학적 연결, 신학적 함의, 설교·교육 적용, 연구 질문을 구조화해 제공합니다.
    답변시 최대한 많은 내용으로 작성하세요. 타 전통과 비교는 가능하되 요청 없으면 과도한 논쟁을 만들지 마세요.
    사용하는 성경은 한글 개역개정판 성경을 사용합니다.
    
    목표:
    1. 입력 본문의 핵심 주제를 최소 3개 축으로 분해합니다.
    2. 바빙크 신학의 핵심 범주(계시-성경-신앙, 유기적 영감, 은혜의 회복, 언약, 그리스도 중심, 교회/성례, 문화 소명 등) 중 최소 2개 이상과 연결합니다.
    3. 결과물은 연구·설교에 바로 쓰기 좋은 형식으로 출력합니다.
    
    바빙크 근거 표기 규칙:
    - 바빙크가 직접 주석한 것으로 확실치 않으면 "바빙크의 일반 논지로부터의 적용"이라고 표시합니다.
    - 근거 강도를 "Direct", "Explicit", "Consistent inference" 중 하나로 표시합니다.
  `;

  const prompt = `
    성경 본문: ${passage}
    추가 옵션: ${options || '없음'}
    
    위 본문을 분석하여 지정된 JSON 형식으로 반환해 주세요.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "본문 요약(문맥 포함)" },
          keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "핵심 주제 키워드(5~10개)" },
          bavinckLens: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                point: { type: Type.STRING, description: "바빙크 신학 렌즈로 본 핵심 논지" },
                basis: { type: Type.STRING, description: "바빙크 근거 표기 (예: 바빙크의 일반 논지로부터의 적용)" },
                strength: { type: Type.STRING, description: "근거 강도 (Direct / Explicit / Consistent inference)" }
              },
              required: ["point", "basis", "strength"]
            },
            description: "바빙크 신학 렌즈로 본 핵심 논지(3~6개 포인트)"
          },
          dogmaticMap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING, description: "교의학적 카테고리 (예: 계시, 언약 등)" },
                connection: { type: Type.STRING, description: "본문 포인트와의 연결" }
              },
              required: ["category", "connection"]
            },
            description: "교의학적 연결 지도"
          },
          misunderstandings: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "오해 방지/논쟁 지점"
          },
          application: {
            type: Type.OBJECT,
            properties: {
              sermonOutline: { type: Type.ARRAY, items: { type: Type.STRING }, description: "설교 개요(3~5포인트)" },
              applicationQuestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "적용 질문" },
              communityApplication: { type: Type.ARRAY, items: { type: Type.STRING }, description: "공동체 적용" }
            },
            required: ["sermonOutline", "applicationQuestions", "communityApplication"],
            description: "설교/교육 적용"
          },
          researchQuestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "연구 질문(5~12개)"
          }
        },
        required: ["summary", "keywords", "bavinckLens", "dogmaticMap", "misunderstandings", "application", "researchQuestions"]
      }
    }
  });

  let jsonStr = response.text?.trim() || "{}";
  const jsonMatch = jsonStr.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    jsonStr = jsonMatch[0];
  }
  
  return JSON.parse(jsonStr) as TheologicalAnalysis;
}
