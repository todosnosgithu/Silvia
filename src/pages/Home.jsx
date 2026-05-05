// Página Inicial - Landing page com seções principais e destaques
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Carousel from '../components/Common/Carousel';

const Home = () => {
  const [destaques, setDestaques] = useState([]);
  
  // Dados dos destaques (gerenciáveis via CMS no futuro)
  useEffect(() => {
    const destaquesData = [
      {
        id: 1,
        titulo: 'Desenvolvimento Web',
        descricao: 'Criamos sites e aplicações web modernas, responsivas e otimizadas para SEO.',
        icone: 'ri-code-box-line',
        cor: '#4299e1'
      },
      {
        id: 2,
        titulo: 'Segurança da Informação',
        descricao: 'Proteção avançada contra ameaças cibernéticas e segurança de dados.',
        icone: 'ri-shield-check-line',
        cor: '#48bb78'
      },
      {
        id: 3,
        titulo: 'Cloud Computing',
        descricao: 'Soluções em nuvem escaláveis e de alta disponibilidade para sua empresa.',
        icone: 'ri-cloud-line',
        cor: '#ed8936'
      }
    ];
    setDestaques(destaquesData);
  }, []);

  // Slides para o carrossel opcional
  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=600&fit=crop',
      title: 'Transformação Digital',
      description: 'Soluções inovadoras para o futuro da sua empresa'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&h=600&fit=crop',
      title: 'Segurança em Primeiro Lugar',
      description: 'Proteção avançada para seus dados e sistemas'
    }
  ];

  return (
    <div className="home-page">
      {/* Carrossel opcional */}
      <Carousel slides={slides} autoPlay={true} interval={5000} />

      {/* Seção Hero Principal */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Soluções em <span className="highlight">Tecnologia da Informação</span>
              </h1>
              <p className="hero-subtitle">
                Inovação, segurança e excelência para impulsionar seu negócio no mercado digital angolano
              </p>
              <div className="hero-buttons">
                <Link to="/sobre" className="btn btn-primary">
                  <i className="ri-information-line"></i>
                  Saiba Mais
                </Link>
                <Link to="/servicos" className="btn btn-secondary">
                  <i className="ri-service-line"></i>
                  Nossos Serviços
                </Link>
              </div>
            </div>
            <div className="hero-illustration">
              <div className="tech-elements">
                <div className="tech-icon computer">
                  <i className="ri-computer-line"></i>
                </div>
                <div className="tech-icon server">
                  <i className="ri-database-2-line"></i>
                </div>
                <div className="tech-icon network">
                  <i className="ri-wifi-line"></i>
                </div>
                <div className="tech-icon security">
                  <i className="ri-lock-password-line"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Destaques/Serviços */}
      <section className="destaques-section">
        <div className="container">
          <h2 className="section-title">Nossos Diferenciais</h2>
          <div className="destaques-grid">
            {destaques.map((destaque) => (
              <div key={destaque.id} className="destaque-card">
                <div className="card-icon" style={{ backgroundColor: destaque.cor }}>
                  <i className={destaque.icone}></i>
                </div>
                <h3>{destaque.titulo}</h3>
                <p>{destaque.descricao}</p>
                <Link to="/servicos" className="card-link">
                  Saiba mais <i className="ri-arrow-right-line"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Estatísticas */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">150+</div>
              <div className="stat-label">Projetos Entregues</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Clientes Satisfeitos</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Suporte Técnico</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Comprometimento</div>
            </div>
          </div>
        </div>
      </section>

      <style jsx="true">{`
        .hero-section {
          padding: 120px 0 80px;
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .hero-title {
          font-size: 3.5rem;
          color: #1a202c;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .highlight {
          color: #4299e1;
          position: relative;
        }

        .hero-subtitle {
          font-size: 1.2rem;
          color: #4a5568;
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
        }

        .btn {
          padding: 12px 30px;
          border-radius: 30px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .btn-primary {
          background: linear-gradient(135deg, #4299e1, #2b6cb0);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(66, 153, 225, 0.3);
        }

        .btn-secondary {
          background: transparent;
          color: #4299e1;
          border: 2px solid #4299e1;
        }

        .btn-secondary:hover {
          background: #4299e1;
          color: white;
        }

        .hero-illustration {
          position: relative;
          height: 400px;
        }

        .tech-elements {
          position: relative;
          height: 100%;
        }

        .tech-icon {
          position: absolute;
          width: 80px;
          height: 80px;
          background: white;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          animation: float 3s ease-in-out infinite;
        }

        .computer {
          top: 20%;
          left: 10%;
          color: #4299e1;
          animation-delay: 0s;
        }

        .server {
          top: 50%;
          right: 15%;
          color: #48bb78;
          animation-delay: 0.5s;
        }

        .network {
          bottom: 20%;
          left: 30%;
          color: #ed8936;
          animation-delay: 1s;
        }

        .security {
          top: 30%;
          right: 30%;
          color: #e53e3e;
          animation-delay: 1.5s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .destaques-section {
          padding: 80px 0;
          background: white;
        }

        .destaques-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }

        .destaque-card {
          background: white;
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          text-align: center;
        }

        .destaque-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .card-icon {
          width: 70px;
          height: 70px;
          margin: 0 auto 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          color: white;
        }

        .destaque-card h3 {
          font-size: 1.5rem;
          margin-bottom: 15px;
          color: #2d3748;
        }

        .destaque-card p {
          color: #718096;
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .card-link {
          color: #4299e1;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .stats-section {
          background: linear-gradient(135deg, #2b6cb0, #4299e1);
          padding: 60px 0;
          color: white;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          text-align: center;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .stat-label {
          font-size: 1.1rem;
          opacity: 0.9;
        }

        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .hero-title {
            font-size: 2rem;
          }
          
          .hero-buttons {
            justify-content: center;
          }
          
          .hero-illustration {
            display: none;
          }
          
          .destaques-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;