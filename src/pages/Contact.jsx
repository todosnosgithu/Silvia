// Página Contato - Formulário de contato, informações e mapa
import React from 'react';
import ContactForm from '../components/Forms/ContactForm';

const Contact = () => {
  const contactInfo = {
    endereco: 'Rua da Tecnologia, 123 - Edifício Tech Center, 5º Andar',
    bairro: 'Zamba 2',
    cidade: 'Luanda',
    pais: 'Angola',
    telefone: '+244 929 431 541',
    whatsapp: '+244 929 431 541',
    email: 'jd.hrtecnogias@gmail.com',
    emailComercial: 'jd.hrtecnologias@gmail.com',
    emailSuporte: 'jd.hrtecnologias@gmail.com',
    horarioSemana: 'Segunda a Sexta: 09h às 17h',
    horarioSabado: 'Sábado: 8h às 12h',
    horarioDomingo: 'Domingo: Fechado'
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1>Entre em Contato</h1>
          <p>Estamos prontos para atender você e responder suas dúvidas</p>
        </div>
      </section>

      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-form-section">
            <h2>Envie uma mensagem</h2>
            <ContactForm />
          </div>

          <div className="contact-info-section">
            <h2>Informações de Contato</h2>
            <div className="info-card">
              <div className="info-icon"><i className="ri-map-pin-line"></i></div>
              <div className="info-content">
                <h3>Endereço</h3>
                <p>{contactInfo.endereco}</p>
                <p>{contactInfo.bairro}, {contactInfo.cidade} - {contactInfo.pais}</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><i className="ri-phone-line"></i></div>
              <div className="info-content">
                <h3>Telefone / WhatsApp</h3>
                <a href={`tel:${contactInfo.telefone}`}>{contactInfo.telefone}</a>
                <a href={`https://wa.me/${contactInfo.whatsapp}`} className="whatsapp-link"><i className="ri-whatsapp-line"></i> WhatsApp</a>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><i className="ri-mail-line"></i></div>
              <div className="info-content">
                <h3>E-mails</h3>
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                <a href={`mailto:${contactInfo.emailComercial}`}>{contactInfo.emailComercial}</a>
                <a href={`mailto:${contactInfo.emailSuporte}`}>{contactInfo.emailSuporte}</a>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><i className="ri-time-line"></i></div>
              <div className="info-content">
                <h3>Horário de Funcionamento</h3>
                <p>{contactInfo.horarioSemana}</p>
                <p>{contactInfo.horarioSabado}</p>
                <p className="closed">{contactInfo.horarioDomingo}</p>
              </div>
            </div>
            <div className="social-contact">
              <h3>Redes Sociais</h3>
              <div className="social-icons">
                <a href="https://instagram.com/jdtecnologia" target="_blank" rel="noopener noreferrer"><i className="ri-instagram-line"></i></a>
                <a href="https://linkedin.com/company/jdtecnologia" target="_blank" rel="noopener noreferrer"><i className="ri-linkedin-line"></i></a>
                <a href="https://facebook.com/jdtecnologia" target="_blank" rel="noopener noreferrer"><i className="ri-facebook-line"></i></a>
                <a href="https://twitter.com/jdtecnologia" target="_blank" rel="noopener noreferrer"><i className="ri-twitter-line"></i></a>
              </div>
            </div>
          </div>
        </div>

        <div className="map-section">
          <h2>Localização</h2>
          <div className="map-container">
            <iframe
              title="Mapa JD Tecnologia"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d13.2345!3d-8.8383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f2e2e2e2e2e%3A0x2e2e2e2e2e2e2e2e!2sLuanda%2C%20Angola!5e0!3m2!1spt!2s!4v1234567890123!5m2!1spt!2s"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div className="faq-section">
          <h2>Perguntas Frequentes</h2>
          <div className="faq-grid">
            <div className="faq-item"><h3><i className="ri-question-line"></i> Como solicitar um orçamento?</h3><p>Você pode solicitar um orçamento através do formulário de contato ou ligando diretamente para nosso telefone. Nossa equipe retornará em até 24h úteis.</p></div>
            <div className="faq-item"><h3><i className="ri-question-line"></i> Qual o prazo médio de entrega?</h3><p>O prazo varia conforme a complexidade do projeto. Durante o orçamento, fornecemos um cronograma detalhado com todas as etapas.</p></div>
            <div className="faq-item"><h3><i className="ri-question-line"></i> Vocês atendem em todo o país?</h3><p>Sim! Atendemos empresas em toda Angola, tanto presencialmente em Luanda quanto remotamente para outras províncias.</p></div>
            <div className="faq-item"><h3><i className="ri-question-line"></i> Oferecem suporte pós-entrega?</h3><p>Sim, oferecemos suporte técnico contínuo e manutenção para todos os projetos desenvolvidos.</p></div>
          </div>
        </div>
      </div>

      <style jsx="true">{`
        .contact-hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 100px 0 60px; color: white; text-align: center; }
        .contact-hero h1 { font-size: 3rem; margin-bottom: 20px; }
        .contact-hero p { font-size: 1.2rem; max-width: 600px; margin: 0 auto; }
        .contact-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; margin: 60px 0; }
        .contact-form-section h2, .contact-info-section h2 { font-size: 1.8rem; color: #2d3748; margin-bottom: 30px; position: relative; padding-bottom: 15px; }
        .contact-form-section h2::after, .contact-info-section h2::after { content: ''; position: absolute; bottom: 0; left: 0; width: 60px; height: 3px; background: linear-gradient(90deg, #4299e1, #2b6cb0); }
        .info-card { display: flex; gap: 20px; padding: 20px; background: #f7fafc; border-radius: 15px; margin-bottom: 20px; transition: all 0.3s ease; }
        .info-card:hover { transform: translateX(5px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .info-icon { width: 50px; height: 50px; background: linear-gradient(135deg, #4299e1, #2b6cb0); border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .info-icon i { font-size: 24px; color: white; }
        .info-content h3 { margin-bottom: 10px; color: #2d3748; }
        .info-content p, .info-content a { color: #4a5568; display: block; margin-bottom: 5px; text-decoration: none; }
        .info-content a:hover { color: #4299e1; }
        .whatsapp-link { color: #25D366 !important; font-weight: 600; }
        .closed { color: #e53e3e; }
        .social-contact { margin-top: 30px; padding: 20px; background: #f7fafc; border-radius: 15px; text-align: center; }
        .social-contact h3 { margin-bottom: 15px; color: #2d3748; }
        .social-icons { display: flex; justify-content: center; gap: 20px; }
        .social-icons a { width: 45px; height: 45px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px; color: #4299e1; transition: all 0.3s ease; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .social-icons a:hover { transform: translateY(-3px); background: #4299e1; color: white; }
        .map-section { margin: 60px 0; }
        .map-section h2 { font-size: 1.8rem; color: #2d3748; margin-bottom: 30px; text-align: center; }
        .map-container { border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .faq-section { margin: 60px 0; padding: 40px; background: #f7fafc; border-radius: 20px; }
        .faq-section h2 { font-size: 1.8rem; color: #2d3748; margin-bottom: 30px; text-align: center; }
        .faq-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        .faq-item { background: white; padding: 20px; border-radius: 12px; transition: all 0.3s ease; }
        .faq-item:hover { transform: translateY(-3px); box-shadow: 0 5px 20px rgba(0,0,0,0.1); }
        .faq-item h3 { display: flex; align-items: center; gap: 10px; margin-bottom: 15px; color: #2d3748; }
        .faq-item h3 i { color: #4299e1; }
        .faq-item p { color: #718096; line-height: 1.6; }
        @media (max-width: 968px) { .contact-wrapper { grid-template-columns: 1fr; gap: 40px; } .contact-hero h1 { font-size: 2rem; } .faq-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
};

export default Contact;