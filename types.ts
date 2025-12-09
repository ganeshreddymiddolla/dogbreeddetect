
export interface BreedDetails {
  scientificName?: string;
  origin?: string;
  size?: {
    height?: string;
    weight?: string;
  };
  lifespan?: string;
  temperament?: string[];
  health?: string[];
  diet?: string;
}

export type AppState = 'initial' | 'loading_breed' | 'loading_details' | 'results' | 'error';
