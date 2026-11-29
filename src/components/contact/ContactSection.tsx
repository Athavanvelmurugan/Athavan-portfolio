import React, { useState } from 'react';
import { PERSONAL_DATA } from '../../data/personal';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { LinkedinIcon, GithubIcon, WhatsAppIcon } from '../ui/SocialIcons';
import { Mail, CheckCircle2, Copy, Check } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [mailtoDraftUrl, setMailtoDraftUrl] = useState<string>('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenModal = () => {
    setFormSubmitted(false);
    setFormError('');
    setMailtoDraftUrl('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFormError('Please enter your name, a valid email address, and a message.');
      return;
    }

    setFormError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`
    );
    const mailtoUrl = `mailto:${PERSONAL_DATA.email}?subject=${subject}&body=${body}`;
    setMailtoDraftUrl(mailtoUrl);
    setFormSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl relative overflow-hidden bg-tech-dots">
          
          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl relative z-10 space-y-5 sm:space-y-6">
            <span className="text-xs font-mono font-bold tracking-wider text-blue-400 uppercase bg-slate-800 px-3.5 py-1.5 rounded-full border border-slate-700 inline-block">
              Get In Touch
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              LET'S BUILD SOMETHING<br />
              <span className="text-blue-500">INTELLIGENT.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Available for AI engineering, backend architecture, and production LLM roles. Reach out directly below for opportunities or technical discussions.
            </p>

            {/* Direct Social & Messaging Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button
                href={PERSONAL_DATA.whatsapp}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500/20 shadow-md hover:shadow-emerald-500/20"
                iconLeft={<WhatsAppIcon className="w-5 h-5 text-white" />}
              >
                WhatsApp Me Direct
              </Button>

              <Button
                href={PERSONAL_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                size="lg"
                iconLeft={<LinkedinIcon className="w-4 h-4" />}
              >
                LinkedIn Profile
              </Button>

              <Button
                href={PERSONAL_DATA.github}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                size="lg"
                iconLeft={<GithubIcon className="w-4 h-4" />}
              >
                GitHub Profile
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="bg-slate-800 text-white hover:bg-slate-700 hover:text-white border-slate-700 hover:border-slate-600 shadow-sm"
                iconLeft={<Mail className="w-4 h-4 text-blue-400" />}
                onClick={handleOpenModal}
              >
                Email Me Direct
              </Button>
            </div>

            {/* Quick Contact Info Strip */}
            <div className="pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-200 break-all">{PERSONAL_DATA.email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2 text-slate-400 hover:text-white transition-colors cursor-pointer rounded-lg shrink-0"
                  title="Copy Email"
                  aria-label="Copy Email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
                </button>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>Available for AI Engineering opportunities</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Direct Email Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Send Direct Message to Athavan V"
        subtitle="AI Engineer • Chennai, India"
        maxWidth="md"
      >
        {formSubmitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Email Draft Opened</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your mail app should open a pre-filled message to <span className="font-mono text-slate-800 break-words sm:break-normal">{PERSONAL_DATA.email}</span>. If nothing opened, use the button below or copy the address.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {mailtoDraftUrl && (
                <a
                  href={mailtoDraftUrl}
                  className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
                >
                  Open Mail App
                </a>
              )}
              <Button variant="outline" size="md" onClick={handleCopyEmail}>
                {copied ? 'Copied Email' : 'Copy Email Address'}
              </Button>
              <Button variant="secondary" size="md" onClick={handleCloseModal}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && (
              <p role="alert" className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                {formError}
              </p>
            )}
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => {
                  if (formError) setFormError('');
                  setFormData({ ...formData, name: e.target.value });
                }}
                placeholder="e.g. Sarah Jenkins"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1">Your Email</label>
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => {
                  if (formError) setFormError('');
                  setFormData({ ...formData, email: e.target.value });
                }}
                placeholder="e.g. sarah@techcorp.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1">Project or Role Message</label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => {
                  if (formError) setFormError('');
                  setFormData({ ...formData, message: e.target.value });
                }}
                placeholder="Share details about your system requirements, team role, or collaboration idea..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PERSONAL_DATA.email}?subject=Engineering%20Inquiry%20from%20Portfolio`}
                className="text-xs font-medium text-blue-600 hover:underline"
              >
                Or launch email client directly →
              </a>
              <Button variant="primary" size="md" type="submit" iconRight>
                Send Message
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </section>
  );
};
