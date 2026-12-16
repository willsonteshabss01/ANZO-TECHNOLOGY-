import { AlertCircle, CheckCircle2, Info, Loader2, Mail, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { BRAND_INFO } from '@/src/assets/brand';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { submitCustomerRequest } from '@/src/services/firestoreService';
import {
  RequestFormErrors,
  RequestFormValues,
  validateRequestForm,
} from '@/src/services/requestValidation';
import { PreferredContactMethod, RequestType } from '@/src/translations';
import { getMailtoLink, getOfficeWhatsAppLink, getTelLink } from '@/src/utils/contactLinks';

export function RequestPage() {
  const { t, language } = useLanguage();
  const { requestPrefill } = useNavigation();

  const [values, setValues] = useState<RequestFormValues>(() => ({
    requestType: requestPrefill.type,
    fullName: '',
    phone: '',
    email: '',
    organization: '',
    category: requestPrefill.category ?? '',
    extraDetail: t.requestPage.types[requestPrefill.type].extraFieldOptions[0] ?? '',
    description: '',
    preferredContact: 'whatsapp',
  }));

  const [errors, setErrors] = useState<RequestFormErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState<
    (RequestFormValues & { referenceCode: string }) | null
  >(null);

  useEffect(() => {
    const typeConfig = t.requestPage.types[requestPrefill.type];
    setValues((prev) => ({
      ...prev,
      requestType: requestPrefill.type,
      category: requestPrefill.category ?? '',
      extraDetail: typeConfig.extraFieldOptions[0] ?? '',
    }));
    setSubmittedPreview(null);
    setErrors({});
    setHasAttemptedSubmit(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestPrefill]);

  const activeTypeConfig = t.requestPage.types[values.requestType];

  const categoryOptions: string[] =
    values.requestType === 'service'
      ? t.servicesPage.items.map((s) => s.title)
      : values.requestType === 'training'
      ? t.requestPage.trainingCategories
      : t.requestPage.ideaCategories;

  const handleTypeChange = (nextType: RequestType) => {
    const nextConfig = t.requestPage.types[nextType];
    setValues((prev) => ({
      ...prev,
      requestType: nextType,
      category: '',
      extraDetail: nextConfig.extraFieldOptions[0] ?? '',
    }));
    setErrors({});
    setHasAttemptedSubmit(false);
    setSubmittedPreview(null);
  };

  const updateField = <K extends keyof RequestFormValues>(
    field: K,
    value: RequestFormValues[K]
  ) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (hasAttemptedSubmit) {
      setErrors(validateRequestForm(updated, t.requestPage.validation));
    }
  };

  const handleReset = () => {
    setValues({
      requestType: values.requestType,
      fullName: '',
      phone: '',
      email: '',
      organization: '',
      category: '',
      extraDetail: activeTypeConfig.extraFieldOptions[0] ?? '',
      description: '',
      preferredContact: 'whatsapp',
    });
    setErrors({});
    setHasAttemptedSubmit(false);
    setSubmitError(null);
    setSubmittedPreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);
    setSubmitError(null);
    const nextErrors = validateRequestForm(values, t.requestPage.validation);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const { referenceCode } = await submitCustomerRequest(values, language);
      setSubmittedPreview({
        ...values,
        referenceCode,
      });
    } catch {
      setSubmitError(t.requestPage.fields.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const requestTypeTabs: RequestType[] = ['service', 'training', 'idea'];
  const contactMethods: PreferredContactMethod[] = ['whatsapp', 'phone', 'email'];

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
            {t.requestPage.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#061838] max-w-3xl [text-wrap:balance]">
            {t.requestPage.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            {t.requestPage.subtitle}
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 max-w-3xl space-y-3">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#0066FF] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.requestPage.phaseNotice}
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <a
                href={getOfficeWhatsAppLink(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 inline-flex items-center gap-1.5 font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp ({BRAND_INFO.phoneDisplay})</span>
              </a>
              <a
                href={getTelLink()}
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-[#061838] hover:border-[#0066FF] inline-flex items-center gap-1.5 font-medium transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#0066FF]" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              <a
                href={getMailtoLink('ANZO TECHNOLOGIES Request')}
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-[#061838] hover:border-[#0066FF] inline-flex items-center gap-1.5 font-medium transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#0066FF]" aria-hidden="true" />
                <span>{BRAND_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Request Type Selector */}
          <div className="mb-8">
            <p className="text-xs font-semibold text-slate-600 mb-3">
              {t.requestPage.typeSelectorLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {requestTypeTabs.map((typeKey) => {
                const isSelected = values.requestType === typeKey;
                const item = t.requestPage.types[typeKey];
                return (
                  <button
                    key={typeKey}
                    type="button"
                    onClick={() => handleTypeChange(typeKey)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#0066FF] bg-white ring-1 ring-[#0066FF]'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <p
                      className={`font-display text-sm font-bold ${
                        isSelected ? 'text-[#0066FF]' : 'text-[#061838]'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {submittedPreview ? (
            <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-10 space-y-6">
              <div className="flex items-start gap-3.5">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#061838]">
                    {t.requestPage.previewSuccess.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {t.requestPage.previewSuccess.notice}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {t.requestPage.previewSuccess.summaryHeading}
                </h3>

                <dl className="mt-4 divide-y divide-slate-200 text-sm">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.referenceLabel}
                    </dt>
                    <dd className="sm:col-span-2 font-mono font-medium text-[#061838] tabular-nums">
                      {submittedPreview.referenceCode}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.typeLabel}
                    </dt>
                    <dd className="sm:col-span-2 font-semibold text-[#061838]">
                      {t.requestPage.types[submittedPreview.requestType].label}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.nameLabel}
                    </dt>
                    <dd className="sm:col-span-2 text-[#061838]">
                      {submittedPreview.fullName}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.contactLabel}
                    </dt>
                    <dd className="sm:col-span-2 text-[#061838]">
                      {submittedPreview.phone} · {submittedPreview.email}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.organizationLabel}
                    </dt>
                    <dd className="sm:col-span-2 text-[#061838]">
                      {submittedPreview.organization.trim() ||
                        t.requestPage.previewSuccess.noneProvided}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.categoryLabel}
                    </dt>
                    <dd className="sm:col-span-2 text-[#061838]">
                      {submittedPreview.category}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.extraLabel}
                    </dt>
                    <dd className="sm:col-span-2 text-[#061838]">
                      {submittedPreview.extraDetail}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.preferredMethodLabel}
                    </dt>
                    <dd className="sm:col-span-2 text-[#061838]">
                      {t.requestPage.fields.contactMethods[submittedPreview.preferredContact]}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                    <dt className="font-medium text-slate-500">
                      {t.requestPage.previewSuccess.descriptionLabel}
                    </dt>
                    <dd className="sm:col-span-2 text-slate-700 whitespace-pre-wrap">
                      {submittedPreview.description}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={getOfficeWhatsAppLink(
                    language,
                    language === 'sw'
                      ? `Habari ANZO TECHNOLOGIES, nimetuma ombi (${submittedPreview.referenceCode}) kuhusu ${submittedPreview.category}. Jina langu ni ${submittedPreview.fullName}.`
                      : `Hello ANZO TECHNOLOGIES, I submitted request ${submittedPreview.referenceCode} for ${submittedPreview.category}. My name is ${submittedPreview.fullName}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {language === 'sw'
                      ? 'Endelea WhatsApp na Ofisi'
                      : 'Follow Up on Office WhatsApp'}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{t.requestPage.previewSuccess.submitAnotherButton}</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6"
            >
              {hasAttemptedSubmit && Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.requestPage.validation.fixErrorsNotice}</span>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="req-fullname"
                    className="block text-sm font-semibold text-[#061838]"
                  >
                    {t.requestPage.fields.fullName} *
                  </label>
                  <input
                    id="req-fullname"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder={t.requestPage.fields.fullNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#061838] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/25 ${
                      errors.fullName
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0066FF]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-phone"
                    className="block text-sm font-semibold text-[#061838]"
                  >
                    {t.requestPage.fields.phone} *
                  </label>
                  <input
                    id="req-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder={t.requestPage.fields.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#061838] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/25 ${
                      errors.phone
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0066FF]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="req-email"
                    className="block text-sm font-semibold text-[#061838]"
                  >
                    {t.requestPage.fields.email} *
                  </label>
                  <input
                    id="req-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder={t.requestPage.fields.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#061838] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/25 ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0066FF]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-org"
                    className="block text-sm font-semibold text-[#061838]"
                  >
                    {t.requestPage.fields.organization}{' '}
                    <span className="text-xs font-normal text-slate-500">
                      ({t.requestPage.fields.optionalTag})
                    </span>
                  </label>
                  <input
                    id="req-org"
                    type="text"
                    value={values.organization}
                    onChange={(e) => updateField('organization', e.target.value)}
                    placeholder={t.requestPage.fields.organizationPlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] placeholder:text-slate-400 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/25"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="req-category"
                    className="block text-sm font-semibold text-[#061838]"
                  >
                    {activeTypeConfig.categoryLabel} *
                  </label>
                  <select
                    id="req-category"
                    value={values.category}
                    onChange={(e) => updateField('category', e.target.value)}
                    aria-invalid={Boolean(errors.category)}
                    className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/25 ${
                      errors.category
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-300 focus:border-[#0066FF]'
                    }`}
                  >
                    <option value="">{t.requestPage.fields.categoryPlaceholder}</option>
                    {categoryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.category}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-extra"
                    className="block text-sm font-semibold text-[#061838]"
                  >
                    {activeTypeConfig.extraFieldLabel}
                  </label>
                  <select
                    id="req-extra"
                    value={values.extraDetail}
                    onChange={(e) => updateField('extraDetail', e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/25"
                  >
                    {activeTypeConfig.extraFieldOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-description"
                  className="block text-sm font-semibold text-[#061838]"
                >
                  {activeTypeConfig.descriptionLabel} *
                </label>
                <textarea
                  id="req-description"
                  rows={5}
                  value={values.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder={activeTypeConfig.descriptionPlaceholder}
                  aria-invalid={Boolean(errors.description)}
                  className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#061838] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/25 ${
                    errors.description
                      ? 'border-red-400 focus:border-red-500'
                      : 'border-slate-300 focus:border-[#0066FF]'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">{errors.description}</p>
                )}
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#061838] mb-2.5">
                  {t.requestPage.fields.preferredContact}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {contactMethods.map((method) => {
                    const selected = values.preferredContact === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => updateField('preferredContact', method)}
                        aria-pressed={selected}
                        className={`min-h-[44px] py-2.5 px-3 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#0066FF] bg-[#EEF5FF] text-[#0066FF]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {t.requestPage.fields.contactMethods[method]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#061838] disabled:opacity-50 cursor-pointer"
                >
                  {t.requestPage.fields.resetButton}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>
                    {isSubmitting
                      ? t.requestPage.fields.submittingButton
                      : t.requestPage.fields.submitButton}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
