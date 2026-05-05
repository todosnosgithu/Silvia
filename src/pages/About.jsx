// Página Sobre - Informações institucionais, equipe, missão, visão e valores
import React, { useState, useEffect } from 'react';
import Modal from '../components/Common/Modal';
import Carousel from '../components/Common/Carousel';

const About = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [equipe, setEquipe] = useState([]);

  // Dados da equipe (simulando CMS)
  useEffect(() => {
    const equipeData = [
      {
        id: 1,
        nome: 'J.D',
        cargo: 'CEO & Fundador',
        bio: 'Especialista em transformação digital com mais de 15 anos de experiência no mercado angolano.',
        foto: 'https://images.',
        redesSociais: {
          linkedin: 'https://linkedin.com/in/joaosilva',
          email: 'joao@jdtecnologia.ao'
        },
        galeria: [
          'https://images.'
        ]
      },
      {
        id: 2,
        nome: 'Maria Santos',
        cargo: 'Diretora de Tecnologia',
        bio: 'Arquiteta de soluções cloud e especialista em cibersegurança.',
        foto: 'https://images.',
        redesSociais: {
          linkedin: 'https://linkedin.com/in/mariasantos',
          email: 'maria@jdtecnologia.ao'
        },
        galeria: [
          'https://images.'
          
        ]
      },
      {
        id: 3,
        nome: 'Helmer Capasola',
        cargo: 'Lead Developer',
        bio: 'Desenvolvedor full-stack especializado em React, Node.js e arquitetura de microsserviços.',
        foto: 'https://images.',
        redesSociais: {
          linkedin: 'https://linkedin.com/in/carlosmendes',
          github: 'https://github.com/carlosmendes',
          email: 'carlos@jdtecnologia.ao'
        },
        galeria: [
          'https://images.',
        ]
      }
    ];
    setEquipe(equipeData);
  }, []);

  const mvv = [
    {
      titulo: 'Missão',
      descricao: 'Fornecer soluções tecnológicas inovadoras que impulsionem o crescimento e a transformação digital das empresas em Angola.',
      icone: 'ri-rocket-line',
      cor: '#4299e1'
    },
    {
      titulo: 'Visão',
      descricao: 'Ser referência em tecnologia e inovação em Angola, reconhecida pela excelência e impacto positivo nos negócios.',
      icone: 'ri-eye-line',
      cor: '#48bb78'
    },
    {
      titulo: 'Valores',
      descricao: 'Inovação, integridade, excelência, colaboração e compromisso com o cliente e a sociedade angolana.',
      icone: 'ri-heart-line',
      cor: '#ed8936'
    }
  ];

  const historySlides = [
    { id: 1, image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop', title: 'Fundação', description: 'JD Tecnologia nasce em Luanda' },
    { id: 2, image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop', title: 'Expansão', description: 'Abertura de novo escritório' },
    { id: 3, image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop', title: 'Inovação', description: 'Lançamento de novos serviços' },
    { id: 4, image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop', title: 'Liderança', description: 'Referência em TI em Angola' }
  ];

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1>Sobre a Empresa</h1>
          <p>
            A JD Tecnologia é uma empresa angolana especializada em soluções de Tecnologia da Informação,
            comprometida com a inovação, segurança e excelência no atendimento.
          </p>
        </div>
      </section>

      <section className="institutional-section">
        <div className="container">
          <div className="institutional-content">
            <div className="institutional-text">
              <h2>Transformando ideias em realidade digital</h2>
              <p>
                Fundada em 2010, a JD Tecnologia nasceu com o propósito de levar inovação e tecnologia
                de ponta para empresas em Angola. Ao longo dos anos, construímos uma reputação sólida
                baseada na qualidade dos nossos serviços e na satisfação dos nossos clientes.
              </p>
              <p>
                Nossa equipe é composta por profissionais altamente qualificados e apaixonados por
                tecnologia, sempre atualizados com as últimas tendências do mercado global para
                oferecer as melhores soluções adaptadas à realidade angolana.
              </p>
              <p>
                Acreditamos que a tecnologia é uma ferramenta poderosa para transformar negócios e
                melhorar vidas. Por isso, dedicamo-nos a criar soluções que realmente fazem a diferença.
              </p>
            </div>
            <div className="institutional-image">
              <div className="image-wrapper">
                <i className="ri-team-line"></i>
                <div className="floating-elements">
                  <div className="float-icon"><i className="ri-computer-line"></i></div>
                  <div className="float-icon"><i className="ri-shield-check-line"></i></div>
                  <div className="float-icon"><i className="ri-cloud-line"></i></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mvv-section">
        <div className="container">
          <h2 className="section-title">Missão, Visão e Valores</h2>
          <div className="mvv-grid">
            {mvv.map((item, index) => (
              <div key={index} className="mvv-card">
                <div className="mvv-icon" style={{ backgroundColor: item.cor }}>
                  <i className={item.icone}></i>
                </div>
                <h3>{item.titulo}</h3>
                <p>{item.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="history-section">
        <div className="container">
          <div className="history-content">
            <div className="history-text">
              <h2>Nossa História</h2>
              <p>
                A JD Tecnologia iniciou suas atividades em um pequeno escritório em Luanda, com uma
                equipe de 5 profissionais visionários. Hoje, somos referência no mercado angolano de TI,
                atendendo empresas de diversos setores.
              </p>
              <p>
                Nossa jornada é marcada por marcos importantes: a expansão para novas instalações em 2015,
                o lançamento de nossa plataforma de cloud computing em 2018, e o reconhecimento como uma
                das melhores empresas de tecnologia de Angola em 2022.
              </p>
              <p>
                Continuamos evoluindo e inovando, sempre com o compromisso de oferecer o melhor em
                tecnologia para nossos clientes e parceiros.
              </p>
            </div>
            <div className="history-carousel">
              <Carousel slides={historySlides} autoPlay={true} interval={4000} />
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Nossa Equipe</h2>
          <div className="team-grid">
            {equipe.map((membro) => (
              <div key={membro.id} className="team-card" onClick={() => setSelectedMember(membro)}>
                <div className="team-photo">
                  <img src={membro.foto} alt={membro.nome} />
                  <div className="team-overlay">
                    <i className="ri-eye-line"></i>
                    <span>Ver detalhes</span>
                  </div>
                </div>
                <h3>{membro.nome}</h3>
                <p>{membro.cargo}</p>
                <div className="team-social">
                  {membro.redesSociais.linkedin && (
                    <a href={membro.redesSociais.linkedin} target="_blank" rel="noopener noreferrer">
                      <i className="ri-linkedin-line"></i>
                    </a>
                  )}
                  {membro.redesSociais.github && (
                    <a href={membro.redesSociais.github} target="_blank" rel="noopener noreferrer">
                      <i className="ri-github-line"></i>
                    </a>
                  )}
                  {membro.redesSociais.email && (
                    <a href={`mailto:${membro.redesSociais.email}`}>
                      <i className="ri-mail-line"></i>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={!!selectedMember}
        onClose={() => setSelectedMember(null)}
        title={selectedMember?.nome}
        size="large"
      >
        {selectedMember && (
          <div className="team-modal-content">
            <div className="modal-gallery">
              <Carousel 
                slides={selectedMember.galeria.map((img, idx) => ({
                  id: idx,
                  image: img,
                  title: `${selectedMember.nome} - Foto ${idx + 1}`,
                  description: ''
                }))}
                autoPlay={true}
                interval={3000}
              />
            </div>
            <div className="modal-info">
              <p className="modal-cargo">{selectedMember.cargo}</p>
              <p className="modal-bio">{selectedMember.bio}</p>
              <div className="modal-social">
                {selectedMember.redesSociais.linkedin && (
                  <a href={selectedMember.redesSociais.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="ri-linkedin-line"></i> LinkedIn
                  </a>
                )}
                {selectedMember.redesSociais.github && (
                  <a href={selectedMember.redesSociais.github} target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="ri-github-line"></i> GitHub
                  </a>
                )}
                {selectedMember.redesSociais.email && (
                  <a href={`mailto:${selectedMember.redesSociais.email}`} className="social-link">
                    <i className="ri-mail-line"></i> Email
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <style jsx="true">{`
        .about-hero {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 120px 0 60px;
          color: white;
          text-align: center;
        }

        .about-hero h1 {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .about-hero p {
          font-size: 1.2rem;
          max-width: 800px;
          margin: 0 auto;
          opacity: 0.9;
        }

        .institutional-section {
          padding: 80px 0;
          background: white;
        }

        .institutional-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .institutional-text h2 {
          font-size: 2rem;
          color: #2d3748;
          margin-bottom: 20px;
        }

        .institutional-text p {
          color: #4a5568;
          line-height: 1.8;
          margin-bottom: 15px;
        }

        .institutional-image {
          position: relative;
        }

        .image-wrapper {
          background: linear-gradient(135deg, #4299e1, #2b6cb0);
          border-radius: 20px;
          padding: 40px;
          text-align: center;
          position: relative;
          min-height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-wrapper i {
          font-size: 120px;
          color: white;
          opacity: 0.5;
        }

        .floating-elements {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        .float-icon {
          position: absolute;
          width: 60px;
          height: 60px;
          background: white;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          color: #4299e1;
          animation: float 3s ease-in-out infinite;
        }

        .float-icon:nth-child(1) {
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }

        .float-icon:nth-child(2) {
          bottom: 20%;
          right: 15%;
          animation-delay: 0.5s;
        }

        .float-icon:nth-child(3) {
          top: 40%;
          right: 20%;
          animation-delay: 1s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        .mvv-section {
          padding: 80px 0;
          background: #f7fafc;
        }

        .mvv-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }

        .mvv-card {
          background: white;
          padding: 30px;
          border-radius: 15px;
          text-align: center;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease;
        }

        .mvv-card:hover {
          transform: translateY(-5px);
        }

        .mvv-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          color: white;
        }

        .mvv-card h3 {
          font-size: 1.5rem;
          margin-bottom: 15px;
          color: #2d3748;
        }

        .mvv-card p {
          color: #718096;
          line-height: 1.6;
        }

        .history-section {
          padding: 80px 0;
          background: white;
        }

        .history-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .history-text h2 {
          font-size: 2rem;
          color: #2d3748;
          margin-bottom: 20px;
        }

        .history-text p {
          color: #4a5568;
          line-height: 1.8;
          margin-bottom: 15px;
        }

        .team-section {
          padding: 80px 0;
          background: #f7fafc;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }

        .team-card {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          cursor: pointer;
          text-align: center;
          padding-bottom: 20px;
        }

        .team-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .team-photo {
          position: relative;
          overflow: hidden;
        }

        .team-photo img {
          width: 100%;
          height: 300px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .team-card:hover .team-photo img {
          transform: scale(1.1);
        }

        .team-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(66, 153, 225, 0.9);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          opacity: 0;
          transition: opacity 0.3s ease;
          color: white;
        }

        .team-card:hover .team-overlay {
          opacity: 1;
        }

        .team-overlay i {
          font-size: 40px;
        }

        .team-card h3 {
          margin: 15px 0 5px;
          color: #2d3748;
        }

        .team-card p {
          color: #718096;
          margin-bottom: 15px;
        }

        .team-social {
          display: flex;
          justify-content: center;
          gap: 15px;
        }

        .team-social a {
          color: #4299e1;
          font-size: 20px;
          transition: color 0.3s ease;
        }

        .team-social a:hover {
          color: #2b6cb0;
        }

        .team-modal-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }

        .modal-info {
          padding: 20px;
        }

        .modal-cargo {
          font-size: 1.2rem;
          color: #4299e1;
          font-weight: 600;
          margin-bottom: 15px;
        }

        .modal-bio {
          color: #4a5568;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .modal-social {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .social-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: #edf2f7;
          border-radius: 20px;
          color: #2d3748;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: #4299e1;
          color: white;
        }

        @media (max-width: 768px) {
          .about-hero h1 {
            font-size: 2rem;
          }
          
          .institutional-content,
          .history-content,
          .team-modal-content {
            grid-template-columns: 1fr;
          }
          
          .team-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default About;