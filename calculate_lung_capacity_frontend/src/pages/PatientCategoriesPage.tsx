import { useEffect, useState, type FC } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { useNavigate, useOutletContext } from "react-router-dom";
import {
  AGE_MAX,
  AGE_MIN,
  getPatientCategories,
  type PatientCategory,
} from "../modules/patientCategoryApi";
import { PATIENT_CATEGORIES_MOCK } from "../modules/mock";
import { AgeRangeFilter } from "../components/AgeRangeFilter";
import { PatientCategoryCard } from "../components/PatientCategoryCard";
import { ROUTES } from "../Routes";
import type { AppOutletContext } from "../AppLayout";
import "./PatientCategoriesPage.css";

const filterMock = (ageMin: number, ageMax: number): PatientCategory[] =>
  PATIENT_CATEGORIES_MOCK.patient_categories.filter(
    (item) =>
      item.patient_category_age >= ageMin && item.patient_category_age <= ageMax
  );

const PatientCategoriesPage: FC = () => {
  const [ageMin, setAgeMin] = useState(AGE_MIN);
  const [ageMax, setAgeMax] = useState(AGE_MAX);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<PatientCategory[]>(
    PATIENT_CATEGORIES_MOCK.patient_categories
  );
  const { setCards } = useOutletContext<AppOutletContext>();
  const navigate = useNavigate();

  const loadCategories = (min: number, max: number, isActual = () => true) => {
    setLoading(true);

    const apply = (list: PatientCategory[]) => {
      if (!isActual()) return;
      setCategories(list);
      setCards(list);
      setLoading(false);
    };

    getPatientCategories(min, max)
      .then((response) => apply(response.patient_categories))
      .catch(() => apply(filterMock(min, max)));
  };

  useEffect(() => {
    let isMounted = true;
    loadCategories(AGE_MIN, AGE_MAX, () => isMounted);
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearch = () => loadCategories(ageMin, ageMax);

  const handleCardClick = (id: number) => {
    navigate(`${ROUTES.FEED}/${id}`);
  };

  return (
    <div className="catalog">
      <h1 className="catalogTitle">КАТЕГОРИИ ПАЦИЕНТОВ</h1>

      <AgeRangeFilter
        ageMin={ageMin}
        ageMax={ageMax}
        scaleMin={AGE_MIN}
        scaleMax={AGE_MAX}
        setAgeMin={setAgeMin}
        setAgeMax={setAgeMax}
        onSubmit={handleSearch}
        loading={loading}
      />

      {loading && (
        <div className="catalogLoader">
          <Spinner animation="border" />
        </div>
      )}

      {!loading &&
        (!categories.length ? (
          <p className="catalogEmpty">
            Категорий пациентов в этом диапазоне возраста пока нет
          </p>
        ) : (
          <Row xs={2} className="g-2">
            {categories.map((item) => (
              <Col key={item.patient_category_id}>
                <PatientCategoryCard
                  onClick={() => handleCardClick(item.patient_category_id)}
                  {...item}
                />
              </Col>
            ))}
          </Row>
        ))}
    </div>
  );
};

export default PatientCategoriesPage;
