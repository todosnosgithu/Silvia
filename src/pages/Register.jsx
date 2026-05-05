// Página Registro - Criação de nova conta de usuário
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    nome: '', 
    email: '', 
    telefone: '', 
    senha: '', 
    confirmarSenha: '', 
    termos: false 
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome completo é obrigatório';
    } else if (formData.nome.trim().length < 3) {
      newErrors.nome = 'Nome deve ter pelo menos 3 caracteres';
    }
    
    if (!formData.email) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    
    if (!formData.telefone) {
      newErrors.telefone = 'Telefone é obrigatório';
    }
    
    if (!formData.senha) {
      newErrors.senha = 'Senha é obrigatória';
    } else if (formData.senha.length < 6) {
      newErrors.senha = 'Senha deve ter pelo menos 6 caracteres';
    } else if (!/(?=.*[A-Z])(?=.*[0-9])/.test(formData.senha)) {
      newErrors.senha = 'Senha deve conter pelo menos uma letra maiúscula e um número';
    }
    
    if (formData.senha !== formData.confirmarSenha) {
      newErrors.confirmarSenha = 'As senhas não coincidem';
    }
    
    if (!formData.termos) {
      newErrors.termos = 'Você deve aceitar os termos de uso';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) { 
      setErrors(validationErrors); 
      return; 
    }
    
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem('auth_token', 'mock_token_new_user');
      localStorage.setItem('user_name', formData.nome.split(' ')[0]);
      localStorage.setItem('user_role', 'user');
      navigate('/');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-card">
          <div className="register-header">
            <div className="register-logo">
              <i className="ri-computer-line"></i>
            </div>
            <h1>Criar Conta</h1>
            <p>Cadastre-se para acessar nossa plataforma</p>
          </div>

          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nome">
                  <i className="ri-user-line"></i> Nome Completo
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Digite seu nome completo"
                  className={errors.nome ? 'error' : ''}
                />
                {errors.nome && <span className="error-message">{errors.nome}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="telefone">
                  <i className="ri-phone-line"></i> Telefone
                </label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  placeholder="+244 923 456 789"
                  className={errors.telefone ? 'error' : ''}
                />
                {errors.telefone && <span className="error-message">{errors.telefone}</span>}
              </div>
            </div>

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

            <div className="form-row">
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
                  placeholder="Mínimo 6 caracteres"
                  className={errors.senha ? 'error' : ''}
                />
                {errors.senha && <span className="error-message">{errors.senha}</span>}
                <small className="form-hint">A senha deve conter pelo menos uma letra maiúscula e um número</small>
              </div>

              <div className="form-group">
                <label htmlFor="confirmarSenha">
                  <i className="ri-lock-line"></i> Confirmar Senha
                </label>
                <input
                  type="password"
                  id="confirmarSenha"
                  name="confirmarSenha"
                  value={formData.confirmarSenha}
                  onChange={handleChange}
                  placeholder="Digite a senha novamente"
                  className={errors.confirmarSenha ? 'error' : ''}
                />
                {errors.confirmarSenha && <span className="error-message">{errors.confirmarSenha}</span>}
              </div>
            </div>

            <div className="form-group termos-group">
              <label className="checkbox-label">
                <input type="checkbox" name="termos" checked={formData.termos} onChange={handleChange} />
                <span>
                  Li e aceito os <Link to="/termos">Termos de Uso</Link> e a 
                  <Link to="/privacidade"> Política de Privacidade</Link>
                </span>
              </label>
              {errors.termos && <span className="error-message">{errors.termos}</span>}
            </div>

            <button type="submit" className="register-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <i className="ri-loader-4-line spinning"></i> Criando conta...
                </>
              ) : (
                <>
                  <i className="ri-user-add-line"></i> Criar Conta
                </>
              )}
            </button>
          </form>

          <div className="register-footer">
            <p>
              Já tem uma conta? <Link to="/login">Faça login</Link>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .register-page {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 40px 20px;
        }

        .register-container {
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
        }

        .register-card {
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

        .register-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .register-logo {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #48bb78, #38a169);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }

        .register-logo i {
          font-size: 35px;
          color: white;
        }

        .register-header h1 {
          font-size: 1.8rem;
          color: #2d3748;
          margin-bottom: 10px;
        }

        .register-header p {
          color: #718096;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          color: #2d3748;
          font-weight: 500;
        }

        .form-group input {
          width: 100%;
          padding: 12px 15px;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus {
          outline: none;
          border-color: #48bb78;
          box-shadow: 0 0 0 3px rgba(72, 187, 120, 0.1);
        }

        .form-group input.error {
          border-color: #e53e3e;
        }

        .error-message {
          color: #e53e3e;
          font-size: 0.85rem;
          margin-top: 5px;
          display: block;
        }

        .form-hint {
          color: #a0aec0;
          font-size: 0.75rem;
          margin-top: 5px;
          display: block;
        }

        .termos-group {
          margin: 20px 0;
        }

        .checkbox-label {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          cursor: pointer;
        }

        .checkbox-label input {
          width: auto;
          margin-top: 3px;
        }

        .checkbox-label a {
          color: #4299e1;
          text-decoration: none;
        }

        .checkbox-label a:hover {
          text-decoration: underline;
        }

        .register-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #48bb78, #38a169);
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

        .register-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(72, 187, 120, 0.3);
        }

        .register-btn:disabled {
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

        .register-footer {
          text-align: center;
          margin-top: 25px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
        }

        .register-footer a {
          color: #4299e1;
          text-decoration: none;
          font-weight: 600;
        }

        .register-footer a:hover {
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .register-card {
            padding: 30px 20px;
          }
          
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;