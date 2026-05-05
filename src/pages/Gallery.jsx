// Página Galeria - Exposição de fotos, eventos e projetos da JD Tecnologia
import React, { useState, useEffect } from 'react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [filteredImages, setFilteredImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Dados da galeria com as imagens fornecidas
  const galleryImages = [
    {
      id: 1,
      title: 'JD Tecnologias & Serviços - Logo Oficial',
      description: 'Logotipo oficial da JD Tecnologias & Serviços, representando nossa identidade visual e compromisso com a excelência em tecnologia e serviços em Angola.',
      category: 'identidade',
      imageUrl: '/images/logo-jd.jpeg',
      thumbnailUrl: '/images/logo-jd.jpeg',
      date: '2024-01-15',
      photographer: 'JD Tecnologias',
      tags: ['logo', 'identidade', 'marca', 'oficial']
    },
    {
      id: 2,
      title: 'JD Tecnologias - Versão Alternativa',
      description: 'Variação do logotipo da JD Tecnologias, destacando a parceria entre tecnologia e serviços de qualidade para o mercado angolano.',
      category: 'identidade',
      imageUrl: '/images/logo-jd-alternativo.png',
      thumbnailUrl: '/images/logo-jd-alternativo.png',
      date: '2024-01-15',
      photographer: 'JD Tecnologias',
      tags: ['logo', 'identidade', 'tecnologia', 'servicos']
    },
    {
      id: 3,
      title: 'Formação e Suporte Técnico de Excelência',
      description: 'Programa de formação e suporte técnico da JD Tecnologias - Excelência em capacitação profissional e assistência técnica especializada.',
      category: 'eventos',
      imageUrl: '/images/formacao-suporte.png',
      thumbnailUrl: '/images/formacao-suporte.png',
      date: '2024-02-10',
      photographer: 'JD Tecnologias',
      tags: ['formação', 'suporte', 'treinamento', 'excelência']
    },
    {
      id: 4,
      title: 'Liderança e Princípios de Serviço',
      description: 'Princípios fundamentais de liderança e excelência no atendimento que norteiam nossa atuação no mercado angolano.',
      category: 'valores',
      imageUrl: '/images/lideranca-servico.png',
      thumbnailUrl: '/images/lideranca-servico.png',
      date: '2024-01-20',
      photographer: 'JD Tecnologias',
      tags: ['liderança', 'valores', 'princípios', 'serviço']
    }
  ];

  const categories = [
    { id: 'todos', name: 'Todos', icon: 'ri-gallery-line' },
    { id: 'identidade', name: 'Identidade Visual', icon: 'ri-palette-line' },
    { id: 'eventos', name: 'Eventos & Formação', icon: 'ri-calendar-event-line' },
    { id: 'valores', name: 'Valores & Princípios', icon: 'ri-heart-line' }
  ];

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      if (selectedCategory === 'todos') {
        setFilteredImages(galleryImages);
      } else {
        setFilteredImages(galleryImages.filter(img => img.category === selectedCategory));
      }
      setIsLoading(false);
    }, 300);
  }, [selectedCategory]);

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[prevIndex]);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-AO', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && selectedImage) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedImage]);

  return (
    <div className="gallery-page">
      {/* Hero Section - igual às outras páginas */}
      <section className="page-hero">
        <div className="container">
          <h1>Nossa Galeria</h1>
          <p>Conheça um pouco mais da JD Tecnologias através de nossas imagens</p>
        </div>
      </section>

      {/* Filtros */}
      <div className="gallery-filters">
        <div className="container">
          <div className="filters-wrapper">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <i className={cat.icon}></i>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid da Galeria */}
      <section className="gallery-section">
        <div className="container">
          {isLoading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Carregando imagens...</p>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="no-results">
              <i className="ri-image-line"></i>
              <h3>Nenhuma imagem encontrada</h3>
              <p>Tente outra categoria</p>
            </div>
          ) : (
            <div className="gallery-grid">
              {filteredImages.map((image, index) => (
                <div
                  key={image.id}
                  className="gallery-card"
                  onClick={() => openModal(image)}
                >
                  <div className="gallery-image">
                    <img 
                      src={image.thumbnailUrl} 
                      alt={image.title}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300/4299e1/ffffff?text=JD+Tecnologias';
                      }}
                    />
                    <div className="gallery-overlay">
                      <i className="ri-search-eye-line"></i>
                      <span>Ver detalhes</span>
                    </div>
                  </div>
                  <div className="gallery-info">
                    <h3>{image.title}</h3>
                    <div className="gallery-meta">
                      <span className="category">
                        <i className={categories.find(c => c.id === image.category)?.icon}></i>
                        {categories.find(c => c.id === image.category)?.name}
                      </span>
                      <span className="date">
                        <i className="ri-calendar-line"></i>
                        {formatDate(image.date)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <i className="ri-close-line"></i>
            </button>
            
            {filteredImages.length > 1 && (
              <>
                <button className="modal-nav prev" onClick={prevImage}>
                  <i className="ri-arrow-left-s-line"></i>
                </button>
                <button className="modal-nav next" onClick={nextImage}>
                  <i className="ri-arrow-right-s-line"></i>
                </button>
              </>
            )}

            <div className="modal-image">
              <img 
                src={selectedImage.imageUrl} 
                alt={selectedImage.title}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x500/4299e1/ffffff?text=JD+Tecnologias';
                }}
              />
            </div>

            <div className="modal-info">
              <h2>{selectedImage.title}</h2>
              <p className="description">{selectedImage.description}</p>
              <div className="modal-meta">
                <div className="meta-item">
                  <i className="ri-calendar-line"></i>
                  <span>{formatDate(selectedImage.date)}</span>
                </div>
                <div className="meta-item">
                  <i className="ri-user-line"></i>
                  <span>{selectedImage.photographer}</span>
                </div>
                <div className="meta-item">
                  <i className="ri-price-tag-3-line"></i>
                  <div className="tags">
                    {selectedImage.tags.map(tag => (
                      <span key={tag} className="tag">#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* Hero Section - igual às outras páginas */
        .page-hero {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 100px 0 60px;
          color: white;
          text-align: center;
        }

        .page-hero h1 {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .page-hero p {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
          opacity: 0.9;
        }

        /* Filtros */
        .gallery-filters {
          padding: 40px 0 20px;
          background: white;
          border-bottom: 1px solid #e2e8f0;
        }

        .filters-wrapper {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 10px 24px;
          background: #f7fafc;
          border: none;
          border-radius: 30px;
          font-size: 0.9rem;
          font-weight: 500;
          color: #4a5568;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-btn i {
          font-size: 18px;
        }

        .filter-btn:hover {
          background: #e2e8f0;
          transform: translateY(-2px);
        }

        .filter-btn.active {
          background: linear-gradient(135deg, #4299e1, #2b6cb0);
          color: white;
          box-shadow: 0 5px 15px rgba(66, 153, 225, 0.3);
        }

        /* Galeria Section */
        .gallery-section {
          padding: 60px 0;
          background: #f7fafc;
          min-height: 500px;
        }

        .loading-container {
          text-align: center;
          padding: 80px 20px;
        }

        .loading-container .spinner {
          width: 50px;
          height: 50px;
          border: 3px solid #e2e8f0;
          border-top-color: #4299e1;
          border-radius: 50%;
          margin: 0 auto 20px;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
        }

        .gallery-card {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .gallery-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
        }

        .gallery-image {
          position: relative;
          height: 250px;
          overflow: hidden;
        }

        .gallery-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .gallery-card:hover .gallery-image img {
          transform: scale(1.1);
        }

        .gallery-overlay {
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

        .gallery-overlay i {
          font-size: 40px;
        }

        .gallery-overlay span {
          font-size: 0.9rem;
          font-weight: 500;
        }

        .gallery-card:hover .gallery-overlay {
          opacity: 1;
        }

        .gallery-info {
          padding: 20px;
        }

        .gallery-info h3 {
          font-size: 1.1rem;
          margin-bottom: 10px;
          color: #2d3748;
        }

        .gallery-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
          color: #718096;
        }

        .gallery-meta i {
          margin-right: 5px;
          font-size: 14px;
        }

        .category {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.95);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-container {
          position: relative;
          max-width: 1000px;
          width: 90%;
          max-height: 90vh;
          background: white;
          border-radius: 20px;
          overflow: hidden;
        }

        .modal-close {
          position: absolute;
          top: 15px;
          right: 20px;
          background: rgba(0, 0, 0, 0.5);
          border: none;
          color: white;
          font-size: 24px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: all 0.3s ease;
        }

        .modal-close:hover {
          background: rgba(0, 0, 0, 0.8);
          transform: rotate(90deg);
        }

        .modal-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0, 0, 0, 0.5);
          border: none;
          color: white;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 24px;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .modal-nav.prev {
          left: 20px;
        }

        .modal-nav.next {
          right: 20px;
        }

        .modal-nav:hover {
          background: rgba(0, 0, 0, 0.8);
          transform: translateY(-50%) scale(1.1);
        }

        .modal-image {
          max-height: 55vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1a202c;
        }

        .modal-image img {
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .modal-info {
          padding: 25px;
          background: white;
        }

        .modal-info h2 {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: #2d3748;
        }

        .modal-info .description {
          color: #4a5568;
          line-height: 1.6;
          margin-bottom: 20px;
          font-size: 0.95rem;
        }

        .modal-meta {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          padding-top: 15px;
          border-top: 1px solid #e2e8f0;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: #718096;
        }

        .meta-item i {
          font-size: 18px;
          color: #4299e1;
        }

        .tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .tag {
          background: #edf2f7;
          padding: 2px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          color: #4299e1;
        }

        .no-results {
          text-align: center;
          padding: 80px 20px;
          background: white;
          border-radius: 15px;
        }

        .no-results i {
          font-size: 80px;
          color: #cbd5e0;
          margin-bottom: 20px;
        }

        .no-results h3 {
          margin-bottom: 10px;
          color: #2d3748;
        }

        /* Responsivo */
        @media (max-width: 768px) {
          .page-hero h1 {
            font-size: 2rem;
          }
          
          .gallery-grid {
            grid-template-columns: 1fr;
          }
          
          .filters-wrapper {
            gap: 10px;
          }
          
          .filter-btn {
            padding: 8px 16px;
            font-size: 0.8rem;
          }
          
          .modal-nav {
            width: 35px;
            height: 35px;
            font-size: 18px;
          }
          
          .modal-meta {
            gap: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default Gallery;