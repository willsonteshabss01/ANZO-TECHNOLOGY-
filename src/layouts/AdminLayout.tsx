import {
  ArrowLeft,
  Boxes,
  CheckCircle2,
  FileEdit,
  Inbox,
  LayoutDashboard,
  Layers,
  Loader2,
  LogIn,
  LogOut,
  MailCheck,
  Menu,
  RefreshCw,
  ShieldAlert,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import React, { useState } from 'react';
import { BRAND_INFO } from '@/src/assets/brand';
import { LanguageSwitcher } from '@/src/components/LanguageSwitcher';
import { useAuth } from '@/src/hooks/useAuth';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { AdminSectionId } from '@/src/translations';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const { adminSection, setAdminSection, exitAdminPreview } = useNavigation();
  const {
    authReady,
    user,
    isAdmin,
    isBootstrapAdminEmail,
    authActionLoading,
    authError,
    clearAuthError,
    signInWithGoogle,
    signInWithEmailPassword,
    requestPasswordReset,
    resendVerificationEmail,
    refreshAuthUser,
    signOutUser,
  } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [resetMode, setResetMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [verifySent, setVerifySent] = useState(false);

  const navItems: Array<{ id: AdminSectionId; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: t.admin.sections.overview, icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'requests', label: t.admin.sections.requests, icon: <Inbox className="w-4 h-4" /> },
    { id: 'accounts', label: t.admin.sections.accounts, icon: <Users className="w-4 h-4" /> },
    { id: 'services', label: t.admin.sections.services, icon: <Layers className="w-4 h-4" /> },
    { id: 'products', label: t.admin.sections.products, icon: <Boxes className="w-4 h-4" /> },
    { id: 'content', label: t.admin.sections.content, icon: <FileEdit className="w-4 h-4" /> },
    { id: 'profile', label: t.admin.sections.profile, icon: <UserCog className="w-4 h-4" /> },
  ];

  const handleSelectSection = (section: AdminSectionId) => {
    setAdminSection(section);
    setSidebarOpen(false);
  };

  const handleAdminEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    await signInWithEmailPassword(emailInput, passwordInput);
  };

  const handleAdminResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    clearAuthError();
    setResetSent(false);
    const ok = await requestPasswordReset(emailInput);
    if (ok) {
      setResetSent(true);
    }
  };

  const handleResendVerify = async () => {
    setVerifySent(false);
    const ok = await resendVerificationEmail();
    if (ok) {
      setVerifySent(true);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6">
        <Loader2 className="w-7 h-7 text-[#0066FF] animate-spin" aria-hidden="true" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={BRAND_INFO.logoPath}
              alt={BRAND_INFO.name}
              referrerPolicy="no-referrer"
              className="h-7 w-7 object-contain"
            />
            <span className="font-display text-sm font-bold text-[#061838]">
              {BRAND_INFO.name}
            </span>
          </div>
          <LanguageSwitcher compact />
        </header>

        <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#EEF5FF] border border-[#0066FF]/20 flex items-center justify-center shrink-0">
                <img
                  src={BRAND_INFO.logoPath}
                  alt={BRAND_INFO.name}
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0066FF] uppercase tracking-wider">
                  {t.admin.sidebarTitle}
                </p>
                <h1 className="font-display text-xl font-bold text-[#061838]">
                  {resetMode ? t.admin.resetTitle : t.admin.authGateTitle}
                </h1>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {resetMode ? t.admin.resetSubtitle : t.admin.authGateSubtitle}
            </p>

            {authError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
              >
                {authError}
              </div>
            )}

            {resetMode ? (
              <form onSubmit={handleAdminResetPassword} className="space-y-4">
                {resetSent ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                    {t.admin.resetLinkSentNotice}
                  </div>
                ) : (
                  <>
                    <div>
                      <label htmlFor="admin-reset-email" className="block text-xs font-semibold text-[#061838]">
                        {t.admin.emailLabel}
                      </label>
                      <input
                        id="admin-reset-email"
                        type="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="willsontesha01@gmail.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={authActionLoading}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                    >
                      {authActionLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                      <span>{t.admin.sendResetLinkButton}</span>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setResetMode(false);
                    setResetSent(false);
                    clearAuthError();
                  }}
                  className="w-full text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                >
                  {t.admin.backToSignIn}
                </button>
              </form>
            ) : (
              <>
                <form onSubmit={handleAdminEmailSignIn} className="space-y-4">
                  <div>
                    <label htmlFor="admin-email" className="block text-xs font-semibold text-[#061838]">
                      {t.admin.emailLabel}
                    </label>
                    <input
                      id="admin-email"
                      type="email"
                      required
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="willsontesha01@gmail.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="admin-password" className="block text-xs font-semibold text-[#061838]">
                        {t.admin.passwordLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetMode(true);
                          clearAuthError();
                        }}
                        className="text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                      >
                        {t.admin.forgotPasswordLink}
                      </button>
                    </div>
                    <input
                      id="admin-password"
                      type="password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authActionLoading}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    {authActionLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>
                      {authActionLoading ? t.admin.signingInLabel : t.admin.signInEmailButton}
                    </span>
                  </button>
                </form>

                <div className="relative flex items-center">
                  <div className="flex-grow border-t border-slate-200" />
                  <span className="shrink mx-3 text-xs text-slate-400 uppercase">
                    {t.admin.orDivider}
                  </span>
                  <div className="flex-grow border-t border-slate-200" />
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={signInWithGoogle}
                    disabled={authActionLoading}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-[#061838] bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" aria-hidden="true" />
                    <span>{t.admin.signInGoogleButton}</span>
                  </button>

                  <button
                    type="button"
                    onClick={exitAdminPreview}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.admin.backToSite}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    );
  }

  if (isBootstrapAdminEmail && !user.emailVerified) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={BRAND_INFO.logoPath}
              alt={BRAND_INFO.name}
              referrerPolicy="no-referrer"
              className="h-7 w-7 object-contain"
            />
            <span className="font-display text-sm font-bold text-[#061838]">
              {BRAND_INFO.name}
            </span>
          </div>
          <LanguageSwitcher compact />
        </header>

        <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-white p-7 sm:p-9 space-y-5">
            <div className="flex items-start gap-3">
              <MailCheck className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h1 className="font-display text-xl font-bold text-[#061838]">
                  {t.admin.verifyEmailTitle}
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {t.admin.verifyEmailBody}
                </p>
                {user.email && (
                  <p className="mt-2 font-mono text-xs text-slate-500">{user.email}</p>
                )}
              </div>
            </div>

            {verifySent && (
              <p className="text-xs font-medium text-emerald-700">{t.admin.verifySentNotice}</p>
            )}

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={authActionLoading}
                onClick={handleResendVerify}
                className="w-full px-4 py-2.5 text-xs font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
              >
                {t.admin.resendVerifyButton}
              </button>
              <button
                type="button"
                disabled={authActionLoading}
                onClick={refreshAuthUser}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.admin.refreshVerifyButton}</span>
              </button>
              <button
                type="button"
                onClick={signInWithGoogle}
                className="w-full px-4 py-2.5 text-xs font-semibold text-[#061838] border border-slate-300 bg-white hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                {t.admin.signInGoogleButton}
              </button>
              <button
                type="button"
                onClick={signOutUser}
                className="w-full px-4 py-2 text-xs font-medium text-slate-500 hover:text-[#061838] cursor-pointer"
              >
                {t.admin.signOutButton}
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={BRAND_INFO.logoPath}
              alt={BRAND_INFO.name}
              referrerPolicy="no-referrer"
              className="h-7 w-7 object-contain"
            />
            <span className="font-display text-sm font-bold text-[#061838]">
              {BRAND_INFO.name}
            </span>
          </div>
          <LanguageSwitcher compact />
        </header>

        <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md rounded-2xl border border-amber-200 bg-white p-7 sm:p-9 space-y-5">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h1 className="font-display text-xl font-bold text-[#061838]">
                  {t.admin.accessDeniedTitle}
                </h1>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {t.admin.accessDeniedBody}
                </p>
                {user.email && (
                  <p className="mt-2 font-mono text-xs text-slate-500">{user.email}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={signOutUser}
                disabled={authActionLoading}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#061838] hover:bg-[#0B224B] rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.admin.signOutButton}</span>
              </button>
              <button
                type="button"
                onClick={exitAdminPreview}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.admin.backToSite}</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#061838] flex flex-col lg:flex-row overflow-x-clip">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-slate-200">
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-slate-200">
          <img
            src={BRAND_INFO.logoPath}
            alt={BRAND_INFO.name}
            referrerPolicy="no-referrer"
            className="h-7 w-7 object-contain"
          />
          <span className="font-display text-sm font-bold tracking-tight text-[#061838] truncate">
            {t.admin.sidebarTitle}
          </span>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = adminSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSection(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#EEF5FF] text-[#0066FF]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#061838]'
                }`}
              >
                <span className="shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-2">
          <button
            type="button"
            onClick={signOutUser}
            disabled={authActionLoading}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.admin.signOutButton}</span>
          </button>
          <button
            type="button"
            onClick={exitAdminPreview}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.admin.backToSite}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle admin menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-[#061838] hover:bg-slate-50 cursor-pointer"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 truncate">
                {t.admin.sidebarTitle} / {t.admin.sections[adminSection]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-block text-xs font-medium text-emerald-700">
              {t.admin.previewBadge}
            </span>
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={exitAdminPreview}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.home}</span>
            </button>
          </div>
        </header>

        {/* Mobile Sidebar Drawer */}
        {sidebarOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const active = adminSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EEF5FF] text-[#0066FF]'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={signOutUser}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{t.admin.signOutButton}</span>
            </button>
          </div>
        )}

        {/* Live Firestore Connection Banner */}
        <div className="px-4 sm:px-6 lg:px-8 pt-6">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3.5 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-emerald-950">
              <p className="font-semibold">{t.admin.previewBannerTitle}</p>
              <p className="mt-0.5 text-emerald-900 leading-relaxed">{t.admin.previewBannerBody}</p>
            </div>
          </div>
        </div>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
