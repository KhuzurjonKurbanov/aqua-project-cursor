export interface NoteData {
  additionalInfo: string;
}

export interface NoteCardProps {
  data: NoteData;
  onUpdate: (data: NoteData) => void;
}

