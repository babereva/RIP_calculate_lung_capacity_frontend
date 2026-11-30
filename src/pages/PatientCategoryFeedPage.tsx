import { useEffect, useRef, useState, type FC } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  getPatientCategoryFeed,
  likePatientCategory,
} from "../slices/patientCategoriesSlice";
import { DEFAULT_IMAGE, DEFAULT_VIDEO, setDefaultVideo } from "../modules/defaultMedia";
import { toMinioProxy } from "../modules/minio";
import { ROUTES } from "../Routes";
import type { AppDispatch, RootState } from "../store";
import "./PatientCategoryFeedPage.css";
import { publicUrl } from "../modules/publicUrl";

export const PatientCategoryFeedPage: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams();
  const [isExpanded, setIsExpanded] = useState(false);
  const { current, status, error } = useSelector((state: RootState) => state.patientCategories);
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);
  const isPending = status === "pending";
  const loadedFor = useRef("");

  useEffect(() => {
    const key = `${id ?? ""}:${isAuthenticated}`;
    if (loadedFor.current === key) return;
    loadedFor.current = key;
    setIsExpanded(false);

    if (!id) {
      dispatch(getPatientCategoryFeed({ id: 0, next: true }))
        .unwrap()
        .then((category) =>
          navigate(`${ROUTES.FEED}/${category.patient_category_id}`, { replace: true }),
        )
        .catch(() => undefined);
      return;
    }

    dispatch(getPatientCategoryFeed({ id: Number(id), next: false }));
  }, [dispatch, navigate, id, isAuthenticated]);

  const handleNext = async () => {
    if (!current?.patient_category_id) return;
    const result = await dispatch(
      getPatientCategoryFeed({ id: current.patient_category_id, next: true }),
    );
    if (getPatientCategoryFeed.fulfilled.match(result)) {
      const nextId = result.payload.patient_category_id;
      loadedFor.current = `${nextId}:${isAuthenticated}`;
      setIsExpanded(false);
      navigate(`${ROUTES.FEED}/${nextId}`);
    }
  };

  const handleLike = () => {
    if (!current?.patient_category_id) return;
    dispatch(
      likePatientCategory({
        id: current.patient_category_id,
        value: current.is_liked ? 0 : 1,
      }),
    );
  };

  if (!current) {
    return <div className="feedPage feedLoader">{!isPending && error}</div>;
  }

  const likeIcon = current.is_liked ? "icon_like_red.svg" : "icon_like_white.svg";

  return (
    <div className="feedPage">
      <div className="feedScreen">
        <video
          key={current.patient_category_id}
          className="feedVideo"
          src={toMinioProxy(current.patient_category_video_url) || DEFAULT_VIDEO}
          poster={toMinioProxy(current.patient_category_image_url) || DEFAULT_IMAGE}
          onError={setDefaultVideo}
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="feedButtons">
          {isAuthenticated ? (
            <button
              type="button"
              className="feedLikes feedLikeButton"
              title={current.is_liked ? "Убрать лайк" : "Поставить лайк"}
              disabled={isPending}
              onClick={handleLike}
            >
              <img className="feedLikeIcon" src={publicUrl(`icons/${likeIcon}`)} alt="" />
              {current.likes_count}
            </button>
          ) : (
            <span className="feedLikes">
              <img className="feedLikeIcon" src={publicUrl("icons/icon_like_white.svg")} alt="" />
              {current.likes_count}
            </span>
          )}

          <span className="feedStat">
            <span className="feedStatName">Возраст</span>
            <span className="feedStatValue">{current.patient_category_age}</span>
          </span>

          <span className="feedStat">
            <span className="feedStatName">Рост</span>
            <span className="feedStatValue">{current.patient_category_height}</span>
          </span>

          <Button
            className="feedNextButton"
            title="Следующая категория"
            disabled={isPending}
            onClick={handleNext}
          >
            <img className="feedNextArrow" src={publicUrl("icons/icon_arrow_blue.png")} alt="" />
          </Button>
        </div>

        <div className="feedInfo">
          <h1 className="feedName">{current.patient_category_title}</h1>
          <span className="feedDescriptionTitle">Описание:</span>
          <p className={`feedDescription ${isExpanded ? "feedDescriptionOpen" : ""}`}>
            {current.patient_category_description}
          </p>
          <button
            type="button"
            className="feedMore"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "Скрыть ▴" : "Показать больше ▾"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientCategoryFeedPage;
