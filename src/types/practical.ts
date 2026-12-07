export type SectionCategory =
  | 'aim'
  | 'theory'
  | 'requirements'
  | 'procedure'
  | 'code'
  | 'observation'
  | 'results'
  | 'conclusion'
  | 'viva';

export type ContentBlock =
  | {
      type: 'paragraph';
      text: string;
      leadLabel?: string;
    }
  | {
      type: 'subheading';
      text: string;
    }
  | {
      type: 'numberedSteps';
      labelStyle?: 'step' | 'number';
      items: {
        num: string;
        text: string;
        command?: string;
      }[];
    }
  | {
      type: 'bullets';
      items: {
        lead?: string;
        text: string;
      }[];
    }
  | {
      type: 'table';
      title?: string;
      headers: string[];
      rows: string[][];
      footerNote?: string;
    }
  | {
      type: 'code';
      title?: string;
      language: 'yaml' | 'json' | 'bash';
      code: string;
      note?: string;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption: string;
    }
  | {
      type: 'qa';
      items: {
        num?: string;
        question: string;
        answer?: string;
        bullets?: {
          lead?: string;
          text: string;
        }[];
      }[];
    }
  | {
      type: 'note';
      text: string;
      italic?: boolean;
    };

export interface PracticalSection {
  id: string;
  category: SectionCategory;
  title: string;
  copyLabel: string;
  blocks: ContentBlock[];
}

export interface Practical {
  id: number;
  numberLabel: string;
  title: string;
  manualSubtitle?: string;
  shortDescription: string;
  txtFilename: string;
  keywords: string[];
  sections: PracticalSection[];
}

export type ActiveRoute =
  | { type: 'home' }
  | { type: 'practical'; id: number }
  | { type: 'all' }
  | { type: 'progress' };
