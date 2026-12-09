
export interface ClientDetailType {
  id: number;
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
