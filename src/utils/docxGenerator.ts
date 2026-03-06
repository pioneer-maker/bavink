import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { saveAs } from "file-saver";
import { TheologicalAnalysis } from "../types";

export async function generateDocx(data: TheologicalAnalysis, passage: string) {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: `헤르만 바빙크 신학 연구 도우미 - ${passage}`,
            heading: HeadingLevel.TITLE,
          }),
          new Paragraph({ text: "" }),
          
          new Paragraph({ text: "1. 본문 요약 (문맥 포함)", heading: HeadingLevel.HEADING_1 }),
          new Paragraph({ text: data.summary }),
          new Paragraph({ text: "" }),
          
          new Paragraph({ text: "2. 핵심 주제 키워드", heading: HeadingLevel.HEADING_1 }),
          new Paragraph({ text: data.keywords?.join(", ") || "" }),
          new Paragraph({ text: "" }),
          
          new Paragraph({ text: "3. 바빙크 신학 렌즈로 본 핵심 논지", heading: HeadingLevel.HEADING_1 }),
          ...(data.bavinckLens || []).flatMap((lens) => [
            new Paragraph({
              children: [
                new TextRun({ text: "• 포인트: ", bold: true }),
                new TextRun(lens.point || ""),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "  - 근거: ", bold: true }),
                new TextRun(lens.basis || ""),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "  - 강도: ", bold: true }),
                new TextRun(lens.strength || ""),
              ],
            }),
          ]),
          new Paragraph({ text: "" }),
          
          new Paragraph({ text: "4. 교의학적 연결 지도", heading: HeadingLevel.HEADING_1 }),
          ...(data.dogmaticMap || []).map(
            (map) =>
              new Paragraph({
                children: [
                  new TextRun({ text: `• [${map.category || ""}] `, bold: true }),
                  new TextRun(map.connection || ""),
                ],
              })
          ),
          new Paragraph({ text: "" }),
          
          new Paragraph({ text: "5. 오해 방지 / 논쟁 지점", heading: HeadingLevel.HEADING_1 }),
          ...(data.misunderstandings || []).map((m) => new Paragraph({ text: `• ${m}` })),
          new Paragraph({ text: "" }),
          
          new Paragraph({ text: "6. 설교 / 교육 적용", heading: HeadingLevel.HEADING_1 }),
          new Paragraph({ text: "설교 개요", heading: HeadingLevel.HEADING_2 }),
          ...(data.application?.sermonOutline || []).map((s) => new Paragraph({ text: `• ${s}` })),
          new Paragraph({ text: "적용 질문", heading: HeadingLevel.HEADING_2 }),
          ...(data.application?.applicationQuestions || []).map((q) => new Paragraph({ text: `• ${q}` })),
          new Paragraph({ text: "공동체 적용", heading: HeadingLevel.HEADING_2 }),
          ...(data.application?.communityApplication || []).map((c) => new Paragraph({ text: `• ${c}` })),
          new Paragraph({ text: "" }),
          
          new Paragraph({ text: "7. 연구 질문", heading: HeadingLevel.HEADING_1 }),
          ...(data.researchQuestions || []).map((q) => new Paragraph({ text: `• ${q}` })),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Bavinck_Analysis_${passage.replace(/[^a-zA-Z0-9가-힣]/g, "_")}.docx`);
}
