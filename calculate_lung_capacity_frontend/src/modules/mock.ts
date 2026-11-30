import type { SchemesPatientCategoryListResponse } from "../api/Api";
import type { PatientCategory } from "./patientCategory";

export const PATIENT_CATEGORIES_MOCK: SchemesPatientCategoryListResponse & { patient_categories: PatientCategory[] } = {
  draft_id: 0,
  patient_categories: [
    {
      patient_category_id: 1,
      patient_category_title: "Расчет ДЖЕЛ для женщин",
      patient_category_description:
        "Молодые женщины без хронических заболеваний органов дыхания и без стажа курения. Измерение проводится стоя, выполняются три попытки.",
      patient_category_image_url:
        "http://localhost:9000/lung-capacity-media/woman_18-25_160-165.jpg",
      patient_category_video_url:
        "http://localhost:9000/lung-capacity-media/woman_18-25_160-165.mp4",
      patient_category_age: 25,
      patient_category_height: 165,
      patient_category_created_at: "24.10.2026 10:00",
      patient_category_published_at: "25.10.2026 10:00",
      patient_category_creator_id: 1,
      likes_count: 4,
    },
    {
      patient_category_id: 2,
      patient_category_title: "Расчет ДЖЕЛ для женщин",
      patient_category_description:
        "Пациентки без хронических заболеваний органов дыхания. Норма при значении не ниже 85 процентов от должного.",
      patient_category_image_url:
        "http://localhost:9000/lung-capacity-media/woman_30-33_170-175.jpg",
      patient_category_video_url:
        "http://localhost:9000/lung-capacity-media/woman_30-33_170-175.mp4",
      patient_category_age: 33,
      patient_category_height: 175,
      patient_category_created_at: "25.10.2026 10:00",
      patient_category_published_at: "26.10.2026 10:00",
      patient_category_creator_id: 1,
      likes_count: 5,
    },
    {
      patient_category_id: 3,
      patient_category_title: "Расчет ДЖЕЛ для женщин",
      patient_category_description:
        "Женщины среднего возраста. После сорока лет должная ёмкость снижается, поправка на возраст обязательна.",
      patient_category_image_url:
        "http://localhost:9000/lung-capacity-media/woman_42-45_165-170.jpg",
      patient_category_video_url:
        "http://localhost:9000/lung-capacity-media/woman_42-45_165-170.mp4",
      patient_category_age: 45,
      patient_category_height: 170,
      patient_category_created_at: "26.10.2026 10:00",
      patient_category_published_at: "27.10.2026 10:00",
      patient_category_creator_id: 2,
      likes_count: 2,
    },
    {
      patient_category_id: 4,
      patient_category_title: "Расчет ДЖЕЛ для женщин",
      patient_category_description:
        "Пожилые пациентки. Измерение проводится после пятнадцати минут покоя.",
      patient_category_image_url:
        "http://localhost:9000/lung-capacity-media/woman_62-65_155-160.jpg",
      patient_category_video_url:
        "http://localhost:9000/lung-capacity-media/woman_62-65_155-160.mp4",
      patient_category_age: 65,
      patient_category_height: 160,
      patient_category_created_at: "27.10.2026 10:00",
      patient_category_published_at: "28.10.2026 10:00",
      patient_category_creator_id: 2,
      likes_count: 1,
    },
    {
      patient_category_id: 5,
      patient_category_title: "Расчет ДЖЕЛ для мужчин",
      patient_category_description:
        "Молодые мужчины без стажа курения и хронических заболеваний органов дыхания.",
      patient_category_image_url:
        "http://localhost:9000/lung-capacity-media/man_26-29_170-175.jpg",
      patient_category_video_url:
        "http://localhost:9000/lung-capacity-media/man_26-29_170-175.mp4",
      patient_category_age: 29,
      patient_category_height: 175,
      patient_category_created_at: "28.10.2026 10:00",
      patient_category_published_at: "29.10.2026 10:00",
      patient_category_creator_id: 3,
      likes_count: 3,
    },
    {
      patient_category_id: 6,
      patient_category_title: "Расчет ДЖЕЛ для мужчин",
      patient_category_description:
        "Мужчины старшего возраста. Категория без фото и видео, показываются изображения по умолчанию.",
      patient_category_image_url: "",
      patient_category_video_url: "",
      patient_category_age: 57,
      patient_category_height: 180,
      patient_category_created_at: "29.10.2026 10:00",
      patient_category_published_at: "30.10.2026 10:00",
      patient_category_creator_id: 3,
      likes_count: 2,
    },
  ],
};
