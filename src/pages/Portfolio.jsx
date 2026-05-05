// Página Portfólio - Listagem de projetos realizados
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Common/Modal';
import Carousel from '../components/Common/Carousel';

const Portfolio = () => {
  const [projetos, setProjetos] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('todos');

  useEffect(() => {
    const projetosData = [
      { id: 1, titulo: 'E-commerce TechStore', descricao: 'Plataforma de e-commerce completa para loja de tecnologia angolana.', descricaoCompleta: 'Desenvolvemos uma plataforma de e-commerce robusta e escalável para a TechStore.', cliente: 'TechStore Angola', data: '2023-12', tecnologias: ['React', 'Node.js', 'MongoDB'], imagens: ['https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop'], depoimentos: [{ nome: 'João Santos', cargo: 'CEO da TechStore', texto: 'A JD Tecnologia superou nossas expectativas!' }] },
      { id: 2, titulo: 'App Bancário Mobile', descricao: 'Aplicativo mobile para banco digital com funcionalidades completas.', descricaoCompleta: 'Desenvolvemos um aplicativo bancário completo com login biométrico.', cliente: 'Banco Digital Angola', data: '2023-10', tecnologias: ['React Native', 'Node.js', 'PostgreSQL'], imagens: ['https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=800&fit=crop'], depoimentos: [{ nome: 'Maria Silva', cargo: 'Diretora de TI', texto: 'App muito estável e intuitivo.' }] },
      { id: 3, titulo: 'Portal Educacional', descricao: 'Plataforma de gestão escolar e ambiente virtual de aprendizagem.', descricaoCompleta: 'Sistema completo para escolas com gestão de alunos.', cliente: 'Escola Moderna', data: '2023-08', tecnologias: ['Laravel', 'Vue.js', 'MySQL'], imagens: ['https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&h=800&fit=crop'], depoimentos: [{ nome: 'Carlos Alberto', cargo: 'Diretor', texto: 'Revolucionou a gestão da nossa escola.' }] }
    ];
    setProjetos(projetosData);
  }, []);

  const filteredProjects = filter === 'todos' ? projetos : projetos.filter(p => p.tecnologias.some(tech => tech.toLowerCase().includes(filter.toLowerCase())));
  const categories = ['todos', 'React', 'React Native', 'Laravel', 'Node.js'];

  const slidesToCarousel = (project) => project.imagens.map((img, idx) => ({ id: idx, image: img, title: `${project.titulo} - Imagem ${idx + 1}`, description: '' }));

  return (
    <div className="portfolio-page">
      <section className="portfolio-hero"><div className="container"><h1>Nosso Portfólio</h1><p>Conheça alguns dos projetos que desenvolvemos para nossos clientes</p><Link to="/contato" className="cta-btn"><i className="ri-calculator-line"></i> Solicitar Orçamento</Link></div></section>
      <div className="container"><div className="portfolio-filters">{categories.map(cat => (<button key={cat} className={`filter-btn ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>{cat === 'todos' ? 'Todos' : cat}</button>))}</div><div className="portfolio-grid">{filteredProjects.map(projeto => (<div key={projeto.id} className="project-card" onClick={() => setSelectedProject(projeto)}><div className="project-image"><img src={projeto.imagens[0]} alt={projeto.titulo} /><div className="project-overlay"><i className="ri-eye-line"></i><span>Ver detalhes</span></div></div><div className="project-info"><h3>{projeto.titulo}</h3><p>{projeto.descricao}</p><div className="project-tech">{projeto.tecnologias.map(tech => (<span key={tech} className="tech-badge">{tech}</span>))}</div></div></div>))}</div></div>
      <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} title={selectedProject?.titulo} size="large">{selectedProject && (<div className="project-details"><div className="project-gallery"><Carousel slides={slidesToCarousel(selectedProject)} autoPlay={true} interval={4000} /></div><div className="project-details-info"><p className="project-description">{selectedProject.descricaoCompleta}</p><div className="project-meta"><div className="meta-item"><strong>Cliente:</strong> {selectedProject.cliente}</div><div className="meta-item"><strong>Data:</strong> {selectedProject.data}</div></div><div className="project-technologies"><h3>Tecnologias Utilizadas</h3><div className="tech-list">{selectedProject.tecnologias.map(tech => (<span key={tech} className="tech-item">{tech}</span>))}</div></div>{selectedProject.depoimentos && (<div className="project-testimonials"><h3>Depoimento do Cliente</h3>{selectedProject.depoimentos.map((dep, idx) => (<div key={idx} className="testimonial"><i className="ri-double-quotes-L"></i><p>"{dep.texto}"</p><div className="testimonial-author"><strong>{dep.nome}</strong><span>{dep.cargo}</span></div></div>))}</div>)}<Link to="/contato" className="project-cta"><i className="ri-calculator-line"></i> Solicitar um projeto como este</Link></div></div>)}</Modal>
      <section className="portfolio-cta"><div className="container"><h2>Vamos criar algo incrível juntos?</h2><p>Entre em contato e descubra como podemos transformar sua ideia em realidade</p><Link to="/contato" className="btn-cta"><i className="ri-chat-3-line"></i> Fale com um especialista</Link></div></section>
      <style jsx="true">{`
        .portfolio-hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 100px 0 60px; color: white; text-align: center; }
        .portfolio-hero h1 { font-size: 3rem; margin-bottom: 20px; }
        .cta-btn { display: inline-block; padding: 12px 30px; background: white; color: #667eea; text-decoration: none; border-radius: 30px; font-weight: 600; transition: all 0.3s ease; }
        .portfolio-filters { display: flex; justify-content: center; gap: 15px; margin: 40px 0; flex-wrap: wrap; }
        .filter-btn { padding: 8px 24px; background: #edf2f7; border: none; border-radius: 25px; cursor: pointer; transition: all 0.3s ease; }
        .filter-btn.active { background: linear-gradient(135deg, #4299e1, #2b6cb0); color: white; }
        .portfolio-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 30px; margin-bottom: 60px; }
        .project-card { background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 5px 20px rgba(0,0,0,0.08); cursor: pointer; transition: all 0.3s ease; }
        .project-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.15); }
        .project-image { position: relative; height: 250px; overflow: hidden; }
        .project-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
        .project-card:hover .project-image img { transform: scale(1.1); }
        .project-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(66,153,225,0.9); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; opacity: 0; transition: opacity 0.3s ease; color: white; }
        .project-card:hover .project-overlay { opacity: 1; }
        .project-overlay i { font-size: 40px; }
        .project-info { padding: 20px; }
        .project-info h3 { margin-bottom: 10px; color: #2d3748; }
        .project-info p { color: #718096; margin-bottom: 15px; font-size: 0.9rem; }
        .project-tech { display: flex; flex-wrap: wrap; gap: 8px; }
        .tech-badge { background: #ebf8ff; color: #4299e1; padding: 4px 10px; border-radius: 15px; font-size: 0.75rem; }
        .project-details-info { padding: 20px; }
        .project-description { margin-bottom: 20px; line-height: 1.8; }
        .project-meta { display: flex; gap: 30px; margin-bottom: 20px; padding: 15px; background: #f7fafc; border-radius: 10px; }
        .project-technologies { margin-bottom: 20px; }
        .tech-list { display: flex; flex-wrap: wrap; gap: 10px; }
        .tech-item { background: #4299e1; color: white; padding: 5px 15px; border-radius: 20px; font-size: 0.85rem; }
        .project-testimonials { background: #f7fafc; padding: 20px; border-radius: 10px; margin: 20px 0; text-align: center; }
        .testimonial i { font-size: 30px; color: #4299e1; opacity: 0.5; }
        .project-cta { display: inline-block; width: 100%; padding: 14px; background: linear-gradient(135deg, #48bb78, #38a169); color: white; text-align: center; text-decoration: none; border-radius: 10px; font-weight: 600; margin-top: 20px; }
        .portfolio-cta { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 80px 0; text-align: center; color: white; }
        .portfolio-cta h2 { font-size: 2rem; margin-bottom: 20px; }
        .btn-cta { display: inline-block; margin-top: 30px; padding: 15px 40px; background: white; color: #667eea; text-decoration: none; border-radius: 40px; font-weight: 600; transition: all 0.3s ease; }
        @media (max-width: 768px) { .portfolio-hero h1 { font-size: 2rem; } .portfolio-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
};

export default Portfolio;