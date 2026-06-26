export interface ServiceItem {
  name: string;
  description?: string;
}

export interface Treatment {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: string;
  services: string[];
  waMessage: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  treatmentName: string;
  date: string;
}

export interface Expert {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  specialties: string[];
}
