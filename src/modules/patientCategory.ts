import type { SchemesPatientCategoryCatalogResponse } from "../api/Api";

export type PatientCategory = SchemesPatientCategoryCatalogResponse & {
  is_liked?: number;
};

export const AGE_MIN = 5;
export const AGE_MAX = 99;
