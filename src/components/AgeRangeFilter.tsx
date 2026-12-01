import type { FC, FormEvent } from "react";
import { Button, Form } from "react-bootstrap";
import "./AgeRangeFilter.css";

interface Props {
  ageMin: number;
  ageMax: number;
  scaleMin: number;
  scaleMax: number;
  setAgeMin: (value: number) => void;
  setAgeMax: (value: number) => void;
  onSubmit: () => void;
  loading?: boolean;
  buttonTitle?: string;
}

export const AgeRangeFilter: FC<Props> = ({
  ageMin,
  ageMax,
  scaleMin,
  scaleMax,
  setAgeMin,
  setAgeMax,
  onSubmit,
  loading,
  buttonTitle = "Найти",
}) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  const handleMinChange = (value: number) => setAgeMin(Math.min(value, ageMax));
  const handleMaxChange = (value: number) => setAgeMax(Math.max(value, ageMin));

  const scale = scaleMax - scaleMin;
  const left = ((ageMin - scaleMin) / scale) * 100;
  const right = ((ageMax - scaleMin) / scale) * 100;

  return (
    <Form className="ageFilter" onSubmit={handleSubmit}>
      <Form.Label className="ageFilterCaption">
        Возраст от {ageMin} до {ageMax} лет
      </Form.Label>

      <div className="ageFilterRow">
        <div className="ageFilterColumn">
          <div className="ageFilterTrack">
            <span className="ageFilterLine" />
            <span
              className="ageFilterSelected"
              style={{ left: `${left}%`, width: `${right - left}%` }}
            />
            <Form.Range
              className="ageFilterInput"
              min={scaleMin}
              max={scaleMax}
              value={ageMin}
              aria-label="Минимальный возраст"
              onChange={(event) => handleMinChange(Number(event.target.value))}
            />
            <Form.Range
              className="ageFilterInput"
              min={scaleMin}
              max={scaleMax}
              value={ageMax}
              aria-label="Максимальный возраст"
              onChange={(event) => handleMaxChange(Number(event.target.value))}
            />
          </div>
          <div className="ageFilterEnds">
            <span>{scaleMin}</span>
            <span>{scaleMax}</span>
          </div>
        </div>

        <Button className="appButton ageFilterButton" type="submit" disabled={loading}>
          {buttonTitle}
        </Button>
      </div>
    </Form>
  );
};

export default AgeRangeFilter;
