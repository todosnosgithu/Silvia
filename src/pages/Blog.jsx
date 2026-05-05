// Página Blog - Listagem de artigos com filtros e busca
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const postsData = [
      { id: 1, titulo: 'Como a transformação digital pode impulsionar seu negócio em Angola', slug: 'transformacao-digital-angola', resumo: 'Descubra como as empresas angolanas estão se adaptando à era digital...', conteudo: '<p>Conteúdo completo...</p>', imagem: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop', data: '2024-01-15', autor: 'João da Silva', categoria: 'Transformação Digital', tags: ['tecnologia', 'inovação', 'angola'] },
      { id: 2, titulo: 'Cibersegurança: Proteja sua empresa contra ameaças digitais', slug: 'ciberseguranca-protecao-empresa', resumo: 'Aprenda as principais práticas de segurança da informação...', conteudo: '<p>Conteúdo completo...</p>', imagem: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop', data: '2024-01-10', autor: 'Maria Santos', categoria: 'Segurança', tags: ['segurança', 'proteção', 'dados'] },
      { id: 3, titulo: 'O futuro do desenvolvimento web: Tendências para 2024', slug: 'futuro-desenvolvimento-web-2024', resumo: 'Conheça as principais tendências do desenvolvimento web...', conteudo: '<p>Conteúdo completo...</p>', imagem: 'https://images.unsplash.com/photo-1461749282046-8bc9d7b4e78a?w=800&h=400&fit=crop', data: '2024-01-05', autor: 'Carlos Mendes', categoria: 'Desenvolvimento', tags: ['web', 'tendências', 'tecnologia'] },
      { id: 4, titulo: 'UX/UI: A importância do design centrado no usuário', slug: 'ux-ui-design-centrado-usuario', resumo: 'Entenda por que o design centrado no usuário é fundamental...', conteudo: '<p>Conteúdo completo...</p>', imagem: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=400&fit=crop', data: '2023-12-20', autor: 'Ana Oliveira', categoria: 'Design', tags: ['ux', 'ui', 'design'] },
      { id: 5, titulo: 'Cloud Computing: Vantagens para empresas angolanas', slug: 'cloud-computing-angola', resumo: 'Saiba como a computação em nuvem pode reduzir custos...', conteudo: '<p>Conteúdo completo...</p>', imagem: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop', data: '2023-12-15', autor: 'João da Silva', categoria: 'Cloud', tags: ['cloud', 'infraestrutura', 'escalabilidade'] }
    ];
    setPosts(postsData);
    setFilteredPosts(postsData);
    const uniqueCategories = ['todos', ...new Set(postsData.map(post => post.categoria))];
    setCategories(uniqueCategories);
  }, []);

  useEffect(() => {
    let filtered = posts;
    if (searchTerm) {
      filtered = filtered.filter(post => post.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || post.resumo.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    if (selectedCategory !== 'todos') {
      filtered = filtered.filter(post => post.categoria === selectedCategory);
    }
    setFilteredPosts(filtered);
  }, [searchTerm, selectedCategory, posts]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-AO', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <div className="blog-page">
      <section className="blog-hero"><div className="container"><h1>Blog</h1><p>Artigos, dicas e novidades sobre tecnologia, inovação e mercado digital</p></div></section>
      <div className="container">
        <div className="blog-filters">
          <div className="search-bar"><i className="ri-search-line"></i><input type="text" placeholder="Buscar artigos..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
          <div className="category-filters">{categories.map(cat => (<button key={cat} className={`category-btn ${selectedCategory === cat ? 'active' : ''}`} onClick={() => setSelectedCategory(cat)}>{cat === 'todos' ? 'Todos' : cat}</button>))}</div>
        </div>
        <div className="posts-grid">
          {filteredPosts.length > 0 ? filteredPosts.map(post => (<article key={post.id} className="post-card"><Link to={`/blog/${post.slug}`}><div className="post-image"><img src={post.imagem} alt={post.titulo} /><div className="post-category">{post.categoria}</div></div><div className="post-content"><div className="post-meta"><span><i className="ri-calendar-line"></i> {formatDate(post.data)}</span><span><i className="ri-user-line"></i> {post.autor}</span></div><h2>{post.titulo}</h2><p>{post.resumo}</p><div className="read-more">Ler artigo <i className="ri-arrow-right-line"></i></div></div></Link></article>)) : (<div className="no-results"><i className="ri-inbox-line"></i><h3>Nenhum artigo encontrado</h3><button onClick={() => { setSearchTerm(''); setSelectedCategory('todos'); }}>Limpar filtros</button></div>)}
        </div>
        <div className="newsletter-section"><div className="newsletter-content"><i className="ri-mail-send-line"></i><h3>Receba nossas novidades</h3><p>Inscreva-se para receber nossos artigos diretamente no seu e-mail</p><form className="newsletter-form"><input type="email" placeholder="Seu melhor e-mail" /><button type="submit">Inscrever</button></form></div></div>
      </div>
      <style jsx="true">{`
        .blog-hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 100px 0 60px; color: white; text-align: center; }
        .blog-hero h1 { font-size: 3rem; margin-bottom: 20px; }
        .blog-filters { margin: 40px 0; }
        .search-bar { position: relative; margin-bottom: 20px; }
        .search-bar i { position: absolute; left: 15px; top: 50%; transform: translateY(-50%); font-size: 20px; color: #a0aec0; }
        .search-bar input { width: 100%; padding: 15px 15px 15px 45px; border: 2px solid #e2e8f0; border-radius: 12px; font-size: 1rem; transition: all 0.3s ease; }
        .search-bar input:focus { outline: none; border-color: #4299e1; box-shadow: 0 0 0 3px rgba(66,153,225,0.1); }
        .category-filters { display: flex; flex-wrap: wrap; gap: 10px; }
        .category-btn { padding: 8px 20px; background: #edf2f7; border: none; border-radius: 25px; color: #4a5568; cursor: pointer; transition: all 0.3s ease; }
        .category-btn.active { background: linear-gradient(135deg, #4299e1, #2b6cb0); color: white; }
        .posts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 30px; margin: 40px 0; }
        .post-card { background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 5px 20px rgba(0,0,0,0.08); transition: all 0.3s ease; }
        .post-card:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(0,0,0,0.15); }
        .post-card a { text-decoration: none; color: inherit; }
        .post-image { position: relative; height: 220px; overflow: hidden; }
        .post-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
        .post-card:hover .post-image img { transform: scale(1.1); }
        .post-category { position: absolute; top: 15px; right: 15px; background: #4299e1; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; }
        .post-content { padding: 20px; }
        .post-meta { display: flex; gap: 15px; margin-bottom: 15px; font-size: 0.85rem; color: #718096; }
        .post-meta i { margin-right: 5px; }
        .post-content h2 { font-size: 1.3rem; margin-bottom: 10px; color: #2d3748; }
        .post-content p { color: #718096; margin-bottom: 15px; line-height: 1.6; }
        .read-more { color: #4299e1; font-weight: 600; display: inline-flex; align-items: center; gap: 5px; transition: gap 0.3s ease; }
        .read-more:hover { gap: 10px; }
        .newsletter-section { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 20px; padding: 60px; margin: 60px 0; text-align: center; }
        .newsletter-content i { font-size: 48px; color: white; margin-bottom: 20px; }
        .newsletter-content h3 { font-size: 1.8rem; color: white; margin-bottom: 15px; }
        .newsletter-form { display: flex; gap: 15px; max-width: 500px; margin: 0 auto; }
        .newsletter-form input { flex: 1; padding: 12px 20px; border: none; border-radius: 30px; font-size: 1rem; }
        .newsletter-form button { padding: 12px 30px; background: #2d3748; color: white; border: none; border-radius: 30px; cursor: pointer; transition: all 0.3s ease; }
        @media (max-width: 768px) { .posts-grid { grid-template-columns: 1fr; } .newsletter-section { padding: 30px; } .newsletter-form { flex-direction: column; } }
      `}</style>
    </div>
  );
};

export default Blog;