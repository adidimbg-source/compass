export interface Product {
  id: number;


  name: string;

  category: string;

  subcategory: string | null;

  percentage: number;

  favorite: boolean;

  selected: boolean;

  updatedBy: string;

  updatedAt: string;
}