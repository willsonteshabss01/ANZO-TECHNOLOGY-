export type Language = 'en' | 'sw';

export type PublicPageId =
  | 'home'
  | 'about'
  | 'services'
  | 'products'
  | 'innovation'
  | 'learning'
  | 'contact'
  | 'request'
  | 'account';

export type RequestType = 'service' | 'training' | 'idea';

export type PreferredContactMethod = 'email' | 'phone' | 'whatsapp';

export type AdminSectionId =
  | 'overview'
  | 'requests'
  | 'accounts'
  | 'services'
  | 'products'
  | 'content'
  | 'profile';

export interface ServiceItemTranslation {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProductItemTranslation {
  id: 'anzo-data-collect' | 'anzo-money';
  name: string;
  category: string;
  description: string;
  screenshotPlaceholderLabel: string;
  externalUrlNote: string;
  externalUrl: string;
  ctaLabel: string;
}

export interface TranslationSchema {
  languageMeta: {
    code: Language;
    label: string;
    switchToLabel: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    products: string;
    innovation: string;
    learning: string;
    contact: string;
    requestService: string;
    account: string;
    openMenu: string;
    closeMenu: string;
    adminPreview: string;
  };
  common: {
    brandPositioning: string;
    brandStatement: string;
    brandPhilosophy: string;
    locationLabel: string;
    learnMore: string;
    requestThisService: string;
    requestTraining: string;
    developMyIdea: string;
    backToHome: string;
    editablePlaceholderLabel: string;
  };
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      logoCaption: string;
      showcaseControls: {
        previous: string;
        next: string;
        pause: string;
        play: string;
      };
      showcaseSlides: Array<{
        id: 'identity' | 'tanzaniaEnv' | 'tanzaniaTeam' | 'techSystems' | 'aiBrain';
        kicker: string;
        title: string;
        insight: string;
        alt: string;
      }>;
    };
    intro: {
      eyebrow: string;
      title: string;
      body: string;
      philosophyTitle: string;
      philosophyQuote: string;
      philosophyNote: string;
    };
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      viewAllCta: string;
    };
    products: {
      eyebrow: string;
      title: string;
      subtitle: string;
      viewAllCta: string;
    };
    audience: {
      eyebrow: string;
      title: string;
      subtitle: string;
      groups: Array<{
        title: string;
        description: string;
      }>;
    };
    whyAnzo: {
      eyebrow: string;
      title: string;
      subtitle: string;
      pillars: Array<{
        title: string;
        description: string;
      }>;
    };
    innovationLearning: {
      eyebrow: string;
      title: string;
      subtitle: string;
      innovationTitle: string;
      innovationBody: string;
      innovationCta: string;
      learningTitle: string;
      learningBody: string;
      learningCta: string;
    };
    cta: {
      eyebrow: string;
      title: string;
      body: string;
      primaryCta: string;
      secondaryCta: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    overviewTitle: string;
    overviewBody: string;
    storyTitle: string;
    storyLead: string;
    storyBody: string;
    storyPlaceholderTitle: string;
    storyPlaceholderBody: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    valuesTitle: string;
    valuesSubtitle: string;
    values: Array<{
      title: string;
      description: string;
    }>;
    editableSectionTitle: string;
    editableSectionSubtitle: string;
    editablePlaceholders: Array<{
      slotName: string;
      guidance: string;
    }>;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    deliverablesHeading: string;
    items: ServiceItemTranslation[];
    bottomCtaTitle: string;
    bottomCtaBody: string;
    bottomCtaButton: string;
  };
  productsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    screenshotAreaTitle: string;
    externalLinkTitle: string;
    linkPendingNotice: string;
    inquireProductCta: string;
    items: ProductItemTranslation[];
  };
  innovationPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: Array<{
      title: string;
      description: string;
      points: string[];
    }>;
    processTitle: string;
    processSubtitle: string;
    steps: Array<{
      title: string;
      description: string;
    }>;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  learningPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    noteBanner: string;
    tracksTitle: string;
    tracks: Array<{
      id: string;
      title: string;
      description: string;
      focusAreas: string[];
    }>;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directChannelsTitle: string;
    directChannelsSubtitle: string;
    emailLabel: string;
    emailAction: string;
    phoneLabel: string;
    phoneAction: string;
    whatsappLabel: string;
    whatsappAction: string;
    locationLabel: string;
    locationDetail: string;
    requestBoxTitle: string;
    requestBoxBody: string;
    requestBoxServiceCta: string;
    requestBoxTrainingCta: string;
    requestBoxIdeaCta: string;
  };
  requestPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phaseNotice: string;
    typeSelectorLabel: string;
    types: Record<
      RequestType,
      {
        label: string;
        description: string;
        categoryLabel: string;
        descriptionLabel: string;
        descriptionPlaceholder: string;
        extraFieldLabel: string;
        extraFieldOptions: string[];
      }
    >;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      organization: string;
      organizationPlaceholder: string;
      optionalTag: string;
      categoryPlaceholder: string;
      preferredContact: string;
      contactMethods: Record<PreferredContactMethod, string>;
      submitButton: string;
      submittingButton: string;
      submitError: string;
      resetButton: string;
    };
    trainingCategories: string[];
    ideaCategories: string[];
    validation: {
      fullNameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailRequired: string;
      emailInvalid: string;
      categoryRequired: string;
      descriptionRequired: string;
      descriptionTooShort: string;
      fixErrorsNotice: string;
    };
    previewSuccess: {
      title: string;
      notice: string;
      summaryHeading: string;
      referenceLabel: string;
      typeLabel: string;
      nameLabel: string;
      contactLabel: string;
      organizationLabel: string;
      noneProvided: string;
      categoryLabel: string;
      extraLabel: string;
      preferredMethodLabel: string;
      descriptionLabel: string;
      submitAnotherButton: string;
    };
  };
  accountPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    securityBanner: string;
    tabs: {
      signin: string;
      signup: string;
      reset: string;
    };
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      organization: string;
      organizationPlaceholder: string;
      password: string;
      passwordPlaceholder: string;
      confirmPassword: string;
      confirmPasswordPlaceholder: string;
    };
    actions: {
      signInButton: string;
      signingInButton: string;
      createAccountButton: string;
      creatingAccountButton: string;
      sendResetButton: string;
      sendingResetButton: string;
      forgotPasswordLink: string;
      backToSignInLink: string;
      googleButton: string;
      orDivider: string;
      saveProfileButton: string;
      savingProfileButton: string;
      signOutButton: string;
      openAdminButton: string;
      resendVerificationButton: string;
      refreshStatusButton: string;
    };
    feedback: {
      resetSentTitle: string;
      resetSentBody: string;
      accountCreatedNotice: string;
      verificationPendingTitle: string;
      verificationPendingBody: string;
      verificationSentNotice: string;
      verifiedBadge: string;
      unverifiedBadge: string;
      profileSavedNotice: string;
      passwordMismatch: string;
      passwordTooShort: string;
      nameRequired: string;
      emailRequired: string;
    };
    profile: {
      heading: string;
      statusLabel: string;
      roleLabel: string;
      providerLabel: string;
      uidLabel: string;
      activeStatus: string;
      suspendedStatus: string;
      clientRole: string;
      adminRole: string;
    };
  };
  admin: {
    previewBadge: string;
    previewBannerTitle: string;
    previewBannerBody: string;
    authGateTitle: string;
    authGateSubtitle: string;
    emailLabel: string;
    passwordLabel: string;
    signInEmailButton: string;
    forgotPasswordLink: string;
    resetTitle: string;
    resetSubtitle: string;
    sendResetLinkButton: string;
    resetLinkSentNotice: string;
    backToSignIn: string;
    orDivider: string;
    signInGoogleButton: string;
    signingInLabel: string;
    signOutButton: string;
    verifyEmailTitle: string;
    verifyEmailBody: string;
    resendVerifyButton: string;
    refreshVerifyButton: string;
    verifySentNotice: string;
    accessDeniedTitle: string;
    accessDeniedBody: string;
    backToSite: string;
    sidebarTitle: string;
    sections: Record<AdminSectionId, string>;
    overview: {
      title: string;
      subtitle: string;
      sampleStatsNote: string;
      totalRequestsLabel: string;
      totalRequestsNote: string;
      totalAccountsLabel: string;
      totalAccountsNote: string;
      officialServicesLabel: string;
      officialServicesNote: string;
      listedProductsLabel: string;
      listedProductsNote: string;
      languagesLabel: string;
      languagesNote: string;
      recentTitle: string;
    };
    requests: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      filterAll: string;
      statusLabels: Record<'new' | 'in_review' | 'contacted', string>;
      columns: {
        reference: string;
        client: string;
        type: string;
        category: string;
        preferred: string;
        status: string;
        action: string;
      };
      viewDetail: string;
      emptyState: string;
      detailTitle: string;
      updateStatusLabel: string;
      notesLabel: string;
      notesPlaceholder: string;
      saveNotesButton: string;
      localUpdateNote: string;
    };
    accounts: {
      title: string;
      subtitle: string;
      securityNote: string;
      searchPlaceholder: string;
      emptyState: string;
      columns: {
        user: string;
        email: string;
        provider: string;
        verification: string;
        status: string;
        action: string;
      };
      statusLabels: Record<'active' | 'suspended', string>;
      verifiedLabel: string;
      unverifiedLabel: string;
      providerLabels: Record<'password' | 'google', string>;
      detailTitle: string;
      updateStatusLabel: string;
      notesLabel: string;
      notesPlaceholder: string;
      saveNotesButton: string;
      savedNotice: string;
    };
    services: {
      title: string;
      subtitle: string;
      visibilityActive: string;
      visibilityHidden: string;
      toggleLabel: string;
      deliverablesCount: string;
    };
    products: {
      title: string;
      subtitle: string;
      screenshotStatusLabel: string;
      screenshotPending: string;
      screenshotUrlLabel: string;
      externalUrlLabel: string;
      savePreviewButton: string;
      savedNotice: string;
    };
    content: {
      title: string;
      subtitle: string;
      selectSlotLabel: string;
      valueLabel: string;
      valueSwLabel: string;
      savePreviewButton: string;
      savedNotice: string;
      slots: Array<{
        id: string;
        label: string;
        defaultValue: string;
        defaultValueSw: string;
      }>;
    };
    profile: {
      title: string;
      subtitle: string;
      authNotice: string;
      nameLabel: string;
      roleLabel: string;
      emailLabel: string;
      locationLabel: string;
      sampleName: string;
      sampleRole: string;
    };
  };
  footer: {
    statement: string;
    navigationTitle: string;
    servicesTitle: string;
    contactTitle: string;
    adminLinkLabel: string;
    copyright: string;
  };
}
