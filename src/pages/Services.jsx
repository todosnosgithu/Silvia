// Página Serviços - Listagem de serviços oferecidos pela empresa
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const [servicos, setServicos] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const servicosData = [
      {
        id: 1,
        titulo: 'Desenvolvimento Web',
        descricao: 'Criamos sites institucionais, e-commerces, portais e aplicações web modernas, responsivas e otimizadas para SEO.',
        descricaoCompleta: 'Nossos projetos web são desenvolvidos com foco em performance, segurança e experiência do usuário. Trabalhamos com metodologias ágeis para entregar soluções que atendem exatamente às necessidades do seu negócio.',
        icone: 'ri-code-box-line',
        cor: '#4299e1',
        features: ['Responsivo', 'Otimizado para SEO', 'Alta performance', 'Seguro'],
        preco: 'Sob consulta'
      },
      {
        id: 2,
        titulo: 'Aplicativos Móveis',
        descricao: 'Desenvolvemos aplicativos nativos e híbridos para iOS e Android, com interfaces intuitivas e alta performance.',
        descricaoCompleta: 'Criamos apps para os mais diversos segmentos: e-commerce, saúde, educação, finanças, entre outros. Utilizamos React Native e Flutter para garantir qualidade e eficiência.',
        icone: 'ri-smartphone-line',
        cor: '#48bb78',
        features: ['iOS e Android', 'UI/UX otimizado', 'Push notifications', 'Offline first'],
        preco: 'Sob consulta'
      },
      {
        id: 3,
        titulo: 'Cibersegurança',
        descricao: 'Proteção avançada contra ameaças cibernéticas, auditoria de segurança e conformidade com LGPD.',
        descricaoCompleta: 'Oferecemos soluções completas em segurança da informação: pentest, análise de vulnerabilidades, proteção contra DDoS, backup e recuperação de dados.',
        icone: 'ri-shield-check-line',
        cor: '#e53e3e',
        features: ['Pentest', 'Monitoramento 24/7', 'Backup automatizado', 'LGPD compliance'],
        preco: 'Sob consulta'
      },
      {
        id: 4,
        titulo: 'Análise de Dados',
        descricao: 'Transformamos dados em insights valiosos para tomada de decisão com dashboards interativos.',
        descricaoCompleta: 'Utilizamos ferramentas de Business Intelligence e ciência de dados para ajudar sua empresa a tomar decisões mais assertivas baseadas em dados reais.',
        icone: 'ri-bar-chart-2-line',
        cor: '#ed8936',
        features: ['Dashboards customizados', 'ETL', 'Machine Learning', 'Relatórios automáticos'],
        preco: 'Sob consulta'
      },
      {
        id: 5,
        titulo: 'Consultoria em TI',
        descricao: 'Ajudamos sua empresa a definir a melhor estratégia tecnológica para alcançar seus objetivos.',
        descricaoCompleta: 'Nossa equipe de consultores experientes avalia sua infraestrutura, processos e necessidades para propor soluções alinhadas ao seu negócio.',
        icone: 'ri-group-line',
        cor: '#9f7aea',
        features: ['Análise de infraestrutura', 'Planejamento estratégico', 'Gestão de projetos', 'Treinamento'],
        preco: 'Sob consulta'
      },
      {
        id: 6,
        titulo: 'Design UX/UI',
        descricao: 'Criamos experiências digitais memoráveis com interfaces bonitas, intuitivas e centradas no usuário.',
        descricaoCompleta: 'Nossos designers criam protótipos interativos, realizam testes de usabilidade e garantem que seu produto digital ofereça a melhor experiência possível.',
        icone: 'ri-palette-line',
        cor: '#f6ad55',
        features: ['Pesquisa com usuários', 'Wireframes', 'Protótipos', 'Testes de usabilidade'],
        preco: 'Sob consulta'
      }
    ];
    setServicos(servicosData);
  }, []);

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1>Nossos Serviços</h1>
          <p>Soluções tecnológicas completas para impulsionar seu negócio no mercado digital</p>
          <div className="hero-buttons">
            <Link to="/contato" className="btn btn-primary">
              <i className="ri-calculator-line"></i> Solicitar Orçamento
            </Link>
            <Link to="/portfolio" className="btn btn-secondary">
              <i className="ri-briefcase-line"></i> Ver Portfólio
            </Link>
          </div>
        </div>
      </section>

      <section className="services-illustration">
        <div className="container">
          <div className="illustration-content">
            <div className="tech-icons">
              <div className="tech-circle"><i className="ri-settings-4-line"></i></div>
              <div className="tech-circle"><i className="ri-window-line"></i></div>
              <div className="tech-circle"><i className="ri-cloud-line"></i></div>
            </div>
            <div className="diferenciais">
              <h3>Por que escolher a JD Tecnologia?</h3>
              <ul>
                <li><i className="ri-checkbox-circle-line"></i> Equipe especializada e certificada</li>
                <li><i className="ri-checkbox-circle-line"></i> Metodologias ágeis e modernas</li>
                <li><i className="ri-checkbox-circle-line"></i> Suporte técnico dedicado</li>
                <li><i className="ri-checkbox-circle-line"></i> Soluções personalizadas para Angola</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="services-list">
        <div className="container">
          <h2 className="section-title">O que oferecemos</h2>
          <div className="services-grid">
            {servicos.map((servico) => (
              <div key={servico.id} className="service-card" onClick={() => setSelectedService(servico)}>
                <div className="service-icon" style={{ backgroundColor: servico.cor }}>
                  <i className={servico.icone}></i>
                </div>
                <h3>{servico.titulo}</h3>
                <p>{servico.descricao}</p>
                <div className="service-features">
                  {servico.features.map((feature, idx) => (
                    <span key={idx} className="feature-tag">{feature}</span>
                  ))}
                </div>
                <button className="service-btn">Saiba mais <i className="ri-arrow-right-line"></i></button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedService && (
        <div className="service-modal" onClick={() => setSelectedService(null)}>
          <div className="service-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedService(null)}>
              <i className="ri-close-line"></i>
            </button>
            <div className="modal-icon" style={{ backgroundColor: selectedService.cor }}>
              <i className={selectedService.icone}></i>
            </div>
            <h2>{selectedService.titulo}</h2>
            <p className="modal-description">{selectedService.descricaoCompleta}</p>
            <div className="modal-features">
              <h3>Principais características:</h3>
              <ul>
                {selectedService.features.map((feature, idx) => (
                  <li key={idx}><i className="ri-check-line"></i> {feature}</li>
                ))}
              </ul>
            </div>
            <div className="modal-price">
              <span className="price-label">Investimento:</span>
              <span className="price-value">{selectedService.preco}</span>
            </div>
            <Link to="/contato" className="btn-primary-modal">Solicitar Orçamento</Link>
          </div>
        </div>
      )}

      <section className="process-section">
        <div className="container">
          <h2 className="section-title">Nosso Processo</h2>
          <div className="process-steps">
            <div className="step"><div className="step-number">01</div><div className="step-content"><h3>Descoberta</h3><p>Entendemos suas necessidades e objetivos</p></div></div>
            <div className="step"><div className="step-number">02</div><div className="step-content"><h3>Planejamento</h3><p>Criamos estratégia e cronograma</p></div></div>
            <div className="step"><div className="step-number">03</div><div className="step-content"><h3>Desenvolvimento</h3><p>Executamos com metodologias ágeis</p></div></div>
            <div className="step"><div className="step-number">04</div><div className="step-content"><h3>Entrega & Suporte</h3><p>Implementação e acompanhamento contínuo</p></div></div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Pronto para transformar seu negócio?</h2>
          <p>Entre em contato conosco e descubra como podemos ajudar</p>
          <Link to="/contato" className="btn btn-large"><i className="ri-customer-service-line"></i> Fale com um especialista</Link>
        </div>
      </section>

      <style jsx="true">{`
        .services-hero {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 120px 0 80px;
          color: white;
          text-align: center;
        }
        .services-hero h1 { font-size: 3rem; margin-bottom: 20px; }
        .services-hero p { font-size: 1.2rem; margin-bottom: 30px; max-width: 600px; margin-left: auto; margin-right: auto; }
        .hero-buttons { display: flex; gap: 20px; justify-content: center; }
        .btn { padding: 12px 30px; border-radius: 30px; font-weight: 600; text-decoration: none; transition: all 0.3s ease; display: inline-flex; align-items: center; gap: 10px; }
        .btn-primary { background: white; color: #667eea; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,0.2); }
        .btn-secondary { background: transparent; color: white; border: 2px solid white; }
        .btn-secondary:hover { background: white; color: #667eea; }
        .services-illustration { padding: 60px 0; background: white; }
        .illustration-content { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
        .tech-icons { display: flex; justify-content: center; gap: 30px; }
        .tech-circle { width: 100px; height: 100px; background: linear-gradient(135deg, #4299e1, #2b6cb0); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 40px; color: white; animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); } }
        .diferenciais h3 { font-size: 1.5rem; margin-bottom: 20px; color: #2d3748; }
        .diferenciais ul { list-style: none; }
        .diferenciais li { margin-bottom: 15px; display: flex; align-items: center; gap: 10px; color: #4a5568; }
        .diferenciais li i { color: #48bb78; font-size: 20px; }
        .services-list { padding: 80px 0; background: #f7fafc; }
        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; }
        .service-card { background: white; border-radius: 15px; padding: 30px; box-shadow: 0 5px 20px rgba(0,0,0,0.08); transition: all 0.3s ease; cursor: pointer; }
        .service-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.15); }
        .service-icon { width: 70px; height: 70px; border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 32px; color: white; margin-bottom: 20px; }
        .service-card h3 { font-size: 1.5rem; margin-bottom: 15px; color: #2d3748; }
        .service-card p { color: #718096; line-height: 1.6; margin-bottom: 20px; }
        .service-features { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
        .feature-tag { background: #edf2f7; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; color: #4a5568; }
        .service-btn { background: none; color: #4299e1; font-weight: 600; display: inline-flex; align-items: center; gap: 5px; padding: 0; }
        .service-modal { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 2000; }
        .service-modal-content { background: white; max-width: 600px; width: 90%; padding: 40px; border-radius: 20px; position: relative; animation: slideUp 0.3s ease; }
        @keyframes slideUp { from { transform: translateY(50px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .modal-close { position: absolute; top: 20px; right: 20px; background: none; font-size: 24px; color: #718096; }
        .modal-icon { width: 80px; height: 80px; border-radius: 20px; display: flex; align-items: center; justify-content: center; font-size: 40px; color: white; margin-bottom: 20px; }
        .modal-description { color: #4a5568; line-height: 1.6; margin-bottom: 20px; }
        .modal-features { margin-bottom: 20px; }
        .modal-features h3 { margin-bottom: 10px; color: #2d3748; }
        .modal-features ul { list-style: none; }
        .modal-features li { margin-bottom: 8px; display: flex; align-items: center; gap: 8px; color: #4a5568; }
        .modal-features li i { color: #48bb78; }
        .modal-price { margin-bottom: 20px; padding: 15px; background: #edf2f7; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; }
        .price-label { font-weight: 600; color: #4a5568; }
        .price-value { font-size: 1.2rem; font-weight: bold; color: #4299e1; }
        .btn-primary-modal { display: inline-block; width: 100%; padding: 12px; background: linear-gradient(135deg, #4299e1, #2b6cb0); color: white; text-align: center; text-decoration: none; border-radius: 10px; font-weight: 600; transition: all 0.3s ease; }
        .btn-primary-modal:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(66,153,225,0.3); }
        .process-section { padding: 80px 0; background: white; }
        .process-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; }
        .step { display: flex; gap: 20px; align-items: flex-start; }
        .step-number { width: 60px; height: 60px; background: linear-gradient(135deg, #4299e1, #2b6cb0); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; color: white; flex-shrink: 0; }
        .step-content h3 { margin-bottom: 10px; color: #2d3748; }
        .step-content p { color: #718096; }
        .cta-section { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 80px 0; text-align: center; color: white; }
        .cta-section h2 { font-size: 2rem; margin-bottom: 20px; }
        .cta-section p { margin-bottom: 30px; font-size: 1.1rem; }
        .btn-large { padding: 15px 40px; font-size: 1.1rem; background: white; color: #667eea; }
        @media (max-width: 768px) {
          .services-hero h1 { font-size: 2rem; }
          .illustration-content { grid-template-columns: 1fr; text-align: center; }
          .services-grid { grid-template-columns: 1fr; }
          .process-steps { grid-template-columns: 1fr; }
          .step { flex-direction: column; align-items: center; text-align: center; }
        }
      `}</style>
    </div>
  );
};

export default Services;