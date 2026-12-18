export interface ClientDetailType {
  id: string;
  name: string;
  company: string;
  email: string;
  status: string;
  projectCount: number;
  value: number;
  initials: string;
}

export interface ClientSearchProps {
  value: string;
  onChange: (e: string) => void;
}

export interface ClientDetailProps {
  filterClient: ClientDetailType[];
}

export interface AddClientModalProps {
  updateClientTable: (data: ClientDetailType) => void;
  existingCompanies: string[];
  setIsModalOpen: (value: boolean) => void;
}
