// Componente ApplicationForm - Formulário de candidatura para vagas de emprego
import React, { useState } from 'react';
import axios from 'axios';

const ApplicationForm = ({ jobId, jobTitle, onSuccess, onClose }) => {
  // Estado inicial do formulário
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    data_nascimento: '',
    endereco: '',
    experiencia: '',
    formacao: '',
    carta_apresentacao: ''
  });
  
  // Estado para arquivos
  const [files, setFiles] = useState({
    cv: null,
    bi: null,
    certificados: null
  });
  
  // Estados de controle
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Validação de e-mail
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Validação de telefone (formato angolano)
  const validatePhone = (phone) => {
    const phoneRegex = /^(\+244|0)?[9][0-9]{8}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
  };

  // Validação de arquivos
  const validateFile = (file, type) => {
    const allowedTypes = {
      cv: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
      bi: ['application/pdf', 'image/jpeg', 'image/png'],
      certificados: ['application/pdf', 'image/jpeg', 'image/png']
    };
    
    const maxSizes = {
      cv: 5 * 1024 * 1024,
      bi: 2 * 1024 * 1024,
      certificados: 10 * 1024 * 1024
    };
    
    if (!allowedTypes[type].includes(file.type)) {
      return `Tipo de arquivo não permitido. Formatos permitidos: PDF, DOC, DOCX (para CV), PDF, JPG, PNG.`;
    }
    
    if (file.size > maxSizes[type]) {
      return `Arquivo muito grande. Tamanho máximo: ${maxSizes[type] / (1024 * 1024)}MB`;
    }
    
    return null;
  };

  // Handle de mudança nos campos de texto
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle de mudança nos arquivos
  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;
    const file = selectedFiles[0];
    
    if (file) {
      const error = validateFile(file, name);
      if (error) {
        setErrors(prev => ({ ...prev, [name]: error }));
        return;
      }
      
      setFiles(prev => ({ ...prev, [name]: file }));
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
    }
  };

  // Validação completa do formulário
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome completo é obrigatório';
    } else if (formData.nome.trim().length < 3) {
      newErrors.nome = 'Nome deve ter pelo menos 3 caracteres';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    
    if (!formData.telefone.trim()) {
      newErrors.telefone = 'Telefone é obrigatório';
    } else if (!validatePhone(formData.telefone)) {
      newErrors.telefone = 'Telefone inválido. Use o formato: 923456789 ou +244923456789';
    }
    
    if (!files.cv) {
      newErrors.cv = 'Currículo é obrigatório';
    }
    
    if (!files.bi) {
      newErrors.bi = 'Documento de identificação (BI) é obrigatório';
    }
    
    return newErrors;
  };

  // Submissão do formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsSubmitting(true);
    setUploadProgress(0);
    
    const submitData = new FormData();
    submitData.append('job_id', jobId);
    submitData.append('job_title', jobTitle);
    submitData.append('nome', formData.nome);
    submitData.append('email', formData.email);
    submitData.append('telefone', formData.telefone);
    submitData.append('data_nascimento', formData.data_nascimento);
    submitData.append('endereco', formData.endereco);
    submitData.append('experiencia', formData.experiencia);
    submitData.append('formacao', formData.formacao);
    submitData.append('carta_apresentacao', formData.carta_apresentacao);
    submitData.append('cv', files.cv);
    submitData.append('bi', files.bi);
    if (files.certificados) {
      submitData.append('certificados', files.certificados);
    }
    
    try {
      // Simular progresso
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);
      
      // Simular envio para API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      clearInterval(interval);
      setUploadProgress(100);
      
      setSubmitStatus({ 
        type: 'success', 
        message: 'Candidatura enviada com sucesso! Entraremos em contato em breve.' 
      });
      
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        data_nascimento: '',
        endereco: '',
        experiencia: '',
        formacao: '',
        carta_apresentacao: ''
      });
      setFiles({ cv: null, bi: null, certificados: null });
      
      setTimeout(() => {
        if (onSuccess) onSuccess();
        if (onClose) onClose();
      }, 2000);
    } catch (error) {
      setSubmitStatus({ 
        type: 'error', 
        message: error.response?.data?.message || 'Erro de conexão com o servidor. Tente novamente mais tarde.' 
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja limpar todos os campos?')) {
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        data_nascimento: '',
        endereco: '',
        experiencia: '',
        formacao: '',
        carta_apresentacao: ''
      });
      setFiles({ cv: null, bi: null, certificados: null });
      setErrors({});
    }
  };

  return (
    <div className="application-form-container">
      <div className="application-form-header">
        <h3>
          <i className="ri-file-copy-line"></i>
          Candidatura para: {jobTitle}
        </h3>
        <p>Preencha todos os campos obrigatórios (*)</p>
      </div>

      <form className="application-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h4>
            <i className="ri-user-line"></i>
            Informações Pessoais
          </h4>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nome">
                Nome Completo <span className="required">*</span>
              </label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                className={errors.nome ? 'error' : ''}
                placeholder="Digite seu nome completo"
                disabled={isSubmitting}
              />
              {errors.nome && <span className="error-message">{errors.nome}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="data_nascimento">Data de Nascimento</label>
              <input
                type="date"
                id="data_nascimento"
                name="data_nascimento"
                value={formData.data_nascimento}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">
                E-mail <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
                placeholder="seu@email.com"
                disabled={isSubmitting}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="telefone">
                Telefone/WhatsApp <span className="required">*</span>
              </label>
              <input
                type="tel"
                id="telefone"
                name="telefone"
                value={formData.telefone}
                onChange={handleChange}
                className={errors.telefone ? 'error' : ''}
                placeholder="923456789"
                disabled={isSubmitting}
              />
              {errors.telefone && <span className="error-message">{errors.telefone}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="endereco">Endereço</label>
            <input
              type="text"
              id="endereco"
              name="endereco"
              value={formData.endereco}
              onChange={handleChange}
              placeholder="Cidade, Bairro, Rua"
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="form-section">
          <h4>
            <i className="ri-school-line"></i>
            Formação e Experiência
          </h4>

          <div className="form-group">
            <label htmlFor="formacao">Formação Acadêmica</label>
            <textarea
              id="formacao"
              name="formacao"
              rows="3"
              value={formData.formacao}
              onChange={handleChange}
              placeholder="Ex: Licenciatura em Engenharia Informática - Universidade Agostinho Neto (2020)"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="experiencia">Experiência Profissional</label>
            <textarea
              id="experiencia"
              name="experiencia"
              rows="4"
              value={formData.experiencia}
              onChange={handleChange}
              placeholder="Ex: Desenvolvedor Full Stack - Empresa XYZ (2021-2024)"
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="form-section">
          <h4>
            <i className="ri-folder-line"></i>
            Documentos
          </h4>

          <div className="form-group">
            <label htmlFor="cv">
              Currículo (PDF, DOC, DOCX) <span className="required">*</span>
            </label>
            <div className="file-input-wrapper">
              <input
                type="file"
                id="cv"
                name="cv"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx"
                className={errors.cv ? 'error' : ''}
                disabled={isSubmitting}
              />
              {files.cv && (
                <span className="file-selected">
                  <i className="ri-file-text-line"></i>
                  {files.cv.name}
                </span>
              )}
            </div>
            {errors.cv && <span className="error-message">{errors.cv}</span>}
            <small className="form-hint">Tamanho máximo: 5MB</small>
          </div>

          <div className="form-group">
            <label htmlFor="bi">
              Documento de Identificação (BI) <span className="required">*</span>
            </label>
            <div className="file-input-wrapper">
              <input
                type="file"
                id="bi"
                name="bi"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.png"
                className={errors.bi ? 'error' : ''}
                disabled={isSubmitting}
              />
              {files.bi && (
                <span className="file-selected">
                  <i className="ri-id-card-line"></i>
                  {files.bi.name}
                </span>
              )}
            </div>
            {errors.bi && <span className="error-message">{errors.bi}</span>}
            <small className="form-hint">Tamanho máximo: 2MB</small>
          </div>

          <div className="form-group">
            <label htmlFor="certificados">Certificados (opcional)</label>
            <div className="file-input-wrapper">
              <input
                type="file"
                id="certificados"
                name="certificados"
                onChange={handleFileChange}
                accept=".pdf,.jpg,.png"
                disabled={isSubmitting}
              />
              {files.certificados && (
                <span className="file-selected">
                  <i className="ri-award-line"></i>
                  {files.certificados.name}
                </span>
              )}
            </div>
            <small className="form-hint">Tamanho máximo: 10MB</small>
          </div>
        </div>

        <div className="form-section">
          <h4>
            <i className="ri-mail-send-line"></i>
            Carta de Apresentação
          </h4>

          <div className="form-group">
            <label htmlFor="carta_apresentacao">Por que você é o candidato ideal?</label>
            <textarea
              id="carta_apresentacao"
              name="carta_apresentacao"
              rows="5"
              value={formData.carta_apresentacao}
              onChange={handleChange}
              placeholder="Conte-nos sobre sua motivação, habilidades e como você pode contribuir..."
              disabled={isSubmitting}
            />
          </div>
        </div>

        {isSubmitting && uploadProgress > 0 && (
          <div className="upload-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <span>{uploadProgress}% enviado...</span>
          </div>
        )}

        {submitStatus && (
          <div className={`submit-status ${submitStatus.type}`}>
            <i className={submitStatus.type === 'success' ? 'ri-checkbox-circle-line' : 'ri-error-warning-line'}></i>
            {submitStatus.message}
          </div>
        )}

        <div className="form-actions">
          <button 
            type="button" 
            className="btn-reset" 
            onClick={handleReset}
            disabled={isSubmitting}
          >
            <i className="ri-refresh-line"></i>
            Limpar
          </button>
          <button 
            type="submit" 
            className="btn-submit" 
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <i className="ri-loader-4-line spinning"></i>
                Enviando...
              </>
            ) : (
              <>
                <i className="ri-send-plane-line"></i>
                Enviar Candidatura
              </>
            )}
          </button>
        </div>
      </form>

      <style jsx="true">{`
        .application-form-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .application-form-header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 2px solid #e2e8f0;
        }

        .application-form-header h3 {
          font-size: 1.5rem;
          color: #2d3748;
          margin-bottom: 10px;
        }

        .form-section {
          background: #f7fafc;
          padding: 20px;
          border-radius: 12px;
          margin-bottom: 25px;
        }

        .form-section h4 {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
          color: #2d3748;
          font-size: 1.1rem;
        }

        .form-section h4 i {
          color: #4299e1;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          margin-bottom: 15px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #2d3748;
        }

        .required {
          color: #e53e3e;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 10px 12px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #4299e1;
          box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
        }

        .form-group input.error,
        .form-group textarea.error {
          border-color: #e53e3e;
        }

        .error-message {
          color: #e53e3e;
          font-size: 0.8rem;
          margin-top: 5px;
          display: block;
        }

        .form-hint {
          color: #a0aec0;
          font-size: 0.75rem;
          margin-top: 5px;
          display: block;
        }

        .file-selected {
          display: inline-block;
          margin-top: 8px;
          padding: 5px 10px;
          background: #ebf8ff;
          color: #4299e1;
          border-radius: 5px;
          font-size: 0.85rem;
        }

        .upload-progress {
          margin: 20px 0;
        }

        .progress-bar {
          height: 8px;
          background: #e2e8f0;
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4299e1, #2b6cb0);
          border-radius: 4px;
          transition: width 0.3s ease;
        }

        .submit-status {
          margin: 20px 0;
          padding: 12px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 10px;
          animation: slideIn 0.3s ease;
        }

        .submit-status.success {
          background: #c6f6d5;
          color: #22543d;
        }

        .submit-status.error {
          background: #fed7d7;
          color: #742a2a;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .form-actions {
          display: flex;
          gap: 15px;
          justify-content: flex-end;
          margin-top: 20px;
        }

        .btn-reset,
        .btn-submit {
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .btn-reset {
          background: #edf2f7;
          color: #4a5568;
        }

        .btn-reset:hover:not(:disabled) {
          background: #e2e8f0;
        }

        .btn-submit {
          background: linear-gradient(135deg, #4299e1, #2b6cb0);
          color: white;
        }

        .btn-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(66, 153, 225, 0.3);
        }

        button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .spinning {
          animation: spin 1s linear infinite;
        }

        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          
          .form-actions {
            flex-direction: column;
          }
          
          .btn-reset,
          .btn-submit {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default ApplicationForm;