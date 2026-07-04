/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CeilingService {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  materials: string[];
  avgPricePerSqFt: number;
  durability: string;
  bestFor: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface EstimateRequest {
  ceilingType: string;
  width: number;
  length: number;
  lightCount: number;
  hasCoveLight: boolean;
  hasProfileLight: boolean;
  materialQuality: 'standard' | 'premium' | 'ultra';
}

export interface ContactQuery {
  name: string;
  phone: string;
  city: string;
  areaSqFt: number;
  ceilingType: string;
  message: string;
}
