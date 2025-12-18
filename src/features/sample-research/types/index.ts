export interface ResearchData {
  id: string;
  researchName: string;
  researchDescription: string;
  researchStartDate: string;
  researchEndDate: string;
  researchStatus: string;
  templateId?: string;
  indicatorRegulatoryDocumentation?: {
    dictionary_type: string;
    parent_item_path: string;
    item_key: string;
  };
  employeeId?: string;
}

export interface ResearchCardProps {
  data: ResearchData | null;
  onUpdate: (data: ResearchData) => void;
  onAdd: () => void;
  onDelete?: () => void;
}

