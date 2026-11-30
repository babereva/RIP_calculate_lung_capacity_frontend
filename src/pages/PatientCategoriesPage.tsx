import { useEffect, type FC } from "react";
import { Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AgeRangeFilter } from "../components/AgeRangeFilter";
import { PatientCategoryCard } from "../components/PatientCategoryCard";
import { AGE_MAX, AGE_MIN } from "../modules/patientCategory";
import { ROUTES } from "../Routes";
import {
  deletePatientCategory,
  getPatientCategoriesList,
  setAgeMax,
  setAgeMin,
} from "../slices/patientCategoriesSlice";
import type { AppDispatch, RootState } from "../store";
import "./PatientCategoriesPage.css";

const PatientCategoriesPage: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { ageMin, ageMax, categories, status, error } = useSelector(
    (state: RootState) => state.patientCategories,
  );
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);
  const isPending = status === "pending";

  useEffect(() => {
    dispatch(getPatientCategoriesList());
  }, [dispatch, isAuthenticated]);

  const handleSearch = () => dispatch(getPatientCategoriesList());

  const handleCardClick = (id?: number) => {
    navigate(`${ROUTES.FEED}/${id}`);
  };

  const handleDelete = (id?: number) => {
    if (id) dispatch(deletePatientCategory(id));
  };

  return (
    <div className="catalog">
      <h1 className="catalogTitle">КАТЕГОРИИ ПАЦИЕНТОВ</h1>

      <AgeRangeFilter
        ageMin={ageMin}
        ageMax={ageMax}
        scaleMin={AGE_MIN}
        scaleMax={AGE_MAX}
        setAgeMin={(value) => dispatch(setAgeMin(value))}
        setAgeMax={(value) => dispatch(setAgeMax(value))}
        onSubmit={handleSearch}
        loading={isPending}
      />

      {error && <p className="catalogEmpty">{error}</p>}

      {!categories.length && !isPending && !error ? (
        <p className="catalogEmpty">Категорий пациентов в этом диапазоне возраста пока нет</p>
      ) : (
        <Row xs={2} sm={3} md={4} lg={5} xl={6} className="g-2 g-md-3">
          {categories.map((item) => (
            <Col key={item.patient_category_id}>
              <PatientCategoryCard
                {...item}
                disabled={isPending}
                onClick={() => handleCardClick(item.patient_category_id)}
                onDelete={
                  isAuthenticated && item.is_mine === 1
                    ? () => handleDelete(item.patient_category_id)
                    : undefined
                }
              />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default PatientCategoriesPage;
