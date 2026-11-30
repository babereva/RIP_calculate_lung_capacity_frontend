import { useEffect, useMemo, useState, type ChangeEvent, type FC, type FormEvent } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import {
  createPatientCategoryDraft,
  getPatientCategoriesList,
  getPatientCategoryDraft,
  publishPatientCategory,
} from "../slices/patientCategoriesSlice";
import { DEFAULT_IMAGE, DEFAULT_VIDEO, setDefaultImage, setDefaultVideo } from "../modules/defaultMedia";
import { toMinioProxy } from "../modules/minio";
import { ROUTES } from "../Routes";
import type { AppDispatch, RootState } from "../store";
import "./PatientCategoryDraftPage.css";

const PatientCategoryDraftPage: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);
  const { draft, status, error } = useSelector((state: RootState) => state.patientCategories);
  const isPending = status === "pending";

  const [title, setTitle] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");

  const imagePreview = useMemo(() => (image ? URL.createObjectURL(image) : ""), [image]);
  const videoPreview = useMemo(() => (video ? URL.createObjectURL(video) : ""), [video]);

  useEffect(() => {
    if (isAuthenticated) dispatch(getPatientCategoryDraft());
  }, [dispatch, isAuthenticated]);

  useEffect(() => () => URL.revokeObjectURL(imagePreview), [imagePreview]);
  useEffect(() => () => URL.revokeObjectURL(videoPreview), [videoPreview]);

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.CATEGORIES} replace />;
  }

  const handleFile =
    (setFile: (file: File | null) => void) => (event: ChangeEvent<HTMLInputElement>) =>
      setFile(event.target.files?.[0] ?? null);

  const handleNext = (event: FormEvent) => {
    event.preventDefault();
    if (!title || !image || !video) return;
    dispatch(createPatientCategoryDraft({ title, image, video }));
  };

  const handlePublish = async (event: FormEvent) => {
    event.preventDefault();
    if (!draft?.patient_category_id) return;
    const result = await dispatch(
      publishPatientCategory({
        id: draft.patient_category_id,
        description,
        age: Number(age),
        height: Number(height),
      }),
    );
    if (publishPatientCategory.fulfilled.match(result)) {
      await dispatch(getPatientCategoriesList());
      navigate(ROUTES.CATEGORIES);
    }
  };

  const ageValid = Number(age) >= 1 && Number(age) <= 120;
  const heightValid = Number(height) >= 1 && Number(height) <= 250;

  return (
    <div className="draft">
      <h1 className="draftTitle">НОВАЯ КАТЕГОРИЯ ПАЦИЕНТОВ</h1>
      {error && <Alert variant="danger">{error}</Alert>}

      {draft ? (
        <Form className="draftForm" onSubmit={handlePublish}>
          <Form.Label className="draftLabel">Видео</Form.Label>
          <video
            className="draftMedia draftVideo"
            src={toMinioProxy(draft.patient_category_video_url) || DEFAULT_VIDEO}
            poster={toMinioProxy(draft.patient_category_image_url) || DEFAULT_IMAGE}
            onError={setDefaultVideo}
            autoPlay
            muted
            loop
            playsInline
          />

          <Form.Label className="draftLabel">Изображение</Form.Label>
          <img
            className="draftMedia"
            src={toMinioProxy(draft.patient_category_image_url) || DEFAULT_IMAGE}
            alt={draft.patient_category_title}
            onError={setDefaultImage}
          />

          <Form.Label className="draftLabel">Название</Form.Label>
          <Form.Control className="draftField" value={draft.patient_category_title} readOnly />

          <Form.Label className="draftLabel">Краткое описание</Form.Label>
          <Form.Control
            as="textarea"
            className="draftField draftTextarea"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <div className="draftRow">
            <div className="draftCell">
              <Form.Label className="draftLabel">Возраст, лет</Form.Label>
              <Form.Control
                className="draftField"
                type="number"
                min={1}
                max={120}
                value={age}
                onChange={(event) => setAge(event.target.value)}
              />
            </div>
            <div className="draftCell">
              <Form.Label className="draftLabel">Рост, см</Form.Label>
              <Form.Control
                className="draftField"
                type="number"
                min={1}
                max={250}
                value={height}
                onChange={(event) => setHeight(event.target.value)}
              />
            </div>
          </div>

          <Button
            className="appButton draftSubmit"
            type="submit"
            disabled={isPending || !ageValid || !heightValid}
          >
            Опубликовать
          </Button>
        </Form>
      ) : (
        <Form className="draftForm" onSubmit={handleNext}>
          <p className="draftStatus">Черновика пока нет, выберите файлы, заполните название и нажмите «Далее»</p>

          <Form.Label className="draftLabel">Видео</Form.Label>
          <Form.Label
            htmlFor="video-file"
            className={`draftPicker draftPickerVideo ${videoPreview ? "draftPickerFilled" : ""}`}
          >
            {videoPreview ? (
              <video className="draftPickerMedia" src={videoPreview} autoPlay muted loop playsInline />
            ) : (
              <span>+ Выбрать видео</span>
            )}
          </Form.Label>
          <Form.Control
            id="video-file"
            className="draftFileInput"
            type="file"
            accept="video/*"
            onChange={handleFile(setVideo)}
          />

          <Form.Label className="draftLabel">Изображение</Form.Label>
          <Form.Label
            htmlFor="image-file"
            className={`draftPicker ${imagePreview ? "draftPickerFilled" : ""}`}
          >
            {imagePreview ? (
              <img className="draftPickerMedia" src={imagePreview} alt="" />
            ) : (
              <span>+ Выбрать изображение</span>
            )}
          </Form.Label>
          <Form.Control
            id="image-file"
            className="draftFileInput"
            type="file"
            accept="image/*"
            onChange={handleFile(setImage)}
          />

          <Form.Label className="draftLabel">Название</Form.Label>
          <Form.Control
            className="draftField"
            placeholder="Расчет ДЖЕЛ для ..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <Button
            className="appButton draftSubmit"
            type="submit"
            disabled={isPending || !title || !image || !video}
          >
            Далее
          </Button>
        </Form>
      )}
    </div>
  );
};

export default PatientCategoryDraftPage;
