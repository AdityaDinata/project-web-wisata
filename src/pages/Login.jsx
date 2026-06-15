import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [popup, setPopup] = useState({
    show: false,
    type: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const showPopup = (type, message) => {
    setPopup({
      show: true,
      type,
      message
    });
  };

  const closePopup = () => {
    setPopup({
      show: false,
      type: "",
      message: ""
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost/backend/login.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      const result = await response.json();

      if (result.status === "success") {

        showPopup("success", "Login berhasil!");

        localStorage.setItem("admin", "true");

        setTimeout(() => {
          navigate("/admin");
        }, 1200);

      } else {

        showPopup("error", "Username / Password Salah!");

      }

    } catch (error) {

      showPopup("error", "Server error, periksa koneksi backend!");

    }
  };

  return (
    <div className="login-container">

      <div className="login-box">

        <h2 className="login-title">
          Login
        </h2>

        <form onSubmit={handleLogin}>

          <div>
            <label className="login-label">
              Username
            </label>

            <input
              type="text"
              name="username"
              className="login-input"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="login-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className="login-input"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

          <p className="login-text">
            Login khusus administrator sistem
          </p>

        </form>

      </div>

      {popup.show && (
        <div className="popup-overlay">

          <div className="popup-box">

            <div
              className={
                popup.type === "success"
                  ? "popup-icon success"
                  : "popup-icon error"
              }
            >
              {popup.type === "success" ? "✓" : "!"}
            </div>

            <h4>
              {popup.type === "success"
                ? "Berhasil"
                : "Gagal"}
            </h4>

            <p>
              {popup.message}
            </p>

            <button
              className={
                popup.type === "success"
                  ? "popup-btn success"
                  : "popup-btn error"
              }
              onClick={closePopup}
            >
              Oke
            </button>

          </div>

        </div>
      )}

    </div>
  );
}