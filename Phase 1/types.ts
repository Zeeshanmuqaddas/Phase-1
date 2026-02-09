
export enum PhaseStatus {
  LOCKED = 'LOCKED',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED'
}

export interface Phase {
  id: number;
  title: string;
  description: string;
  status: PhaseStatus;
  tech: string[];
}

export interface ProjectFile {
  name: string;
  path: string;
  content: string;
  type: 'file' | 'folder';
  children?: ProjectFile[];
}

export interface GenerationStep {
  title: string;
  status: 'pending' | 'processing' | 'done';
  type: 'spec' | 'plan' | 'code' | 'test';
}
