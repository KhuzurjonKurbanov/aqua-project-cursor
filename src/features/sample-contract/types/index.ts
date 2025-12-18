export interface ContractData {
  contractNumber: string;
}

export interface ContractCardProps {
  data: ContractData;
  onUpdate: (data: ContractData) => void;
}

