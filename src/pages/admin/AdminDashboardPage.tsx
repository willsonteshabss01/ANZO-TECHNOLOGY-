import { Check, Eye, EyeOff, Loader2, LogOut, Mail, MessageCircle, Phone, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BRAND_INFO } from '@/src/assets/brand';
import { AdminProductsPanel } from '@/src/components/admin/AdminProductsPanel';
import { useAuth } from '@/src/hooks/useAuth';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useNavigation } from '@/src/hooks/useNavigation';
import { useSiteConfig } from '@/src/hooks/useSiteConfig';
import {
  CatalogProductRecord,
  CustomerRequestRecord,
  ProductSettingRecord,
  ProductVoteRecord,
  RequestStatus,
  fetchAllCatalogProducts,
  fetchAllProductSettings,
  fetchAllProductVotes,
  fetchAllServiceSettings,
  fetchAllSiteContent,
  saveServiceSetting,
  saveSiteContentSlot,
  subscribeCustomerRequests,
  updateCustomerRequestStatus,
} from '@/src/services/firestoreService';
import { RequestType } from '@/src/translations';
import { getDirectMailtoLink, getDirectTelLink, getDirectWhatsAppLink } from '@/src/utils/contactLinks';
import { formatIndex } from '@/src/utils/formatters';
import { mergeCatalogProducts } from '@/src/utils/productCatalog';

function formatTimestamp(ts?: CustomerRequestRecord['createdAt']): string {
  if (!ts) return '—';
  try {
    return ts.toDate().toISOString().slice(0, 10);
  } catch {
    return '—';
  }
}

export function AdminDashboardPage() {
  const { t, language } = useLanguage();
  const { adminSection, setAdminSection } = useNavigation();
  const { authReady, isAdmin, user, signOutUser } = useAuth();
  const { refreshSiteConfig } = useSiteConfig();

  const [requests, setRequests] = useState<CustomerRequestRecord[]>([]);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [requestsError, setRequestsError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | RequestType>('all');
  const [selectedRequestId, setSelectedRequestId] = useState<string>('');
  const [notesDraft, setNotesDraft] = useState('');
  const [updatingRequestId, setUpdatingRequestId] = useState<string | null>(null);
  const [notesSavedFeedback, setNotesSavedFeedback] = useState(false);

  const [hiddenServiceIds, setHiddenServiceIds] = useState<Record<string, boolean>>({});
  const [savingServiceId, setSavingServiceId] = useState<string | null>(null);

  const [catalogProducts, setCatalogProducts] = useState<CatalogProductRecord[]>([]);
  const [legacyProductSettings, setLegacyProductSettings] = useState<
    Record<string, ProductSettingRecord>
  >({});
  const [productVotes, setProductVotes] = useState<Record<string, ProductVoteRecord>>({});

  const [selectedSlotId, setSelectedSlotId] = useState<string>(
    t.admin.content.slots[0]?.id ?? 'brand-statement'
  );
  const [slotDraftsEn, setSlotDraftsEn] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    t.admin.content.slots.forEach((slot) => {
      initial[slot.id] = slot.defaultValue;
    });
    return initial;
  });
  const [slotDraftsSw, setSlotDraftsSw] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    t.admin.content.slots.forEach((slot) => {
      initial[slot.id] = slot.defaultValueSw;
    });
    return initial;
  });
  const [savingContent, setSavingContent] = useState(false);
  const [contentSavedFeedback, setContentSavedFeedback] = useState(false);

  const loadProductsAndVotes = async () => {
    const [legacyRows, catalogRows, voteRows] = await Promise.all([
      fetchAllProductSettings().catch(() => [] as ProductSettingRecord[]),
      fetchAllCatalogProducts().catch(() => [] as CatalogProductRecord[]),
      fetchAllProductVotes().catch(() => [] as ProductVoteRecord[]),
    ]);

    const legacyMap: Record<string, ProductSettingRecord> = {};
    legacyRows.forEach((row) => {
      legacyMap[row.productId] = row;
    });
    setLegacyProductSettings(legacyMap);
    setCatalogProducts(catalogRows);

    const voteMap: Record<string, ProductVoteRecord> = {};
    voteRows.forEach((row) => {
      voteMap[row.productId] = row;
    });
    setProductVotes(voteMap);
  };

  useEffect(() => {
    if (!authReady || !isAdmin) return;

    setRequestsLoading(true);
    setRequestsError(null);

    const unsubscribe = subscribeCustomerRequests(
      (items) => {
        setRequests(items);
        setRequestsLoading(false);
        setSelectedRequestId((prev) => {
          if (prev && items.some((i) => i.id === prev)) return prev;
          return items[0]?.id ?? '';
        });
      },
      (err) => {
        setRequestsError(err.message);
        setRequestsLoading(false);
      }
    );

    return unsubscribe;
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (!authReady || !isAdmin) return;

    const loadAdminConfig = async () => {
      try {
        const [serviceRows, contentRows] = await Promise.all([
          fetchAllServiceSettings(),
          fetchAllSiteContent(),
          loadProductsAndVotes(),
        ]);

        const nextHidden: Record<string, boolean> = {};
        serviceRows.forEach((row) => {
          if (!row.visible) {
            nextHidden[row.serviceId] = true;
          }
        });
        setHiddenServiceIds(nextHidden);

        if (contentRows.length > 0) {
          setSlotDraftsEn((prev) => {
            const merged = { ...prev };
            contentRows.forEach((row) => {
              if (row.valueEn) merged[row.slotId] = row.valueEn;
            });
            return merged;
          });
          setSlotDraftsSw((prev) => {
            const merged = { ...prev };
            contentRows.forEach((row) => {
              if (row.valueSw) merged[row.slotId] = row.valueSw;
            });
            return merged;
          });
        }
      } catch {
        // Admin collections remain ready with defaults if empty
      }
    };

    void loadAdminConfig();
  }, [authReady, isAdmin]);

  const handleRefreshCatalog = async () => {
    await Promise.all([loadProductsAndVotes(), refreshSiteConfig()]);
  };

  const filteredRequests = requests.filter((req) => {
    const matchesType = typeFilter === 'all' || req.requestType === typeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      req.fullName.toLowerCase().includes(q) ||
      req.organization.toLowerCase().includes(q) ||
      req.category.toLowerCase().includes(q) ||
      req.referenceCode.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  const selectedRequest =
    requests.find((r) => r.id === selectedRequestId) ?? filteredRequests[0] ?? null;

  useEffect(() => {
    setNotesDraft(selectedRequest?.adminNotes ?? '');
    setNotesSavedFeedback(false);
  }, [selectedRequest?.id, selectedRequest?.adminNotes]);

  const handleStatusChange = async (id: string, status: RequestStatus) => {
    setUpdatingRequestId(id);
    try {
      await updateCustomerRequestStatus(id, status, notesDraft);
    } finally {
      setUpdatingRequestId(null);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedRequest) return;
    setUpdatingRequestId(selectedRequest.id);
    setNotesSavedFeedback(false);
    try {
      await updateCustomerRequestStatus(
        selectedRequest.id,
        selectedRequest.status,
        notesDraft
      );
      setNotesSavedFeedback(true);
    } finally {
      setUpdatingRequestId(null);
    }
  };

  const toggleServiceVisibility = async (serviceId: string) => {
    if (!user) return;
    const currentlyHidden = Boolean(hiddenServiceIds[serviceId]);
    const nextVisible = currentlyHidden;
    setSavingServiceId(serviceId);
    try {
      await saveServiceSetting(serviceId, nextVisible, user.uid);
      setHiddenServiceIds((prev) => ({
        ...prev,
        [serviceId]: !nextVisible,
      }));
      await refreshSiteConfig();
    } finally {
      setSavingServiceId(null);
    }
  };

  const handleSaveContentSlot = async (slotId: string) => {
    if (!user) return;
    const activeSlot =
      t.admin.content.slots.find((s) => s.id === slotId) ?? t.admin.content.slots[0];
    const valueEn = (slotDraftsEn[slotId] ?? activeSlot.defaultValue).trim();
    const valueSw = (slotDraftsSw[slotId] ?? activeSlot.defaultValueSw).trim();
    if (!valueEn || !valueSw) return;

    setSavingContent(true);
    setContentSavedFeedback(false);
    try {
      await saveSiteContentSlot(slotId, valueEn, valueSw, true, user.uid);
      await refreshSiteConfig();
      setContentSavedFeedback(true);
    } finally {
      setSavingContent(false);
    }
  };

  const renderStatusBadge = (status: RequestStatus) => {
    const label = t.admin.requests.statusLabels[status];
    const colorClasses =
      status === 'new'
        ? 'text-[#0066FF] bg-[#EEF5FF]'
        : status === 'in_review'
        ? 'text-amber-800 bg-amber-50'
        : 'text-emerald-800 bg-emerald-50';
    return (
      <span
        className={`inline-block px-2 py-0.5 rounded text-xs font-semibold whitespace-nowrap ${colorClasses}`}
      >
        {label}
      </span>
    );
  };

  const visibleServicesCount = t.servicesPage.items.filter(
    (s) => !hiddenServiceIds[s.id]
  ).length;

  const publishedProductsCount = useMemo(
    () =>
      mergeCatalogProducts(t, language, catalogProducts, legacyProductSettings, false).length,
    [t, language, catalogProducts, legacyProductSettings]
  );

  const voteTotals = useMemo(() => {
    return Object.values(productVotes).reduce(
      (acc, v) => ({
        likes: acc.likes + (v.likesCount || 0),
        dislikes: acc.dislikes + (v.dislikesCount || 0),
      }),
      { likes: 0, dislikes: 0 }
    );
  }, [productVotes]);

  const overviewMetrics = [
    {
      label: t.admin.overview.totalRequestsLabel,
      value: String(requests.length),
      note: t.admin.overview.totalRequestsNote,
    },
    {
      label: t.admin.overview.officialServicesLabel,
      value: String(visibleServicesCount),
      note: t.admin.overview.officialServicesNote,
    },
    {
      label: t.admin.overview.listedProductsLabel,
      value: String(publishedProductsCount),
      note: t.admin.overview.listedProductsNote,
    },
    {
      label: t.admin.overview.totalLikesLabel,
      value: String(voteTotals.likes),
      note:
        voteTotals.dislikes > 0
          ? `${t.admin.overview.totalLikesNote} · ${voteTotals.dislikes} dislike`
          : t.admin.overview.totalLikesNote,
    },
  ];

  if (adminSection === 'overview') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
              {t.admin.overview.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t.admin.overview.subtitle}</p>
          </div>
          <p className="text-xs text-slate-500">{t.admin.overview.sampleStatsNote}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {overviewMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <p className="text-xs font-semibold text-slate-500">{metric.label}</p>
              <p className="mt-2 font-mono text-3xl font-bold text-[#061838] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1.5 text-xs text-slate-500">{metric.note}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-bold text-[#061838]">
              {t.admin.overview.recentTitle}
            </h2>
            <button
              type="button"
              onClick={() => setAdminSection('requests')}
              className="text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
            >
              {t.admin.sections.requests}
            </button>
          </div>
          {requestsLoading ? (
            <div className="p-8 flex justify-center">
              <Loader2 className="w-5 h-5 text-[#0066FF] animate-spin" aria-hidden="true" />
            </div>
          ) : requests.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              {t.admin.requests.emptyState}
            </div>
          ) : (
            <>
              <div className="md:hidden divide-y divide-slate-200">
                {requests.slice(0, 5).map((req) => (
                  <div key={req.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {req.referenceCode}
                      </span>
                      {renderStatusBadge(req.status)}
                    </div>
                    <p className="font-semibold text-sm text-[#061838]">{req.fullName}</p>
                    <p className="text-xs text-slate-600">
                      {t.requestPage.types[req.requestType].label} · {req.category}
                    </p>
                  </div>
                ))}
              </div>

              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">{t.admin.requests.columns.reference}</th>
                      <th className="py-3 px-4">{t.admin.requests.columns.client}</th>
                      <th className="py-3 px-4">{t.admin.requests.columns.type}</th>
                      <th className="py-3 px-4">{t.admin.requests.columns.category}</th>
                      <th className="py-3 px-4">{t.admin.requests.columns.status}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {requests.slice(0, 5).map((req) => (
                      <tr key={req.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                          {req.referenceCode}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-[#061838]">{req.fullName}</p>
                          <p className="text-xs text-slate-500">{req.organization || '—'}</p>
                        </td>
                        <td className="py-3 px-4 text-xs font-medium text-slate-700 whitespace-nowrap">
                          {t.requestPage.types[req.requestType].label}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {req.category}
                        </td>
                        <td className="py-3 px-4">{renderStatusBadge(req.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (adminSection === 'requests') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
            {t.admin.requests.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.admin.requests.subtitle}</p>
        </div>

        {requestsError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
            {requestsError}
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.admin.requests.searchPlaceholder}
              className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
            {(['all', 'service', 'training', 'idea'] as const).map((filterKey) => {
              const active = typeFilter === filterKey;
              const label =
                filterKey === 'all'
                  ? t.admin.requests.filterAll
                  : t.requestPage.types[filterKey].label;
              return (
                <button
                  key={filterKey}
                  type="button"
                  onClick={() => setTypeFilter(filterKey)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#EEF5FF] text-[#0066FF]'
                      : 'text-slate-600 hover:text-[#061838]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
            {requestsLoading ? (
              <div className="p-10 flex justify-center">
                <Loader2 className="w-5 h-5 text-[#0066FF] animate-spin" aria-hidden="true" />
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                {t.admin.requests.emptyState}
              </div>
            ) : (
              <>
                <div className="md:hidden divide-y divide-slate-200">
                  {filteredRequests.map((req) => {
                    const isSelected = selectedRequest?.id === req.id;
                    return (
                      <button
                        key={req.id}
                        type="button"
                        onClick={() => setSelectedRequestId(req.id)}
                        className={`w-full text-left p-4 space-y-2 transition-colors cursor-pointer ${
                          isSelected ? 'bg-[#EEF5FF]/60' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-slate-500 tabular-nums">
                            {req.referenceCode}
                          </span>
                          {renderStatusBadge(req.status)}
                        </div>
                        <p className="font-semibold text-sm text-[#061838]">{req.fullName}</p>
                        <p className="text-xs text-slate-600">
                          {t.requestPage.types[req.requestType].label} ·{' '}
                          {t.requestPage.fields.contactMethods[req.preferredContact]}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">{t.admin.requests.columns.reference}</th>
                        <th className="py-3 px-4">{t.admin.requests.columns.client}</th>
                        <th className="py-3 px-4">{t.admin.requests.columns.type}</th>
                        <th className="py-3 px-4">{t.admin.requests.columns.preferred}</th>
                        <th className="py-3 px-4">{t.admin.requests.columns.status}</th>
                        <th className="py-3 px-4 text-right">{t.admin.requests.columns.action}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {filteredRequests.map((req) => {
                        const isSelected = selectedRequest?.id === req.id;
                        return (
                          <tr
                            key={req.id}
                            className={isSelected ? 'bg-[#EEF5FF]/50' : 'hover:bg-slate-50/70'}
                          >
                            <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                              {req.referenceCode}
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-medium text-[#061838]">{req.fullName}</p>
                              <p className="text-xs text-slate-500">{req.organization || '—'}</p>
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-700 whitespace-nowrap">
                              {t.requestPage.types[req.requestType].label}
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                              {t.requestPage.fields.contactMethods[req.preferredContact]}
                            </td>
                            <td className="py-3 px-4">{renderStatusBadge(req.status)}</td>
                            <td className="py-3 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedRequestId(req.id)}
                                className="text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
                              >
                                {t.admin.requests.viewDetail}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>

          <div className="xl:col-span-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-[#061838]">
              {t.admin.requests.detailTitle}
            </h2>
            {selectedRequest ? (
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {selectedRequest.referenceCode} · {formatTimestamp(selectedRequest.createdAt)}
                  </span>
                  {renderStatusBadge(selectedRequest.status)}
                </div>

                <div>
                  <p className="font-semibold text-[#061838]">{selectedRequest.fullName}</p>
                  {selectedRequest.organization && (
                    <p className="text-xs text-slate-600">{selectedRequest.organization}</p>
                  )}
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {getDirectWhatsAppLink(
                      selectedRequest.phone,
                      `Habari ${selectedRequest.fullName}, kuhusu ombi lako ${selectedRequest.referenceCode} (${selectedRequest.category}) katika ANZO TECHNOLOGIES:`
                    ) && (
                      <a
                        href={
                          getDirectWhatsAppLink(
                            selectedRequest.phone,
                            `Habari ${selectedRequest.fullName}, kuhusu ombi lako ${selectedRequest.referenceCode} (${selectedRequest.category}) katika ANZO TECHNOLOGIES:`
                          ) ?? '#'
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    <a
                      href={getDirectTelLink(selectedRequest.phone)}
                      className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[#061838] hover:border-[#0066FF] inline-flex items-center gap-1.5 text-xs font-semibold transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 shrink-0 text-[#0066FF]" aria-hidden="true" />
                      <span>{selectedRequest.phone}</span>
                    </a>
                    <a
                      href={getDirectMailtoLink(
                        selectedRequest.email,
                        `Re: ${selectedRequest.referenceCode} — ANZO TECHNOLOGIES`
                      )}
                      className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[#061838] hover:border-[#0066FF] inline-flex items-center gap-1.5 text-xs font-medium transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0 text-[#0066FF]" aria-hidden="true" />
                      <span>{selectedRequest.email}</span>
                    </a>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-500">
                    {selectedRequest.category} · {selectedRequest.extraDetail}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {selectedRequest.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <p className="text-xs font-semibold text-[#061838]">
                    {t.admin.requests.updateStatusLabel}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['new', 'in_review', 'contacted'] as const).map((statusKey) => (
                      <button
                        key={statusKey}
                        type="button"
                        disabled={updatingRequestId === selectedRequest.id}
                        onClick={() => handleStatusChange(selectedRequest.id, statusKey)}
                        className={`py-2 px-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                          selectedRequest.status === statusKey
                            ? 'border-[#0066FF] bg-[#EEF5FF] text-[#0066FF]'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {t.admin.requests.statusLabels[statusKey]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <label
                    htmlFor="admin-notes-input"
                    className="block text-xs font-semibold text-[#061838]"
                  >
                    {t.admin.requests.notesLabel}
                  </label>
                  <textarea
                    id="admin-notes-input"
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => {
                      setNotesDraft(e.target.value);
                      setNotesSavedFeedback(false);
                    }}
                    placeholder={t.admin.requests.notesPlaceholder}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-[#061838] focus:outline-none focus:border-[#0066FF]"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={updatingRequestId === selectedRequest.id}
                      onClick={handleSaveNotes}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                    >
                      {updatingRequestId === selectedRequest.id && (
                        <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                      )}
                      <span>{t.admin.requests.saveNotesButton}</span>
                    </button>
                    {notesSavedFeedback && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.admin.products.savedNotice}</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    {t.admin.requests.localUpdateNote}
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">{t.admin.requests.emptyState}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (adminSection === 'services') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
            {t.admin.services.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.admin.services.subtitle}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-200">
          {t.servicesPage.items.map((service, idx) => {
            const isHidden = Boolean(hiddenServiceIds[service.id]);
            const isSaving = savingServiceId === service.id;
            return (
              <div
                key={service.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="font-mono text-[#0066FF] tabular-nums">
                      {formatIndex(idx)}.
                    </span>
                    <span className="text-slate-500">
                      {service.deliverables.length} {t.admin.services.deliverablesCount}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={isHidden ? 'text-amber-700 font-medium' : 'text-emerald-700 font-medium'}>
                      {isHidden
                        ? t.admin.services.visibilityHidden
                        : t.admin.services.visibilityActive}
                    </span>
                  </div>
                  <h2 className="font-display text-base font-bold text-[#061838]">
                    {service.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">{service.description}</p>
                </div>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => toggleServiceVisibility(service.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 disabled:opacity-50 text-[#061838] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSaving ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  ) : isHidden ? (
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{t.admin.services.toggleLabel}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (adminSection === 'products' && user) {
    return (
      <AdminProductsPanel
        uid={user.uid}
        catalogProducts={catalogProducts}
        legacyProductSettings={legacyProductSettings}
        productVotes={productVotes}
        onRefresh={handleRefreshCatalog}
      />
    );
  }

  if (adminSection === 'content') {
    const activeSlot =
      t.admin.content.slots.find((s) => s.id === selectedSlotId) ??
      t.admin.content.slots[0];

    return (
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
            {t.admin.content.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.admin.content.subtitle}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div>
            <label
              htmlFor="content-slot"
              className="block text-xs font-semibold text-[#061838]"
            >
              {t.admin.content.selectSlotLabel}
            </label>
            <select
              id="content-slot"
              value={activeSlot.id}
              onChange={(e) => {
                setSelectedSlotId(e.target.value);
                setContentSavedFeedback(false);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
            >
              {t.admin.content.slots.map((slot) => (
                <option key={slot.id} value={slot.id}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="content-value-en"
              className="block text-xs font-semibold text-[#061838]"
            >
              {t.admin.content.valueLabel}
            </label>
            <textarea
              id="content-value-en"
              rows={3}
              value={slotDraftsEn[activeSlot.id] ?? activeSlot.defaultValue}
              onChange={(e) => {
                setSlotDraftsEn((prev) => ({
                  ...prev,
                  [activeSlot.id]: e.target.value,
                }));
                setContentSavedFeedback(false);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <div>
            <label
              htmlFor="content-value-sw"
              className="block text-xs font-semibold text-[#061838]"
            >
              {t.admin.content.valueSwLabel}
            </label>
            <textarea
              id="content-value-sw"
              rows={3}
              value={slotDraftsSw[activeSlot.id] ?? activeSlot.defaultValueSw}
              onChange={(e) => {
                setSlotDraftsSw((prev) => ({
                  ...prev,
                  [activeSlot.id]: e.target.value,
                }));
                setContentSavedFeedback(false);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              disabled={savingContent}
              onClick={() => handleSaveContentSlot(activeSlot.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
            >
              {savingContent && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
              <span>{t.admin.content.savePreviewButton}</span>
            </button>
            {contentSavedFeedback && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.admin.content.savedNotice}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
          {t.admin.profile.title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{t.admin.profile.subtitle}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs text-emerald-900">
          {t.admin.profile.authNotice}
        </div>

        <dl className="divide-y divide-slate-200 text-sm">
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="font-medium text-slate-500">{t.admin.profile.nameLabel}</dt>
            <dd className="sm:col-span-2 font-semibold text-[#061838]">
              {user?.displayName || t.admin.profile.sampleName}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="font-medium text-slate-500">{t.admin.profile.roleLabel}</dt>
            <dd className="sm:col-span-2 text-[#061838]">{t.admin.profile.sampleRole}</dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="font-medium text-slate-500">{t.admin.profile.emailLabel}</dt>
            <dd className="sm:col-span-2 text-[#061838] break-all">{user?.email || BRAND_INFO.email}</dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <dt className="font-medium text-slate-500">{t.admin.profile.locationLabel}</dt>
            <dd className="sm:col-span-2 text-[#061838]">{BRAND_INFO.location}</dd>
          </div>
        </dl>

        <div className="pt-2">
          <button
            type="button"
            onClick={signOutUser}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.admin.signOutButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
