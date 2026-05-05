// Página Recrutamento - Listagem de vagas e formulário de candidatura
import React, { useState, useEffect } from 'react';
import Modal from '../components/Common/Modal';
import ApplicationForm from '../components/Forms/ApplicationForm';

const Recruitment = () => {
  const [vagas, setVagas] = useState([]);
  const [selectedVaga, setSelectedVaga] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    const vagasData = [
      { id: 1, titulo: 'Desenvolvedor Full Stack Pleno', descricao: 'Desenvolvimento de aplicações web completas, integrando front-end e back-end com tecnologias modernas.', requisitos: ['React.js ou Vue.js', 'Node.js ou PHP/Laravel', 'Banco de dados SQL', 'API RESTful', 'Git'], beneficios: ['Salário competitivo', 'Vale alimentação', 'Horário flexível', 'Home office parcial'], tipo: 'CLT', local: 'Luanda (Híbrido)', dataPublicacao: '2024-01-15' },
      { id: 2, titulo: 'Especialista em Cibersegurança', descricao: 'Implementação e manutenção de políticas de segurança, análise de vulnerabilidades e resposta a incidentes.', requisitos: ['Firewalls e IDS/IPS', 'Pentest', 'Certificações na área (diferencial)', 'Inglês avançado'], beneficios: ['Salário compatível', 'Bônus por desempenho', 'Treinamentos certificados'], tipo: 'CLT', local: 'Luanda (Presencial)', dataPublicacao: '2024-01-10' },
      { id: 3, titulo: 'UX/UI Designer', descricao: 'Criação de interfaces e experiências digitais centradas no usuário para web e mobile.', requisitos: ['Portfólio de projetos', 'Figma ou Adobe XD', 'Design system', 'Pesquisa com usuários'], beneficios: ['Salário competitivo', 'Equipamento fornecido', 'Ambiente criativo', 'Horário flexível'], tipo: 'PJ', local: 'Remoto', dataPublicacao: '2024-01-05' }
    ];
    setVagas(vagasData);
  }, []);

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('pt-AO');

  return (
    <div className="recruitment-page">
      <section className="recruitment-hero"><div className="container"><h1>Carreiras na JD Tecnologia</h1><p>Faça parte da equipe que está transformando a tecnologia em Angola</p></div></section>
      <section className="culture-section"><div className="container"><h2 className="section-title">Cultura e Benefícios</h2><div className="culture-grid"><div className="culture-card"><i className="ri-team-line"></i><h3>Trabalho em Equipe</h3><p>Ambiente colaborativo onde todos contribuem para o sucesso coletivo</p></div><div className="culture-card"><i className="ri-lightbulb-line"></i><h3>Inovação</h3><p>Espaço para novas ideias e aprendizado contínuo</p></div><div className="culture-card"><i className="ri-bar-chart-2-line"></i><h3>Crescimento</h3><p>Oportunidades reais de desenvolvimento profissional</p></div><div className="culture-card"><i className="ri-heart-line"></i><h3>Bem-estar</h3><p>Cuidamos da saúde física e mental dos nossos colaboradores</p></div></div><div className="benefits-list"><h3>Nossos Benefícios</h3><div className="benefits-grid"><span><i className="ri-check-line"></i> Plano de Saúde</span><span><i className="ri-check-line"></i> Vale Alimentação</span><span><i className="ri-check-line"></i> Vale Transporte</span><span><i className="ri-check-line"></i> Seguro de Vida</span><span><i className="ri-check-line"></i> Gympass</span><span><i className="ri-check-line"></i> Home Office</span><span><i className="ri-check-line"></i> Horário Flexível</span><span><i className="ri-check-line"></i> Treinamentos</span></div></div></div></section>
      <section className="vagas-section"><div className="container"><h2 className="section-title">Vagas Disponíveis</h2><div className="vagas-list">{vagas.map(vaga => (<div key={vaga.id} className="vaga-card"><div className="vaga-header"><h3>{vaga.titulo}</h3><span className="vaga-type">{vaga.tipo}</span></div><p className="vaga-description">{vaga.descricao}</p><div className="vaga-meta"><span><i className="ri-map-pin-line"></i> {vaga.local}</span><span><i className="ri-calendar-line"></i> Publicada em {formatDate(vaga.dataPublicacao)}</span></div><button className="view-details-btn" onClick={() => setSelectedVaga(vaga)}>Ver detalhes</button></div>))}</div></div></section>
      <Modal isOpen={!!selectedVaga} onClose={() => setSelectedVaga(null)} title={selectedVaga?.titulo} size="large">{selectedVaga && (<div className="vaga-details"><p>{selectedVaga.descricao}</p><h3>Requisitos:</h3><ul>{selectedVaga.requisitos.map((req, idx) => (<li key={idx}><i className="ri-check-line"></i> {req}</li>))}</ul><h3>Benefícios:</h3><ul>{selectedVaga.beneficios.map((ben, idx) => (<li key={idx}><i className="ri-star-line"></i> {ben}</li>))}</ul><div className="vaga-footer"><span><i className="ri-map-pin-line"></i> {selectedVaga.local}</span><span>{selectedVaga.tipo}</span></div><button className="apply-btn" onClick={() => { setShowApplicationForm(true); setSelectedVaga(null); }}><i className="ri-send-plane-line"></i> Candidatar-se</button></div>)}</Modal>
      <Modal isOpen={showApplicationForm} onClose={() => setShowApplicationForm(false)} title="Formulário de Candidatura" size="large"><ApplicationForm jobId={selectedVaga?.id} jobTitle={selectedVaga?.titulo} onSuccess={() => setShowApplicationForm(false)} onClose={() => setShowApplicationForm(false)} /></Modal>
      <style jsx="true">{`
        .recruitment-hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 100px 0 60px; color: white; text-align: center; }
        .recruitment-hero h1 { font-size: 3rem; margin-bottom: 20px; }
        .culture-section { padding: 80px 0; background: white; }
        .culture-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-bottom: 60px; }
        .culture-card { text-align: center; padding: 30px; background: #f7fafc; border-radius: 15px; transition: all 0.3s ease; }
        .culture-card:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .culture-card i { font-size: 48px; color: #4299e1; margin-bottom: 20px; }
        .benefits-list { background: #f7fafc; padding: 40px; border-radius: 20px; text-align: center; }
        .benefits-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px; }
        .benefits-grid span { display: flex; align-items: center; gap: 8px; color: #4a5568; }
        .benefits-grid span i { color: #48bb78; }
        .vagas-section { padding: 80px 0; background: #f7fafc; }
        .vagas-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 30px; }
        .vaga-card { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 5px 20px rgba(0,0,0,0.08); transition: all 0.3s ease; }
        .vaga-card:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(0,0,0,0.15); }
        .vaga-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
        .vaga-header h3 { font-size: 1.3rem; color: #2d3748; }
        .vaga-type { background: #ebf8ff; color: #4299e1; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; }
        .vaga-description { color: #718096; margin-bottom: 15px; line-height: 1.6; }
        .vaga-meta { display: flex; gap: 20px; margin-bottom: 20px; font-size: 0.85rem; color: #a0aec0; }
        .view-details-btn { width: 100%; padding: 10px; background: transparent; border: 2px solid #4299e1; color: #4299e1; border-radius: 8px; font-weight: 600; transition: all 0.3s ease; }
        .view-details-btn:hover { background: #4299e1; color: white; }
        .vaga-details { max-height: 500px; overflow-y: auto; }
        .vaga-details ul { list-style: none; margin-bottom: 20px; }
        .vaga-details li { margin-bottom: 8px; display: flex; align-items: center; gap: 8px; }
        .vaga-details li i { color: #48bb78; }
        .vaga-footer { display: flex; justify-content: space-between; margin: 20px 0; padding: 15px; background: #f7fafc; border-radius: 10px; }
        .apply-btn { width: 100%; padding: 14px; background: linear-gradient(135deg, #4299e1, #2b6cb0); color: white; border: none; border-radius: 10px; font-size: 1rem; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; }
        @media (max-width: 768px) { .recruitment-hero h1 { font-size: 2rem; } .vagas-list { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
};

export default Recruitment;