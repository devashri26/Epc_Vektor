import React, { useState } from 'react';
import { Mail, Phone, Globe, CheckCircle2, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    businessEmail: '',
    phoneNumber: '',
    industry: 'Oil & Gas',
    customIndustry: '',
    requirement: 'P&ID to EPC Deliverables Overview',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');

  const isFormServiceLive = false;

  const industriesList = [
    'Oil & Gas',
    'Refineries',
    'Petrochemical Plants',
    'Chemical Industries',
    'Power Plants',
    'Water Treatment',
    'Pharmaceutical Industries',
    'EPC Engineering Consultants',
    'Other Process Industry',
    'Others'
  ];

  const requirementsList = [
    'P&ID to EPC Deliverables Overview',
    'Instrument Index Automation',
    'Piping Line List & MTO Extraction',
    'Offline-Capable Deployment Discussion',
    'Product Demonstration Request'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'industry' && value !== 'Others' ? { customIndustry: '' } : {})
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (!formData.name.trim() || !formData.company.trim() || !formData.businessEmail.trim()) {
      setValidationError('Please complete all required fields (Name, Company, and Business Email).');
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

    const submittedPayload = {
      ...formData,
      industry: formData.industry === 'Others' ? formData.customIndustry.trim() : formData.industry
    };
    void submittedPayload;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
    }, 600);
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* Header */}
      <section className="bg-[#0B121C] text-white pt-14 pb-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E90FF] block">
              Contact Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-display tracking-tight">
              Let's Discuss Your Engineering Automation Requirements
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Interested in exploring intelligent P&ID and EPC automation? Reach out to schedule an overview or technical discussion.
            </p>
          </div>
        </div>
      </section>

      {/* Form & Contact Details */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white">
            <div className="mb-5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <span>
                {isFormServiceLive
                  ? 'Connected to live email dispatch.'
                  : `Form is currently in local validation mode (configured destination placeholder: ${COMPANY_INFO.contactEmail}).`}
              </span>
            </div>

            {formSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 font-display">Inquiry Validated</h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, {formData.name}. Your details for {formData.company} have been validated.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      name: '',
                      company: '',
                      businessEmail: '',
                      phoneNumber: '',
                      industry: 'Oil & Gas',
                      customIndustry: '',
                      requirement: 'P&ID to EPC Deliverables Overview',
                      message: ''
                    });
                  }}
                  className="px-4 py-2 rounded border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {validationError && (
                  <div className="p-3 rounded bg-red-50 border border-red-200 text-red-700 text-xs">
                    {validationError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      required
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#1E5894] focus:outline-none"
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
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#1E5894] focus:outline-none"
                    />
                  </div>

                  <div>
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
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#1E5894] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="Optional"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#1E5894] focus:outline-none"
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
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:border-[#1E5894] focus:outline-none"
                    >
                      {industriesList.map(ind => (
                        <option key={ind} value={ind}>{ind}</option>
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
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#1E5894] focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Requirement
                    </label>
                    <select
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:border-[#1E5894] focus:outline-none"
                    >
                      {requirementsList.map(req => (
                        <option key={req} value={req}>{req}</option>
                      ))}
                    </select>
                  </div>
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
                    placeholder="Share a brief overview of your engineering workflow requirements..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:border-[#1E5894] focus:outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-lg bg-[#4B74FF] hover:bg-[#3A63EB] text-white font-semibold text-sm transition-colors"
                >
                  {submitting ? 'Validating...' : 'Request a Demo'}
                </button>
              </form>
            )}
          </div>

          {/* Contact Information Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-[#0B121C] text-white space-y-5">
              <h3 className="text-lg font-bold font-display text-white">Contact Information</h3>
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{COMPANY_INFO.contactEmail}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{COMPANY_INFO.contactPhone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{COMPANY_INFO.location}</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 pt-4 border-t border-slate-800 leading-relaxed">
                Contact details shown above are configurable placeholders. Product demonstrations are conducted under mutual non-disclosure.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
