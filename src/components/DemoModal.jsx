import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function DemoModal({ isOpen, onClose, initialSubject = '' }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    businessEmail: '',
    industry: 'Oil & Gas',
    customIndustry: '',
    message: initialSubject ? `Interested in: ${initialSubject}` : ''
  });

  useEffect(() => {
    if (initialSubject) {
      setFormData(prev => ({
        ...prev,
        message: `Interested in: ${initialSubject}`
      }));
    }
  }, [initialSubject]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const industriesList = [
    'Oil & Gas',
    'Refineries',
    'Petrochemical Plants',
    'Chemical Industries',
    'Power Plants',
    'Water Treatment',
    'Pharmaceutical Industries',
    'EPC Engineering Consultants',
    'Others'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'industry' && value !== 'Others' ? { customIndustry: '' } : {})
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.company.trim() || !formData.businessEmail.trim()) {
      setErrorMsg('Please fill in Full Name, Company, and Business Email.');
      return;
    }

    if (formData.industry === 'Others' && !formData.customIndustry.trim()) {
      setErrorMsg('Please specify your industry.');
      return;
    }

    const resolvedIndustry = formData.industry === 'Others' ? formData.customIndustry.trim() : formData.industry;

    setIsSubmitting(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_INFO.contactEmail}`, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `Kshipr EPC Demo Request - ${formData.company}`,
          _template: 'table',
          _captcha: 'false',
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.businessEmail.trim(),
          industry: resolvedIndustry,
          message: formData.message.trim() || 'Demo request submitted'
        })
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'Submission failed');
      }

      setIsSubmitted(true);
    } catch (err) {
      if (err.message && err.message.toLowerCase().includes('activat')) {
        setErrorMsg(`Activation required: Please open ${COMPANY_INFO.contactEmail} (check Inbox & Spam) and click "Activate Form" in the email from FormSubmit.`);
      } else {
        const mailSubject = encodeURIComponent(`Kshipr EPC Demo Request - ${formData.company}`);
        const mailBody = encodeURIComponent(
          `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.businessEmail}\nIndustry: ${resolvedIndustry}\nMessage: ${formData.message}`
        );
        setErrorMsg(`Email service timed out or is blocked. Opening your email app for ${COMPANY_INFO.contactEmail}.`);
        window.location.href = `mailto:${COMPANY_INFO.contactEmail}?subject=${mailSubject}&body=${mailBody}`;
      }
    } finally {
      clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        
        <div className="bg-[#101B28] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold font-display text-white">Request a Demo</h3>
            <p className="text-xs text-slate-400">Kshipr EPC Engineering Solutions</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 font-display">Request Sent</h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto">
                Thank you, {formData.name}. Your demo request for {formData.company} has been sent to our team.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-5 py-2 rounded-lg bg-[#142B45] text-white text-xs font-semibold"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-2.5 rounded bg-red-50 border border-red-200 text-red-700 text-xs">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Company *</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Business Email *</label>
                <input
                  type="email"
                  name="businessEmail"
                  value={formData.businessEmail}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Industry</label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:border-[#28639A] focus:outline-none"
                >
                  {industriesList.map(ind => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>

              {formData.industry === 'Others' && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Please Specify Your Industry *
                  </label>
                  <input
                    type="text"
                    name="customIndustry"
                    value={formData.customIndustry}
                    onChange={handleChange}
                    placeholder="Enter your industry"
                    required
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Message (Optional)</label>
                <textarea
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-lg bg-[#28639A] hover:bg-[#142B45] text-white font-semibold text-xs transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending...' : 'Submit Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
