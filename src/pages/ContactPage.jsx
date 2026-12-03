import React, { useState } from 'react';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    businessEmail: '',
    industry: 'Oil & Gas',
    customIndustry: '',
    requirement: 'Platform Overview / Request a Demo',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');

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

  const requirementsList = [
    'Platform Overview / Request a Demo',
    'Tools for Specific Needs',
    'Engineering Services',
    'General Enquiry'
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
    setValidationError('');

    if (!formData.name.trim() || !formData.company.trim() || !formData.businessEmail.trim()) {
      setValidationError('Please complete all required fields (Full Name, Company, and Business Email).');
      return;
    }

    if (!formData.businessEmail.includes('@') || !formData.businessEmail.includes('.')) {
      setValidationError('Please enter a valid business email address.');
      return;
    }

    if (formData.industry === 'Others' && !formData.customIndustry.trim()) {
      setValidationError('Please specify your industry.');
      return;
    }

    const resolvedIndustry = formData.industry === 'Others' ? formData.customIndustry.trim() : formData.industry;

    setSubmitting(true);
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
          _subject: `Kshipr EPC Enquiry - ${formData.company}`,
          _template: 'table',
          _captcha: 'false',
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.businessEmail.trim(),
          industry: resolvedIndustry,
          requirement: formData.requirement,
          message: formData.message.trim() || 'No additional message'
        })
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'Submission failed');
      }

      setFormSubmitted(true);
    } catch (err) {
      if (err.message && err.message.toLowerCase().includes('activat')) {
        setValidationError(
          `Activation required: Please open ${COMPANY_INFO.contactEmail} (check Inbox & Spam) and click "Activate Form" in the email from FormSubmit.`
        );
      } else {
        const mailSubject = encodeURIComponent(`Kshipr EPC Enquiry - ${formData.company}`);
        const mailBody = encodeURIComponent(
          `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.businessEmail}\nIndustry: ${resolvedIndustry}\nRequirement: ${formData.requirement}\nMessage: ${formData.message}`
        );
        setValidationError(
          `Email service timed out or is blocked. Please email us directly at ${COMPANY_INFO.contactEmail}.`
        );
        window.location.href = `mailto:${COMPANY_INFO.contactEmail}?subject=${mailSubject}&body=${mailBody}`;
      }
    } finally {
      clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#101B28] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Let's Discuss Your Requirements
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Tell us what your engineering documentation needs. Our team will connect with you.
            </p>
          </div>
        </div>
      </section>

      {/* Form & Contact Details */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-2xl border border-slate-200 bg-white shadow-subtle">
            {formSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-[#142B45] font-display">Enquiry Sent</h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, {formData.name}. Your enquiry for {formData.company} has been sent to our team.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      name: '',
                      company: '',
                      businessEmail: '',
                      industry: 'Oil & Gas',
                      customIndustry: '',
                      requirement: 'Platform Overview / Request a Demo',
                      message: ''
                    });
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {validationError && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
                    {validationError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      required
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Company <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Company Name"
                      required
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Business Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="businessEmail"
                      value={formData.businessEmail}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      required
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Industry
                    </label>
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

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Requirement
                    </label>
                    <select
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:border-[#28639A] focus:outline-none"
                    >
                      {requirementsList.map(req => (
                        <option key={req} value={req}>{req}</option>
                      ))}
                    </select>
                  </div>

                  {formData.industry === 'Others' && (
                    <div className="sm:col-span-2">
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
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your engineering documentation requirements..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#28639A] focus:outline-none resize-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-lg bg-[#142B45] hover:bg-[#28639A] text-white font-semibold text-sm transition-colors disabled:opacity-60"
                  >
                    {submitting ? 'Sending...' : 'Request a Demo'}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-[#142B45] font-semibold text-sm transition-colors disabled:opacity-60"
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-5">
            <div className="p-7 rounded-2xl bg-[#101B28] text-white space-y-5 shadow-card">
              <h2 className="text-lg font-bold font-display text-white">Contact Details</h2>
              <div className="space-y-4 text-sm text-slate-300">
                <a
                  href={`mailto:${COMPANY_INFO.contactEmail}`}
                  className="flex items-center space-x-3 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#6E90FF] shrink-0" />
                  <span className="break-all">{COMPANY_INFO.contactEmail}</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.contactPhone}`}
                  className="flex items-center space-x-3 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6E90FF] shrink-0" />
                  <span>{COMPANY_INFO.contactPhone}</span>
                </a>
              </div>
              <p className="text-xs text-slate-400 pt-4 border-t border-slate-800 leading-relaxed">
                Reach out directly by email or phone, or submit the form to send your enquiry directly to our inbox.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
