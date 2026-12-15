import {
  AlertCircle,
  CheckCircle2,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogIn,
  LogOut,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';

type AccountAuthTab = 'signin' | 'signup' | 'reset';

export function AccountPage() {
  const { t } = useLanguage();
  const { openAdminPreview } = useNavigation();
  const {
    authReady,
    user,
    userProfile,
    isAdmin,
    authActionLoading,
    authError,
    clearAuthError,
    signInWithGoogle,
    signInWithEmailPassword,
    createAccountWithEmail,
    requestPasswordReset,
    resendVerificationEmail,
    refreshAuthUser,
    saveOwnProfile,
    signOutUser,
  } = useAuth();

  const [tab, setTab] = useState<AccountAuthTab>('signin');
  const [localError, setLocalError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [verifySent, setVerifySent] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');

  const [editFullName, setEditFullName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editOrganization, setEditOrganization] = useState('');

  useEffect(() => {
    if (userProfile) {
      setEditFullName(userProfile.fullName);
      setEditPhone(userProfile.phone);
      setEditOrganization(userProfile.organization);
    } else if (user) {
      setEditFullName(user.displayName ?? '');
    }
  }, [userProfile, user]);

  const switchTab = (next: AccountAuthTab) => {
    setTab(next);
    setLocalError(null);
    setResetSent(false);
    setSignupSuccess(false);
    clearAuthError();
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    clearAuthError();
    if (!email.trim() || !email.includes('@')) {
      setLocalError(t.accountPage.feedback.emailRequired);
      return;
    }
    if (!password) {
      setLocalError(t.accountPage.feedback.passwordTooShort);
      return;
    }
    await signInWithEmailPassword(email, password);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setSignupSuccess(false);
    clearAuthError();

    if (fullName.trim().length < 2) {
      setLocalError(t.accountPage.feedback.nameRequired);
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setLocalError(t.accountPage.feedback.emailRequired);
      return;
    }
    if (password.length < 6) {
      setLocalError(t.accountPage.feedback.passwordTooShort);
      return;
    }
    if (password !== confirmPassword) {
      setLocalError(t.accountPage.feedback.passwordMismatch);
      return;
    }

    const ok = await createAccountWithEmail({
      fullName,
      email,
      phone,
      organization,
      password,
    });
    if (ok) {
      setSignupSuccess(true);
      setPassword('');
      setConfirmPassword('');
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setResetSent(false);
    clearAuthError();

    if (!email.trim() || !email.includes('@')) {
      setLocalError(t.accountPage.feedback.emailRequired);
      return;
    }
    const ok = await requestPasswordReset(email);
    if (ok) {
      setResetSent(true);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setProfileSaved(false);
    if (editFullName.trim().length < 2) {
      setLocalError(t.accountPage.feedback.nameRequired);
      return;
    }
    const ok = await saveOwnProfile({
      fullName: editFullName,
      phone: editPhone,
      organization: editOrganization,
    });
    if (ok) {
      setProfileSaved(true);
    }
  };

  const handleResendVerify = async () => {
    setVerifySent(false);
    const ok = await resendVerificationEmail();
    if (ok) {
      setVerifySent(true);
    }
  };

  const activeError = localError || authError;

  return (
    <div>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <p className="text-xs font-semibold tracking-wide text-[#0066FF]">
            {t.accountPage.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#061838] max-w-3xl [text-wrap:balance]">
            {t.accountPage.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            {t.accountPage.subtitle}
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 max-w-3xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0066FF] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t.accountPage.securityBanner}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {!authReady ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 flex justify-center">
              <Loader2 className="w-6 h-6 text-[#0066FF] animate-spin" aria-hidden="true" />
            </div>
          ) : user ? (
            <div className="space-y-6">
              {signupSuccess && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3 text-sm text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.accountPage.feedback.accountCreatedNotice}</span>
                </div>
              )}

              {!user.emailVerified && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <MailCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="text-sm font-bold text-amber-950">
                        {t.accountPage.feedback.verificationPendingTitle}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-amber-900 leading-relaxed">
                        {t.accountPage.feedback.verificationPendingBody}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      disabled={authActionLoading}
                      onClick={handleResendVerify}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                    >
                      {t.accountPage.actions.resendVerificationButton}
                    </button>
                    <button
                      type="button"
                      disabled={authActionLoading}
                      onClick={refreshAuthUser}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-950 bg-white border border-amber-300 hover:bg-amber-100 disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.accountPage.actions.refreshStatusButton}</span>
                    </button>
                  </div>
                  {verifySent && (
                    <p className="text-xs font-medium text-emerald-800">
                      {t.accountPage.feedback.verificationSentNotice}
                    </p>
                  )}
                </div>
              )}

              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#061838]">
                      {t.accountPage.profile.heading}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">{user.email}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                        user.emailVerified
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {user.emailVerified
                        ? t.accountPage.feedback.verifiedBadge
                        : t.accountPage.feedback.unverifiedBadge}
                    </span>
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => openAdminPreview('overview')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors cursor-pointer"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.accountPage.actions.openAdminButton}</span>
                      </button>
                    )}
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs sm:text-sm">
                  <div>
                    <dt className="text-slate-500 font-medium">{t.accountPage.profile.roleLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#061838]">
                      {isAdmin
                        ? t.accountPage.profile.adminRole
                        : t.accountPage.profile.clientRole}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 font-medium">{t.accountPage.profile.statusLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-emerald-700">
                      {userProfile?.status === 'suspended'
                        ? t.accountPage.profile.suspendedStatus
                        : t.accountPage.profile.activeStatus}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 font-medium">{t.accountPage.profile.providerLabel}</dt>
                    <dd className="mt-0.5 text-[#061838]">
                      {userProfile?.authProvider === 'google' ? 'Google' : 'Email & Password'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 font-medium">{t.accountPage.profile.uidLabel}</dt>
                    <dd className="mt-0.5 font-mono text-xs text-slate-600 truncate">{user.uid}</dd>
                  </div>
                </dl>

                {activeError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{activeError}</span>
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="acc-edit-name" className="block text-sm font-semibold text-[#061838]">
                        {t.accountPage.fields.fullName}
                      </label>
                      <input
                        id="acc-edit-name"
                        type="text"
                        value={editFullName}
                        onChange={(e) => {
                          setEditFullName(e.target.value);
                          setProfileSaved(false);
                        }}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                      />
                    </div>
                    <div>
                      <label htmlFor="acc-edit-phone" className="block text-sm font-semibold text-[#061838]">
                        {t.accountPage.fields.phone}
                      </label>
                      <input
                        id="acc-edit-phone"
                        type="tel"
                        value={editPhone}
                        onChange={(e) => {
                          setEditPhone(e.target.value);
                          setProfileSaved(false);
                        }}
                        placeholder={t.accountPage.fields.phonePlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="acc-edit-org" className="block text-sm font-semibold text-[#061838]">
                      {t.accountPage.fields.organization}
                    </label>
                    <input
                      id="acc-edit-org"
                      type="text"
                      value={editOrganization}
                      onChange={(e) => {
                        setEditOrganization(e.target.value);
                        setProfileSaved(false);
                      }}
                      placeholder={t.accountPage.fields.organizationPlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                    />
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={signOutUser}
                      disabled={authActionLoading}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.accountPage.actions.signOutButton}</span>
                    </button>

                    <div className="flex items-center gap-3">
                      {profileSaved && (
                        <span className="text-xs font-medium text-emerald-700">
                          {t.accountPage.feedback.profileSavedNotice}
                        </span>
                      )}
                      <button
                        type="submit"
                        disabled={authActionLoading}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                      >
                        {authActionLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                        <span>
                          {authActionLoading
                            ? t.accountPage.actions.savingProfileButton
                            : t.accountPage.actions.saveProfileButton}
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
              {/* Tabs */}
              <div className="grid grid-cols-3 border-b border-slate-200 bg-[#F8FAFC]">
                {(
                  [
                    { id: 'signin', label: t.accountPage.tabs.signin, icon: <LogIn className="w-4 h-4" /> },
                    { id: 'signup', label: t.accountPage.tabs.signup, icon: <UserPlus className="w-4 h-4" /> },
                    { id: 'reset', label: t.accountPage.tabs.reset, icon: <KeyRound className="w-4 h-4" /> },
                  ] as const
                ).map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => switchTab(item.id)}
                      className={`py-3.5 px-3 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0066FF] bg-white text-[#0066FF]'
                          : 'border-transparent text-slate-600 hover:text-[#061838]'
                      }`}
                    >
                      <span aria-hidden="true">{item.icon}</span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                {activeError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{activeError}</span>
                  </div>
                )}

                {tab === 'signin' && (
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div>
                      <label htmlFor="acc-signin-email" className="block text-sm font-semibold text-[#061838]">
                        {t.accountPage.fields.email}
                      </label>
                      <input
                        id="acc-signin-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.accountPage.fields.emailPlaceholder}
                        required
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <label htmlFor="acc-signin-pass" className="block text-sm font-semibold text-[#061838]">
                          {t.accountPage.fields.password}
                        </label>
                        <button
                          type="button"
                          onClick={() => switchTab('reset')}
                          className="text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                        >
                          {t.accountPage.actions.forgotPasswordLink}
                        </button>
                      </div>
                      <input
                        id="acc-signin-pass"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={t.accountPage.fields.passwordPlaceholder}
                        required
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={authActionLoading}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                    >
                      {authActionLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                      <span>
                        {authActionLoading
                          ? t.accountPage.actions.signingInButton
                          : t.accountPage.actions.signInButton}
                      </span>
                    </button>
                  </form>
                )}

                {tab === 'signup' && (
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="acc-signup-name" className="block text-sm font-semibold text-[#061838]">
                          {t.accountPage.fields.fullName} *
                        </label>
                        <input
                          id="acc-signup-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={t.accountPage.fields.fullNamePlaceholder}
                          required
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                      <div>
                        <label htmlFor="acc-signup-email" className="block text-sm font-semibold text-[#061838]">
                          {t.accountPage.fields.email} *
                        </label>
                        <input
                          id="acc-signup-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={t.accountPage.fields.emailPlaceholder}
                          required
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="acc-signup-phone" className="block text-sm font-semibold text-[#061838]">
                          {t.accountPage.fields.phone}
                        </label>
                        <input
                          id="acc-signup-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.accountPage.fields.phonePlaceholder}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                      <div>
                        <label htmlFor="acc-signup-org" className="block text-sm font-semibold text-[#061838]">
                          {t.accountPage.fields.organization}
                        </label>
                        <input
                          id="acc-signup-org"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder={t.accountPage.fields.organizationPlaceholder}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="acc-signup-pass" className="block text-sm font-semibold text-[#061838]">
                          {t.accountPage.fields.password} *
                        </label>
                        <input
                          id="acc-signup-pass"
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={t.accountPage.fields.passwordPlaceholder}
                          required
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                      <div>
                        <label htmlFor="acc-signup-confirm" className="block text-sm font-semibold text-[#061838]">
                          {t.accountPage.fields.confirmPassword} *
                        </label>
                        <input
                          id="acc-signup-confirm"
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder={t.accountPage.fields.confirmPasswordPlaceholder}
                          required
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authActionLoading}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                    >
                      {authActionLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                      <span>
                        {authActionLoading
                          ? t.accountPage.actions.creatingAccountButton
                          : t.accountPage.actions.createAccountButton}
                      </span>
                    </button>
                  </form>
                )}

                {tab === 'reset' && (
                  <div className="space-y-4">
                    {resetSent ? (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 space-y-2">
                        <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                          <span>{t.accountPage.feedback.resetSentTitle}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                          {t.accountPage.feedback.resetSentBody}
                        </p>
                        <button
                          type="button"
                          onClick={() => switchTab('signin')}
                          className="mt-2 inline-block text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                        >
                          {t.accountPage.actions.backToSignInLink}
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleResetPassword} className="space-y-4">
                        <div>
                          <label htmlFor="acc-reset-email" className="block text-sm font-semibold text-[#061838]">
                            {t.accountPage.fields.email}
                          </label>
                          <input
                            id="acc-reset-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={t.accountPage.fields.emailPlaceholder}
                            required
                            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#061838] focus:outline-none focus:border-[#0066FF]"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={authActionLoading}
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                        >
                          {authActionLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                          <span>
                            {authActionLoading
                              ? t.accountPage.actions.sendingResetButton
                              : t.accountPage.actions.sendResetButton}
                          </span>
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {tab !== 'reset' && (
                  <>
                    <div className="relative flex items-center py-1">
                      <div className="flex-grow border-t border-slate-200" />
                      <span className="shrink mx-3 text-xs font-medium text-slate-400 uppercase">
                        {t.accountPage.actions.orDivider}
                      </span>
                      <div className="flex-grow border-t border-slate-200" />
                    </div>

                    <button
                      type="button"
                      onClick={signInWithGoogle}
                      disabled={authActionLoading}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#061838] bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>{t.accountPage.actions.googleButton}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
