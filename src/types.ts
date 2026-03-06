export interface BavinckLensPoint {
  point: string;
  basis: string;
  strength: 'Direct' | 'Explicit' | 'Consistent inference' | string;
}

export interface DogmaticMapItem {
  category: string;
  connection: string;
}

export interface ApplicationSection {
  sermonOutline: string[];
  applicationQuestions: string[];
  communityApplication: string[];
}

export interface TheologicalAnalysis {
  summary: string;
  keywords: string[];
  bavinckLens: BavinckLensPoint[];
  dogmaticMap: DogmaticMapItem[];
  misunderstandings: string[];
  application: ApplicationSection;
  researchQuestions: string[];
}
