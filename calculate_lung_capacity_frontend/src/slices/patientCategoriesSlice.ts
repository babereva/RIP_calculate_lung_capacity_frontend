import {
  createAsyncThunk,
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { api } from "../api";
import type { SchemesPatientCategoryResponse } from "../api/Api";
import { PATIENT_CATEGORIES_MOCK } from "../modules/mock";
import { AGE_MAX, AGE_MIN, type PatientCategory } from "../modules/patientCategory";

interface PatientCategoriesState {
  ageMin: number;
  ageMax: number;
  categories: PatientCategory[];
  draftId: number;
  current: PatientCategory | null;
  draft: SchemesPatientCategoryResponse | null;
  status: "idle" | "pending";
  error: string | null;
}

const initialState: PatientCategoriesState = {
  ageMin: AGE_MIN,
  ageMax: AGE_MAX,
  categories: [],
  draftId: 0,
  current: null,
  draft: null,
  status: "idle",
  error: null,
};

interface ThunkState {
  patientCategories: PatientCategoriesState;
  user: { isAuthenticated: boolean };
}

const mockList = PATIENT_CATEGORIES_MOCK.patient_categories;

const findMockFeed = (id: number, next: boolean) => {
  if (!next) return mockList.find((item) => item.patient_category_id === id);
  const index = mockList.findIndex((item) => item.patient_category_id === id);
  return mockList[(index + 1) % mockList.length];
};

export const getPatientCategoriesList = createAsyncThunk(
  "patientCategories/getPatientCategoriesList",
  async (_, { getState, rejectWithValue }) => {
    const { patientCategories, user } = getState() as ThunkState;
    const { ageMin, ageMax } = patientCategories;
    try {
      const response = await api.patientCategories.patientCategoriesList(
        { ageMin, ageMax },
        { secure: user.isAuthenticated },
      );
      return response.data;
    } catch {
      if (user.isAuthenticated) {
        return rejectWithValue("Не удалось загрузить категории пациентов");
      }
      return {
        draft_id: 0,
        patient_categories: mockList.filter(
          (item) =>
            (item.patient_category_age ?? 0) >= ageMin &&
            (item.patient_category_age ?? 0) <= ageMax,
        ),
      };
    }
  },
);

export const getPatientCategoryFeed = createAsyncThunk(
  "patientCategories/getPatientCategoryFeed",
  async (
    { id, next }: { id: number; next: boolean },
    { getState, rejectWithValue },
  ) => {
    const { user } = getState() as ThunkState;
    try {
      const response = await api.patientCategories.feedDetail(
        id,
        next ? { next: true } : undefined,
        { secure: user.isAuthenticated },
      );
      return response.data as PatientCategory;
    } catch {
      const mock = user.isAuthenticated ? undefined : findMockFeed(id, next);
      if (mock) return mock;
      return rejectWithValue("Категория пациентов не найдена");
    }
  },
);

export const getPatientCategoryDraft = createAsyncThunk(
  "patientCategories/getPatientCategoryDraft",
  async () => {
    try {
      const response = await api.patientCategories.draftList({ secure: true });
      return response.data;
    } catch {
      return null;
    }
  },
);

export const createPatientCategoryDraft = createAsyncThunk(
  "patientCategories/createPatientCategoryDraft",
  async (
    data: { title: string; image: File; video: File },
    { rejectWithValue },
  ) => {
    try {
      const response = await api.patientCategories.patientCategoriesCreate(data);
      return response.data;
    } catch {
      return rejectWithValue("Не удалось создать черновик категории пациентов");
    }
  },
);

export const publishPatientCategory = createAsyncThunk(
  "patientCategories/publishPatientCategory",
  async (
    { id, description, age, height }: {
      id: number;
      description: string;
      age: number;
      height: number;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await api.patientCategories.publishUpdate(id, {
        description,
        age,
        height,
      });
      return response.data;
    } catch {
      return rejectWithValue("Не удалось опубликовать категорию пациентов");
    }
  },
);

export const deletePatientCategory = createAsyncThunk(
  "patientCategories/deletePatientCategory",
  async (id: number, { rejectWithValue }) => {
    try {
      await api.patientCategories.patientCategoriesDelete(id);
      return id;
    } catch {
      return rejectWithValue("Не удалось удалить категорию пациентов");
    }
  },
);

export const likePatientCategory = createAsyncThunk(
  "patientCategories/likePatientCategory",
  async ({ id, value }: { id: number; value: 0 | 1 }, { rejectWithValue }) => {
    try {
      const response = await api.patientCategories.likeCreate(id, { value });
      return response.data as PatientCategory;
    } catch {
      return rejectWithValue("Не удалось поставить лайк");
    }
  },
);

const thunks = [
  getPatientCategoriesList,
  getPatientCategoryFeed,
  getPatientCategoryDraft,
  createPatientCategoryDraft,
  publishPatientCategory,
  deletePatientCategory,
  likePatientCategory,
] as const;

const patientCategoriesSlice = createSlice({
  name: "patientCategories",
  initialState,
  reducers: {
    setAgeMin(state, action: PayloadAction<number>) {
      state.ageMin = action.payload;
    },
    setAgeMax(state, action: PayloadAction<number>) {
      state.ageMax = action.payload;
    },
    resetFilter(state) {
      state.ageMin = AGE_MIN;
      state.ageMax = AGE_MAX;
      state.draft = null;
      state.draftId = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPatientCategoriesList.fulfilled, (state, action) => {
        state.categories = action.payload.patient_categories ?? [];
        state.draftId = action.payload.draft_id ?? 0;
      })
      .addCase(getPatientCategoryFeed.fulfilled, (state, action) => {
        state.current = action.payload;
      })
      .addCase(getPatientCategoryDraft.fulfilled, (state, action) => {
        state.draft = action.payload;
      })
      .addCase(createPatientCategoryDraft.fulfilled, (state, action) => {
        state.draft = action.payload;
      })
      .addCase(publishPatientCategory.fulfilled, (state) => {
        state.draft = null;
        state.draftId = 0;
      })
      .addCase(deletePatientCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter(
          (item) => item.patient_category_id !== action.payload,
        );
      })
      .addCase(likePatientCategory.fulfilled, (state, action) => {
        state.current = action.payload;
      })
      .addMatcher(isPending(...thunks), (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addMatcher(isFulfilled(...thunks), (state) => {
        state.status = "idle";
      })
      .addMatcher(isRejected(...thunks), (state, action) => {
        state.status = "idle";
        state.error = (action.payload as string) ?? null;
      });
  },
});

export const { setAgeMin, setAgeMax, resetFilter } = patientCategoriesSlice.actions;
export default patientCategoriesSlice.reducer;
