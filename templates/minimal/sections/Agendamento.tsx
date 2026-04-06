'use client';

import { useState } from 'react';
import type { ClinicConfig } from '@/lib/types';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function Agendamento({ config }: { config: ClinicConfig }) {
  const [state, setState] = useState<FormState>('idle');
  const [form, setForm] = useState({ name: '', phone: '', specialty: '', message: '' });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState('submitting');
    await new Promise(r => setTimeout(r, 800));
    setState('success');
  }

  return (
    <section id="agendamento" className="agendamento" aria-labelledby="agendamento-heading">
      <div className="container">
        <div className="agendamento-inner">
          <div className="agendamento-info">
            <span className="section-label">Agendamento</span>
            <h2 id="agendamento-heading">Agende Sua Consulta</h2>
            <p>Atendimento ágil, sem burocracia. Preencha o formulário e nossa equipe confirma em até 2 horas úteis.</p>
            <div className="contact-list">
              {config.phone && (
                <a href={`tel:${config.phone.replace(/\D/g,'')}`} className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.82a19.79 19.79 0 01-3.07-8.64A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
                    </svg>
                  </span>
                  {config.phone}
                </a>
              )}
              {config.email && (
                <a href={`mailto:${config.email}`} className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  {config.email}
                </a>
              )}
              {config.address && (
                <div className="contact-item">
                  <span className="contact-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  </span>
                  <span>{config.address.split('\n')[0]}</span>
                </div>
              )}
            </div>
          </div>
          <div className="agendamento-form">
            {state === 'success' ? (
              <div className="form-success" role="status">
                <span className="form-success-icon">✅</span>
                <h3>Solicitação recebida!</h3>
                <p>Nossa equipe confirmará o horário em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="ag-name">Nome</label>
                  <input id="ag-name" name="name" type="text" value={form.name} onChange={handleChange} required placeholder="Seu nome completo" autoComplete="name" />
                </div>
                <div className="form-group">
                  <label htmlFor="ag-phone">Telefone</label>
                  <input id="ag-phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="(00) 00000-0000" autoComplete="tel" />
                </div>
                <div className="form-group">
                  <label htmlFor="ag-specialty">Especialidade</label>
                  <input id="ag-specialty" name="specialty" type="text" value={form.specialty} onChange={handleChange} placeholder="Ex: Cardiologia" />
                </div>
                <div className="form-group">
                  <label htmlFor="ag-message">Observações</label>
                  <textarea id="ag-message" name="message" value={form.message} onChange={handleChange} placeholder="Opcional" rows={3} />
                </div>
                <button type="submit" className="btn-primary form-submit" disabled={state === 'submitting'}>
                  {state === 'submitting' ? 'Enviando...' : 'Solicitar Agendamento'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
