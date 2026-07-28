import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/admin/dashboard");
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>YG Sports Admin</h1>
        <p>Ingresa tus credenciales para administrar la tienda.</p>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label>Correo</label>
          <input type="email" placeholder="admin@ygsports.com" />

          <label>Contraseña</label>
          <input type="password" placeholder="••••••••" />

          <button type="submit">Ingresar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;