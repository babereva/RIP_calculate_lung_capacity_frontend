import { useEffect, useState, type FC } from "react";
import { Button, Spinner } from "react-bootstrap";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import {
  getPatientCategories,
  getPatientCategoryById,
  type PatientCategory,
} from "../modules/patientCategoryApi";
import { PATIENT_CATEGORIES_MOCK } from "../modules/mock";
import {
  DEFAULT_IMAGE,
  DEFAULT_VIDEO,
  setDefaultVideo,
} from "../modules/defaultMedia";
import { ROUTES } from "../Routes";
import type { AppOutletContext } from "../AppLayout";
import "./PatientCategoryFeedPage.css";

const findInMock = (id: string) =>
  PATIENT_CATEGORIES_MOCK.patient_categories.find(
    (item) => String(item.patient_category_id) === id
  );

export const PatientCategoryFeedPage: FC = () => {
  const [pageData, setPageData] = useState<PatientCategory>();
  const [isExpanded, setIsExpanded] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { cards, setCards } = useOutletContext<AppOutletContext>();

  useEffect(() => {
    if (cards.length) return;

    let isMounted = true;
    getPatientCategories()
      .then((response) => isMounted && setCards(response.patient_categories))
      .catch(() => isMounted && setCards(PATIENT_CATEGORIES_MOCK.patient_categories));

    return () => {
      isMounted = false;
    };
  }, [cards.length, setCards]);

  useEffect(() => {
    setIsExpanded(false);

    if (!id) {
      if (cards.length) setPageData(cards[0]);
      return;
    }

    const fromList = cards.find((item) => String(item.patient_category_id) === id);
    if (fromList) {
      setPageData(fromList);
      return;
    }

    let isMounted = true;
    getPatientCategoryById(id)
      .then((response) => isMounted && setPageData(response))
      .catch(() => isMounted && setPageData(findInMock(id)));

    return () => {
      isMounted = false;
    };
  }, [id, cards]);

  const handleNext = () => {
    if (!pageData || !cards.length) return;

    const currentIndex = cards.findIndex(
      (item) => item.patient_category_id === pageData.patient_category_id
    );
    const nextItem = cards[(currentIndex + 1) % cards.length];
    navigate(`${ROUTES.FEED}/${nextItem.patient_category_id}`);
  };

  if (!pageData) {
    return (
      <div className="feedLoader">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div className="feedScreen">
      <video
        key={pageData.patient_category_id}
        className="feedVideo"
        src={pageData.patient_category_video_url || DEFAULT_VIDEO}
        poster={pageData.patient_category_image_url || DEFAULT_IMAGE}
        onError={setDefaultVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="feedButtons">
        <span className="feedLikes">
          <img className="feedLikeIcon" src="/icons/icon_like_white.svg" alt="" />
          {pageData.likes_count}
        </span>

        <span className="feedStat">
          <span className="feedStatName">Возраст</span>
          <span className="feedStatValue">{pageData.patient_category_age}</span>
        </span>

        <span className="feedStat">
          <span className="feedStatName">Рост</span>
          <span className="feedStatValue">{pageData.patient_category_height}</span>
        </span>

        <Button
          className="feedNextButton"
          title="Следующая категория"
          onClick={handleNext}
        >
          <img className="feedNextArrow" src="/icons/icon_arrow_blue.png" alt="" />
        </Button>
      </div>

      <div className="feedInfo">
        <h1 className="feedName">{pageData.patient_category_title}</h1>
        <span className="feedDescriptionTitle">Описание:</span>
        <p className={`feedDescription ${isExpanded ? "feedDescriptionOpen" : ""}`}>
          {pageData.patient_category_description}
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
  );
};

export default PatientCategoryFeedPage;
