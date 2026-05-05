// Componente Header - Navegação principal da aplicação
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const name = localStorage.getItem('user_name');
    if (token && name) {
      setIsAuthenticated(true);
      setUserName(name);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_name');
    setIsAuthenticated(false);
    setUserName('');
    navigate('/');
  };

  // Links de navegação do site (para Angola - AO) - incluindo Galeria
  const navLinks = [
    { path: '/', label: 'Início', icon: 'ri-home-line' },
    { path: '/sobre', label: 'Sobre', icon: 'ri-information-line' },
    { path: '/servicos', label: 'Serviços', icon: 'ri-service-line' },
    { path: '/portfolio', label: 'Portfólio', icon: 'ri-briefcase-line' },
    { path: '/galeria', label: 'Galeria', icon: 'ri-image-line' },
    { path: '/blog', label: 'Blog', icon: 'ri-article-line' },
    { path: '/recrutamento', label: 'Carreiras', icon: 'ri-user-search-line' },
    { path: '/contato', label: 'Contato', icon: 'ri-customer-service-line' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <i className="ri-computer-line"></i>
            </div>
            <div className="logo-text">
              <span className="logo-jd">JD</span>
              <span className="logo-sub">Tecnologia & Serviço</span>
            </div>
          </Link>

          <nav className="nav-menu">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className="nav-link">
                <i className={link.icon}></i>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="auth-area">
            {isAuthenticated ? (
              <div className="user-menu">
                <i className="ri-user-circle-line"></i>
                <span>Olá, {userName}</span>
                <button onClick={handleLogout} className="logout-btn">
                  <i className="ri-logout-box-line"></i>
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn-login">
                  <i className="ri-login-circle-line"></i> Login
                </Link>
                <Link to="/registro" className="btn-register">
                  <i className="ri-user-add-line"></i> Criar Conta
                </Link>
              </div>
            )}
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'}></i>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-menu">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className={link.icon}></i>
                <span>{link.label}</span>
              </Link>
            ))}
            {!isAuthenticated && (
              <>
                <Link to="/login" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  <i className="ri-login-circle-line"></i> Login
                </Link>
                <Link to="/registro" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  <i className="ri-user-add-line"></i> Criar Conta
                </Link>
              </>
            )}
          </div>
        )}
      </div>

      <style jsx="true">{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          background: transparent;
          padding: 20px 0;
        }

        .header.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
          padding: 12px 0;
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .logo-icon {
          width: 45px;
          height: 45px;
          background: linear-gradient(135deg, #4299e1, #2b6cb0);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-icon i {
          font-size: 24px;
          color: white;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .logo-jd {
          font-size: 24px;
          font-weight: bold;
          color: #2b6cb0;
          line-height: 1;
        }

        .logo-sub {
          font-size: 10px;
          color: #718096;
          letter-spacing: 1px;
        }

        .nav-menu {
          display: flex;
          gap: 32px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #4a5568;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .nav-link:hover {
          color: #4299e1;
        }

        .nav-link i {
          font-size: 18px;
        }

        .auth-buttons {
          display: flex;
          gap: 16px;
        }

        .btn-login, .btn-register {
          padding: 8px 20px;
          border-radius: 25px;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .btn-login {
          background: transparent;
          border: 2px solid #4299e1;
          color: #4299e1;
        }

        .btn-login:hover {
          background: #4299e1;
          color: white;
        }

        .btn-register {
          background: linear-gradient(135deg, #4299e1, #2b6cb0);
          color: white;
        }

        .btn-register:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(66, 153, 225, 0.3);
        }

        .user-menu {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #edf2f7;
          padding: 8px 16px;
          border-radius: 30px;
        }

        .user-menu i {
          font-size: 20px;
          color: #4299e1;
        }

        .logout-btn {
          background: none;
          color: #e53e3e;
          font-size: 18px;
          padding: 0;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          font-size: 28px;
          color: #4a5568;
        }

        .mobile-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          padding: 20px;
          flex-direction: column;
          gap: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        @media (max-width: 968px) {
          .nav-menu, .auth-area {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .mobile-menu {
            display: flex;
          }
          
          .mobile-nav-link {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            color: #4a5568;
            text-decoration: none;
            border-radius: 8px;
            transition: background 0.3s ease;
          }
          
          .mobile-nav-link:hover {
            background: #edf2f7;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;