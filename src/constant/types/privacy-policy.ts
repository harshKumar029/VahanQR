// types.ts (you can keep in same file too if small)
export type ParagraphBlock = string;

export type SubtitleBlock = {
  type: 'subtitle';
  text: string;
};

export type ListBlock = {
  type: 'list';
  items: string[];
};

export type SectionBlock = ParagraphBlock | SubtitleBlock | ListBlock;

export type Section = {
  title: string;
  content: SectionBlock[];
};
