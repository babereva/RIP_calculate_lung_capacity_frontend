import { useState, type ChangeEvent, type FC, type FormEvent } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { loginPulmonologist, TOKEN_KEY } from "../modules/auth";
import { ROUTES } from "../Routes";
import { setUser } from "../slices/userSlice";
import type { AppDispatch } from "../store";
import "./LoginPage.css";

const LoginPage: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!formData.username || !formData.password) return;

    setLoading(true);
    setError("");
    try {
      const response = await loginPulmonologist(formData.username, formData.password);
      const token = response.data.access_token;
      localStorage.setItem(TOKEN_KEY, token);
      api.setSecurityData(token);
      dispatch(setUser(formData.username));
      navigate(ROUTES.FEED);
    } catch {
      setError("Неверное имя пользователя или пароль");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <h1 className="loginTitle">ВХОД</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="username" className="loginGroup">
          <Form.Label className="loginLabel">Имя пользователя</Form.Label>
          <Form.Control
            className="loginField"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Введите имя пользователя"
          />
        </Form.Group>
        <Form.Group controlId="password" className="loginGroup">
          <Form.Label className="loginLabel">Пароль</Form.Label>
          <Form.Control
            className="loginField"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Введите пароль"
          />
        </Form.Group>
        <Button className="appButton loginButton" type="submit" disabled={loading}>
          Войти
        </Button>
      </Form>
      <LoadingOverlay show={loading} />
    </div>
  );
};

export default LoginPage;
