// Página Login - Autenticação de usuários
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', senha: '', lembrar: false });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'E-mail é obrigatório';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'E-mail inválido';
    if (!formData.senha) newErrors.senha = 'Senha é obrigatória';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setIsLoading(true);
    setTimeout(() => {
      if (formData.email === 'admin@jdtecnologia.ao' && formData.senha === 'admin123') {
        localStorage.setItem('auth_token', 'mock_token_123');
        localStorage.setItem('user_name', 'Administrador');
        localStorage.setItem('user_role', 'admin');
        navigate('/');
      } else if (formData.email === 'usuario@teste.ao' && formData.senha === '123456') {
        localStorage.setItem('auth_token', 'mock_token_456');
        localStorage.setItem('user_name', 'Usuário Teste');
        localStorage.setItem('user_role', 'user');
        navigate('/');
      } else {
        setErrors({ general: 'E-mail ou senha incorretos' });
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">
              <i className="ri-computer-line"></i>
            </div>
            <h1>Bem-vindo de volta</h1>
            <p>Faça login para acessar sua conta</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {errors.general && (
              <div className="error-alert">
                <i className="ri-error-warning-line"></i>
                {errors.general}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">
                <i className="ri-mail-line"></i> E-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="senha">
                <i className="ri-lock-line"></i> Senha
              </label>
              <input
                type="password"
                id="senha"
                name="senha"
                value={formData.senha}
                onChange={handleChange}
                placeholder="Digite sua senha"
                className={errors.senha ? 'error' : ''}
              />
              {errors.senha && <span className="error-message">{errors.senha}</span>}
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" name="lembrar" checked={formData.lembrar} onChange={handleChange} />
                <span>Lembrar de mim</span>
              </label>
              <Link to="/esqueci-senha" className="forgot-link">
                Esqueceu a senha?
              </Link>
            </div>

            <button type="submit" className="login-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <i className="ri-loader-4-line spinning"></i> Entrando...
                </>
              ) : (
                <>
                  <i className="ri-login-circle-line"></i> Entrar
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <p>
              Não tem uma conta? <Link to="/registro">Criar conta gratuita</Link>
            </p>
          </div>

          <div className="demo-credentials">
            <p>Credenciais de demonstração:</p>
            <div className="demo-box">
              <div><strong>Admin:</strong> admin@jdtecnologia.ao / admin123</div>
              <div><strong>Usuário:</strong> usuario@teste.ao / 123456</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .login-page {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 40px 20px;
        }

        .login-container {
          width: 100%;
          max-width: 450px;
          margin: 0 auto;
        }

        .login-card {
          background: white;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          animation: fadeInUp 0.5s ease;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .login-logo {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #4299e1, #2b6cb0);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }

        .login-logo i {
          font-size: 35px;
          color: white;
        }

        .login-header h1 {
          font-size: 1.8rem;
          color: #2d3748;
          margin-bottom: 10px;
        }

        .login-header p {
          color: #718096;
        }

        .login-form .form-group {
          margin-bottom: 20px;
        }

        .login-form label {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          color: #2d3748;
          font-weight: 500;
        }

        .login-form input {
          width: 100%;
          padding: 12px 15px;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .login-form input:focus {
          outline: none;
          border-color: #4299e1;
          box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
        }

        .login-form input.error {
          border-color: #e53e3e;
        }

        .error-message {
          color: #e53e3e;
          font-size: 0.85rem;
          margin-top: 5px;
          display: block;
        }

        .error-alert {
          background: #fed7d7;
          color: #742a2a;
          padding: 12px;
          border-radius: 10px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .checkbox-label input {
          width: auto;
        }

        .forgot-link {
          color: #4299e1;
          text-decoration: none;
          font-size: 0.9rem;
        }

        .forgot-link:hover {
          text-decoration: underline;
        }

        .login-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #4299e1, #2b6cb0);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(66, 153, 225, 0.3);
        }

        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        .login-footer {
          text-align: center;
          margin-top: 25px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
        }

        .login-footer a {
          color: #4299e1;
          text-decoration: none;
          font-weight: 600;
        }

        .login-footer a:hover {
          text-decoration: underline;
        }

        .demo-credentials {
          margin-top: 20px;
          padding: 15px;
          background: #f7fafc;
          border-radius: 10px;
          font-size: 0.85rem;
        }

        .demo-credentials p {
          font-weight: 600;
          margin-bottom: 10px;
        }

        .demo-box {
          display: flex;
          justify-content: space-between;
          gap: 10px;
        }

        @media (max-width: 768px) {
          .login-card {
            padding: 30px 20px;
          }
          
          .demo-box {
            flex-direction: column;
            gap: 5px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;