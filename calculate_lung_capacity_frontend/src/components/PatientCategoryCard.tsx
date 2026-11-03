import type { FC } from "react";
import { Card } from "react-bootstrap";
import { DEFAULT_IMAGE, setDefaultImage } from "../modules/defaultMedia";
import "./PatientCategoryCard.css";

interface Props {
  patient_category_title: string;
  patient_category_image_url: string;
  patient_category_age: number;
  patient_category_height: number;
  likes_count: number;
  onClick: () => void;
}

export const PatientCategoryCard: FC<Props> = ({
  patient_category_title,
  patient_category_image_url,
  patient_category_age,
  patient_category_height,
  likes_count,
  onClick,
}) => {
  return (
    <Card className="patientCard" onClick={onClick}>
      <Card.Img
        className="patientCardImage"
        variant="top"
        src={patient_category_image_url || DEFAULT_IMAGE}
        alt={patient_category_title}
        onError={setDefaultImage}
      />
      <Card.Body className="patientCardBody">
        <Card.Title className="patientCardTitle">{patient_category_title}</Card.Title>
        <Card.Text className="patientCardParam">
          Возраст {patient_category_age} лет
          <br />
          Рост {patient_category_height} см
        </Card.Text>
        <span className="patientCardLikes">
          <img className="patientCardLikeIcon" src="/icons/icon_like_blue.svg" alt="" />
          {likes_count}
        </span>
      </Card.Body>
    </Card>
  );
};

export default PatientCategoryCard;
