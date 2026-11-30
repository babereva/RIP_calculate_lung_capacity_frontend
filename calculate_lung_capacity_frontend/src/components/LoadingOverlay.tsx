import type { FC } from "react";
import { Spinner } from "react-bootstrap";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import "./LoadingOverlay.css";

interface Props {
  show?: boolean;
}

export const LoadingOverlay: FC<Props> = ({ show }) => {
  const status = useSelector((state: RootState) => state.patientCategories.status);

  if (!show && status !== "pending") return null;

  return (
    <div className="loadingOverlay">
      <Spinner animation="border" className="loadingOverlaySpinner" />
    </div>
  );
};

export default LoadingOverlay;
