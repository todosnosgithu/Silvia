// Página de Artigo Individual - Exibe o conteúdo completo do post
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const postsData = {
      'transformacao-digital-angola': {
        id: 1, titulo: 'Com a transformação digital pode impulsionar seu negócio em Angola', slug: 'transformacao-digital-angola',
        conteudo: `<p>A transformação digital deixou de ser uma opção e se tornou uma necessidade para empresas que desejam se manter competitivas no mercado atual. Em Angola, esse movimento tem ganhado força nos últimos anos.</p><h2>O que é transformação digital?</h2><p>Transformação digital é o processo de integrar tecnologias digitais em todas as áreas de um negócio, mudando fundamentalmente a forma como a empresa opera e entrega valor aos clientes.</p><h2>Benefícios para empresas angolanas</h2><p>As empresas angolanas que investem em transformação digital podem experimentar diversos benefícios como aumento da eficiência operacional, melhor experiência do cliente, tomada de decisão baseada em dados, redução de custos e vantagem competitiva.</p>`,
        imagem: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop', data: '2024-01-15', autor: 'João da Silva', cargoAutor: 'CEO & Fundador', categoria: 'Transformação Digital', tags: ['tecnologia', 'inovação', 'angola'], visualizacoes: 1250, tempoLeitura: '5 min'
      },
      'ciberseguranca-protecao-empresa': {
        id: 2, titulo: 'Cibersegurança: Proteja sua empresa contra ameaças digitais', slug: 'ciberseguranca-protecao-empresa',
        conteudo: `<p>A cibersegurança é fundamental para empresas de todos os tamanhos. Com o aumento das ameaças digitais, proteger seus dados e sistemas nunca foi tão importante.</p><h2>Principais ameaças</h2><p>Malware, phishing, ransomware e ataques de força bruta são algumas das ameaças mais comuns enfrentadas pelas empresas hoje em dia.</p><h2>Como se proteger</h2><p>Implemente políticas de segurança, mantenha sistemas atualizados, utilize autenticação multifator e treine seus funcionários.</p>`,
        imagem: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=600&fit=crop', data: '2024-01-10', autor: 'Maria Santos', cargoAutor: 'Diretora de Tecnologia', categoria: 'Segurança', tags: ['segurança', 'proteção'], visualizacoes: 890, tempoLeitura: '7 min'
      }
    };
    setPost(postsData[slug] || null);
    setLoading(false);
  }, [slug]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-AO', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;
  if (!post) return (<div className="not-found"><div className="container"><i className="ri-error-warning-line"></i><h1>Artigo não encontrado</h1><Link to="/blog" className="back-btn">Voltar para o Blog</Link></div></div>);

  return (
    <div className="blog-post-page">
      <div className="post-hero" style={{ backgroundImage: `url(${post.imagem})` }}>
        <div className="hero-overlay"><div className="container"><div className="post-category">{post.categoria}</div><h1>{post.titulo}</h1><div className="post-meta-large"><span><i className="ri-user-line"></i> {post.autor}</span><span><i className="ri-calendar-line"></i> {formatDate(post.data)}</span><span><i className="ri-time-line"></i> {post.tempoLeitura} de leitura</span><span><i className="ri-eye-line"></i> {post.visualizacoes} visualizações</span></div></div></div>
      </div>
      <div className="container"><div className="post-layout"><article className="post-content-main"><div dangerouslySetInnerHTML={{ __html: post.conteudo }} /><div className="share-section"><h3>Compartilhe este artigo:</h3><div className="share-buttons"><a href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank"><i className="ri-facebook-line"></i></a><a href={`https://twitter.com/intent/tweet?url=${window.location.href}`} target="_blank"><i className="ri-twitter-line"></i></a><a href={`https://www.linkedin.com/shareArticle?mini=true&url=${window.location.href}`} target="_blank"><i className="ri-linkedin-line"></i></a><a href={`https://wa.me/?text=${post.titulo} - ${window.location.href}`} target="_blank"><i className="ri-whatsapp-line"></i></a></div></div><div className="author-box"><div className="author-avatar"><i className="ri-user-circle-line"></i></div><div className="author-info"><h3>{post.autor}</h3><p className="author-role">{post.cargoAutor}</p><p>Especialista em tecnologia com vasta experiência no mercado angolano.</p></div></div></article><aside className="post-sidebar"><div className="sidebar-widget"><h3>Sobre o Autor</h3><div className="author-widget"><i className="ri-user-circle-line"></i><h4>{post.autor}</h4><p>{post.cargoAutor}</p></div></div><div className="sidebar-widget newsletter-widget"><h3>Newsletter</h3><p>Receba nossos artigos no seu e-mail</p><input type="email" placeholder="Seu e-mail" /><button>Inscrever</button></div></aside></div></div>
      <style jsx="true">{`
        .post-hero { position: relative; height: 500px; background-size: cover; background-position: center; }
        .hero-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%); display: flex; align-items: center; }
        .post-category { display: inline-block; background: #4299e1; color: white; padding: 6px 16px; border-radius: 30px; font-size: 0.9rem; margin-bottom: 20px; }
        .post-hero h1 { color: white; font-size: 2.5rem; margin-bottom: 20px; max-width: 800px; }
        .post-meta-large { display: flex; gap: 25px; color: rgba(255,255,255,0.9); }
        .post-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 50px; margin: 60px 0; }
        .post-content-main { background: white; padding: 40px; border-radius: 15px; box-shadow: 0 5px 20px rgba(0,0,0,0.08); }
        .post-content-main h2 { font-size: 1.8rem; margin: 30px 0 15px; color: #2d3748; }
        .post-content-main p { color: #4a5568; line-height: 1.8; margin-bottom: 20px; }
        .share-section { margin: 40px 0; }
        .share-buttons { display: flex; gap: 15px; margin-top: 15px; }
        .share-buttons a { width: 45px; height: 45px; background: #edf2f7; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #4a5568; transition: all 0.3s ease; }
        .share-buttons a:hover { background: #4299e1; color: white; transform: translateY(-3px); }
        .author-box { display: flex; gap: 20px; padding: 25px; background: #f7fafc; border-radius: 15px; margin-top: 40px; }
        .author-avatar i { font-size: 60px; color: #4299e1; }
        .sidebar-widget { background: white; padding: 25px; border-radius: 15px; margin-bottom: 30px; box-shadow: 0 5px 20px rgba(0,0,0,0.08); }
        .sidebar-widget h3 { margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #4299e1; }
        .author-widget { text-align: center; }
        .author-widget i { font-size: 80px; color: #4299e1; margin-bottom: 15px; }
        .newsletter-widget input { width: 100%; padding: 12px; border: 2px solid #e2e8f0; border-radius: 8px; margin-bottom: 15px; }
        .newsletter-widget button { width: 100%; padding: 12px; background: linear-gradient(135deg, #4299e1, #2b6cb0); color: white; border: none; border-radius: 8px; cursor: pointer; }
        @media (max-width: 968px) { .post-layout { grid-template-columns: 1fr; } .post-hero h1 { font-size: 1.5rem; } .post-meta-large { flex-wrap: wrap; } .post-content-main { padding: 20px; } }
      `}</style>
    </div>
  );
};

export default BlogPost;