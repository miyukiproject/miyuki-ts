import { Lesson } from "./Lesson";

export interface Language {
  name: string;
  description: string | null
  prompt: string;
  highlight: string
  parserUrl: string;
}

export interface Chapter {
  name: string;
  description: string;
  imageUrl?: string
  language: Language;
  lessons: Lesson[];
}

export interface Book {
  name: string,
  description: string,
  chapters: Chapter[]
}