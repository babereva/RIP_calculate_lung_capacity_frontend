import type { FC } from "react";
import { Button, Card } from "react-bootstrap";
import { DEFAULT_IMAGE, setDefaultImage } from "../modules/defaultMedia";
import { toMinioProxy } from "../modules/minio";
import "./PatientCategoryCard.css";
import { publicUrl } from "../modules/publicUrl";

interface Props {
  patient_category_title?: string;
  patient_category_image_url?: string;
  patient_category_age?: number;
  patient_category_height?: number;
  likes_count?: number;
  onClick: () => void;
  onDelete?: () => void;
  disabled?: boolean;
}

export const PatientCategoryCard: FC<Props> = ({
  patient_category_title,
  patient_category_image_url,
  patient_category_age,
  patient_category_height,
  likes_count,
  onClick,
  onDelete,
  disabled,
}) => {
  return (
    <Card className="patientCard" onClick={onClick}>
      <Card.Img
        className="patientCardImage"
        variant="top"
        src={toMinioProxy(patient_category_image_url) || DEFAULT_IMAGE}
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
          <img className="patientCardLikeIcon" src={publicUrl("icons/icon_like_blue.svg")} alt="" />
          {likes_count}
        </span>
        {onDelete && (
          <Button
            className="appButton patientCardDelete"
            disabled={disabled}
            onClick={(event) => {
              event.stopPropagation();
              onDelete();
            }}
          >
            Удалить
          </Button>
        )}
      </Card.Body>
    </Card>
  );
};

export default PatientCategoryCard;
