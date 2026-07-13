import React, { useState } from "react";
import "./LoginPage.scss";
import { useTranslate } from "@/hooks/useTranslate";
import { useForm } from "@/hooks/useForm";
import { AuthService } from "@/services/auth/AuthService";
import { LoginRequest, LoginResponse } from "@/services/auth/Props/Login";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { ErrorsForm, LoginForm } from "./Props/FormProps";
import logo from "@/assets/img/logo.png";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";

export const LoginPage = () => {
  const t = useTranslate();
  const auth = useAuth();
  const navigate = useNavigate();
  const authService = new AuthService();

  const [errorAlert, setErrorAlert] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (data: LoginForm) => {
    const errors: ErrorsForm = {};
    if (data.username.trim().length === 0) {
      errors.username = t("LoginPage", "error.username");
    }
    if (data.password.trim().length === 0) {
      errors.password = t("LoginPage", "error.password");
    }
    return errors;
  };

  const loginForm = useForm<LoginForm>(
    {
      username: "",
      password: "",
    },
    validate
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    loginForm.handleSubmit(async () => {
      setIsSubmitting(true);
      const requestData: LoginRequest = {
        username: loginForm.values.username,
        password: loginForm.values.password,
      };

      try {
        const data: LoginResponse = await authService.login(requestData);
        auth.createUserInstance(data);
        setErrorAlert(null);
        navigate("/");
      } catch (error) {
        console.error(error);
        setErrorAlert(t("LoginPage", "error.invalidCredentials"));
      } finally {
        setIsSubmitting(false);
      }
    });
  };

  const handleRegisterNavigation = () => {
    navigate("/register");
  };

  React.useEffect(() => {
    auth.logout();
  }, []);

  return (
    <div className="loginPage">
      <section className="loginShell" aria-labelledby="login-title">
        <aside className="loginBrandPanel">
          <div className="brandHeader">
            <img className="brandLogo" src={logo} alt="FerreMayorista" />
            <div>
              <p className="brandName">FerreMayorista</p>
              <p className="brandKicker">suministro profesional</p>
            </div>
          </div>

          <div className="brandCopy">
            <p className="brandEyebrow">Portal B2B</p>
            <h1>Acceso centralizado para compras y gestión mayorista.</h1>
            <p>
              Catálogo industrial, pedidos por volumen y herramientas de
              proveedor en un entorno preparado para equipos profesionales.
            </p>
          </div>

          <div className="brandMetrics" aria-label="Ventajas del portal">
            <div>
              <Inventory2OutlinedIcon fontSize="small" />
              <span>Stock y lotes</span>
            </div>
            <div>
              <BusinessCenterOutlinedIcon fontSize="small" />
              <span>Clientes B2B</span>
            </div>
            <div>
              <ShieldOutlinedIcon fontSize="small" />
              <span>Acceso seguro</span>
            </div>
          </div>
        </aside>

        <div className="loginFormPanel">
          <form className="loginForm" onSubmit={handleSubmit}>
            <div className="formIntro">
              <p className="formEyebrow">Portal profesional</p>
              <h2 id="login-title">{t("LoginPage", "title")}</h2>
              <p>Identifícate para continuar con tus operaciones mayoristas.</p>
            </div>

            <div className="fieldGroup">
              <label htmlFor="username">{t("LoginPage", "username")}</label>
              <div className="inputWrap">
                <PersonOutlineOutlinedIcon fontSize="small" />
                <input
                  type="text"
                  name="username"
                  id="username"
                  value={loginForm.values.username}
                  onChange={(e) =>
                    loginForm.handleChange("username", e.target.value)
                  }
                  placeholder={t("LoginPage", "username")}
                  autoComplete="username"
                  aria-invalid={!!loginForm.errors.username}
                  aria-describedby={
                    loginForm.errors.username ? "username-error" : undefined
                  }
                />
              </div>
              {!!loginForm.errors.username && (
                <p className="fieldError" id="username-error">
                  {loginForm.errors.username}
                </p>
              )}
            </div>

            <div className="fieldGroup">
              <label htmlFor="password">{t("LoginPage", "password")}</label>
              <div className="inputWrap">
                <LockOutlinedIcon fontSize="small" />
                <input
                  type="password"
                  name="password"
                  id="password"
                  value={loginForm.values.password}
                  onChange={(e) =>
                    loginForm.handleChange("password", e.target.value)
                  }
                  placeholder={t("LoginPage", "password")}
                  autoComplete="current-password"
                  aria-invalid={!!loginForm.errors.password}
                  aria-describedby={
                    loginForm.errors.password ? "password-error" : undefined
                  }
                />
              </div>
              {!!loginForm.errors.password && (
                <p className="fieldError" id="password-error">
                  {loginForm.errors.password}
                </p>
              )}
            </div>

            {errorAlert && (
              <div className="loginAlert" role="alert">
                {errorAlert}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="submitButton">
              <span>{t("LoginPage", "button.login")}</span>
              <ArrowForwardIcon fontSize="small" />
            </button>

            <div className="registerPrompt">
              <span>{t("LoginPage", "not.registered")}</span>
              <button
                type="button"
                onClick={handleRegisterNavigation}
                className="linkButton">
                {t("LoginPage", "link.register")}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
