export interface Coordinates {
  lat: number;
  lng: number;
}

export interface PollutionSpot {
  id: string;
  name: string;
  coordinates: Coordinates;
  areaSqKm: number;
  concentration: string;
  description: string;
  mainPollutants: string[];
  severity: 'Высокий' | 'Критический' | 'Экстремальный';
  composition: { type: string; percentage: number }[];
}

export interface WorldData {
  type: string;
  features: any[];
}