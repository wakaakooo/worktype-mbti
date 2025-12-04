export interface Question {
  id: number;
  text: string;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  options: {
    label: string;
    value: number;
  }[]; // Only strictly need label for extremes, but structure allows expansion
}

export interface Career {
  role: string;
  reason: string;
}

export interface MBTITypeData {
  title: string;
  subtitle: string;
  description: string;
  strengths: string[];
  workStyle: string[];
  careers: Career[];
  salaryRange: string;
  color: string;
  emoji: string;
}

export type MBTICode = 
  | 'ISTJ' | 'ISFJ' | 'INFJ' | 'INTJ'
  | 'ISTP' | 'ISFP' | 'INFP' | 'INTP'
  | 'ESTP' | 'ESFP' | 'ENFP' | 'ENTP'
  | 'ESTJ' | 'ESFJ' | 'ENFJ' | 'ENTJ';

export interface MBTIDatabase {
  [key: string]: MBTITypeData;
}