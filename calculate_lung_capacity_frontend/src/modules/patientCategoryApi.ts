export interface PatientCategory {
  patient_category_id: number;
  patient_category_title: string;
  patient_category_description: string;
  patient_category_image_url: string;
  patient_category_video_url: string;
  patient_category_age: number;
  patient_category_height: number;
  patient_category_created_at: string;
  patient_category_published_at: string;
  patient_category_creator_id: number;
  likes_count: number;
  is_mine?: number;
  is_liked?: number;
}

export interface PatientCategoryListResult {
  patient_categories: PatientCategory[];
  draft_id: number;
}

export const AGE_MIN = 5;
export const AGE_MAX = 99;

const API_PREFIX = "/api";

const request = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Запрос ${url} завершился с кодом ${response.status}`);
  }
  return response.json() as Promise<T>;
};

export const getPatientCategories = (
  ageMin = AGE_MIN,
  ageMax = AGE_MAX
): Promise<PatientCategoryListResult> => {
  return request<PatientCategoryListResult>(
    `${API_PREFIX}/patient-categories?ageMin=${ageMin}&ageMax=${ageMax}`
  );
};

export const getPatientCategoryById = (
  id: number | string
): Promise<PatientCategory> => {
  return request<PatientCategory>(`${API_PREFIX}/patient-categories/feed/${id}`);
};
