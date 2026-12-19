import {
  Check,
  Database,
  ExternalLink,
  Globe,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { useLanguage } from '@/src/hooks/useLanguage';
import {
  CatalogProductRecord,
  ProductGroup,
  ProductSettingRecord,
  ProductVoteRecord,
  deleteCatalogProduct,
  saveCatalogProduct,
  slugifyProductId,
} from '@/src/services/firestoreService';
import { compressGalleryLogo } from '@/src/utils/imageUpload';
import { UnifiedProductItem, mergeCatalogProducts } from '@/src/utils/productCatalog';

interface AdminProductsPanelProps {
  uid: string;
  catalogProducts: CatalogProductRecord[];
  legacyProductSettings: Record<string, ProductSettingRecord>;
  productVotes: Record<string, ProductVoteRecord>;
  onRefresh: () => Promise<void>;
}

interface ProductFormState {
  productId: string | null;
  isNew: boolean;
  group: ProductGroup;
  name: string;
  category: string;
  descriptionEn: string;
  descriptionSw: string;
  externalUrl: string;
  logoUrl: string;
  published: boolean;
  sortOrder: number;
}

const EMPTY_FORM: ProductFormState = {
  productId: null,
  isNew: true,
  group: 'created_by_anzo',
  name: '',
  category: '',
  descriptionEn: '',
  descriptionSw: '',
  externalUrl: '',
  logoUrl: '',
  published: true,
  sortOrder: 10,
};

export function AdminProductsPanel({
  uid,
  catalogProducts,
  legacyProductSettings,
  productVotes,
  onRefresh,
}: AdminProductsPanelProps) {
  const { t, language } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<ProductFormState>(EMPTY_FORM);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  const allProducts = useMemo(
    () => mergeCatalogProducts(t, language, catalogProducts, legacyProductSettings, true),
    [t, language, catalogProducts, legacyProductSettings]
  );

  const anzoItems = useMemo(
    () => allProducts.filter((p) => p.group === 'anzo_product'),
    [allProducts]
  );
  const createdItems = useMemo(
    () => allProducts.filter((p) => p.group === 'created_by_anzo'),
    [allProducts]
  );

  const openCreateForm = (defaultGroup: ProductGroup = 'created_by_anzo') => {
    setErrorMsg(null);
    setNoticeMsg(null);
    setForm({
      ...EMPTY_FORM,
      group: defaultGroup,
      sortOrder: allProducts.length + 1,
    });
    setFormOpen(true);
  };

  const openEditForm = (item: UnifiedProductItem) => {
    setErrorMsg(null);
    setNoticeMsg(null);
    setForm({
      productId: item.id,
      isNew: !item.isSavedInFirestore,
      group: item.group,
      name: item.name,
      category: item.category,
      descriptionEn: item.descriptionEn,
      descriptionSw: item.descriptionSw,
      externalUrl: item.externalUrl,
      logoUrl: item.logoUrl,
      published: item.published,
      sortOrder: item.sortOrder,
    });
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleLogoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setUploadingLogo(true);
    try {
      const compressed = await compressGalleryLogo(file);
      setForm((prev) => ({ ...prev, logoUrl: compressed }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load logo image.');
    } finally {
      setUploadingLogo(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setNoticeMsg(null);

    const name = form.name.trim();
    const category = form.category.trim();
    const descEn = form.descriptionEn.trim();
    const descSw = form.descriptionSw.trim();
    const externalUrl = form.externalUrl.trim();

    if (name.length < 2) {
      setErrorMsg(
        language === 'sw'
          ? 'Tafadhali weka jina la bidhaa au tovuti (angalau herufi 2).'
          : 'Please enter a product or website name (at least 2 characters).'
      );
      return;
    }
    if (category.length < 2) {
      setErrorMsg(
        language === 'sw'
          ? 'Tafadhali weka kipengele / aina (mf. Business Website).'
          : 'Please enter a category (e.g. Business Website).'
      );
      return;
    }
    if (descEn.length < 5 && descSw.length < 5) {
      setErrorMsg(
        language === 'sw'
          ? 'Tafadhali andika maelezo mafupi (angalau herufi 5).'
          : 'Please write a short description (at least 5 characters).'
      );
      return;
    }
    if (externalUrl && !/^https?:\/\//i.test(externalUrl)) {
      setErrorMsg(
        language === 'sw'
          ? 'Kiungo cha tovuti lazima kianze na https:// au http://'
          : 'Website URL must start with https:// or http://'
      );
      return;
    }

    const resolvedId = form.productId ?? slugifyProductId(name);
    setSaving(true);
    try {
      await saveCatalogProduct({
        productId: resolvedId,
        name,
        group: form.group,
        category,
        descriptionEn: descEn || descSw,
        descriptionSw: descSw || descEn,
        externalUrl,
        logoUrl: form.logoUrl,
        published: form.published,
        sortOrder: form.sortOrder,
        uid,
        isNew: form.isNew,
      });
      await onRefresh();
      setFormOpen(false);
      setNoticeMsg(t.admin.products.savedNotice);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to save product. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (productId: string) => {
    setDeletingId(productId);
    setErrorMsg(null);
    setNoticeMsg(null);
    try {
      await deleteCatalogProduct(productId);
      setConfirmDeleteId(null);
      await onRefresh();
      setNoticeMsg(t.admin.products.deletedNotice);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete product.');
    } finally {
      setDeletingId(null);
    }
  };

  const renderProductRow = (item: UnifiedProductItem) => {
    const votes = productVotes[item.id] ?? { likesCount: 0, dislikesCount: 0 };
    const isDataCollect = item.id === 'anzo-data-collect';
    const isMoney = item.id === 'anzo-money';

    return (
      <div
        key={item.id}
        className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col gap-4"
      >
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center p-2 shrink-0 overflow-hidden">
            {item.logoUrl ? (
              <img
                src={item.logoUrl}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            ) : isDataCollect ? (
              <Database className="w-7 h-7 text-[#0066FF]" aria-hidden="true" />
            ) : isMoney ? (
              <Wallet className="w-7 h-7 text-[#0066FF]" aria-hidden="true" />
            ) : (
              <Globe className="w-7 h-7 text-[#0066FF]" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`px-2 py-0.5 rounded-full font-semibold ${
                  item.group === 'created_by_anzo'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-[#EEF5FF] text-[#0066FF] border border-[#0066FF]/20'
                }`}
              >
                {item.group === 'created_by_anzo'
                  ? t.admin.products.groupCreatedByAnzo
                  : t.admin.products.groupAnzoProduct}
              </span>
              {!item.published && (
                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                  {language === 'sw' ? 'Imefichwa' : 'Hidden'}
                </span>
              )}
            </div>
            <h3 className="font-display text-lg font-bold text-[#061838] break-words">
              {item.name}
            </h3>
            <p className="text-xs font-medium text-slate-500">{item.category}</p>
            <p className="text-sm text-slate-600 line-clamp-2">{item.description}</p>
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] break-all pt-1"
              >
                <span>{item.externalUrl}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EEF5FF] text-[#0066FF]">
              <ThumbsUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{votes.likesCount}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-50 text-red-700">
              <ThumbsDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">{votes.dislikesCount}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openEditForm(item)}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#061838] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.admin.products.editButton}</span>
            </button>

            {!item.isBuiltIn && (
              confirmDeleteId === item.id ? (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={deletingId === item.id}
                    onClick={() => void handleDelete(item.id)}
                    className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 rounded-lg cursor-pointer"
                  >
                    {deletingId === item.id && (
                      <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                    )}
                    <span>{t.admin.products.confirmDeleteButton}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="min-h-[38px] px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-[#061838] cursor-pointer"
                  >
                    {t.admin.products.cancelButton}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(item.id)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.admin.products.deleteButton}</span>
                </button>
              )
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#061838]">
            {t.admin.products.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.admin.products.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => openCreateForm('created_by_anzo')}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-lg transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.admin.products.addButton}</span>
        </button>
      </div>

      {noticeMsg && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-900 flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{noticeMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-800"
        >
          {errorMsg}
        </div>
      )}

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#0066FF]/30 bg-white p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200">
            <h2 className="font-display text-lg font-bold text-[#061838]">
              {form.productId && !form.isNew
                ? t.admin.products.editTitle
                : t.admin.products.createTitle}
            </h2>
            <button
              type="button"
              onClick={handleCloseForm}
              aria-label={t.admin.products.cancelButton}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#061838] mb-2">
              {t.admin.products.groupLabel}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(
                [
                  { id: 'anzo_product', label: t.admin.products.groupAnzoProduct },
                  { id: 'created_by_anzo', label: t.admin.products.groupCreatedByAnzo },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, group: option.id }))}
                  className={`min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                    form.group === option.id
                      ? 'border-[#0066FF] bg-[#EEF5FF] text-[#0066FF]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Gallery Logo Upload */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3">
            <p className="text-xs font-semibold text-[#061838]">
              {t.admin.products.logoLabel}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-24 h-24 rounded-xl border border-slate-200 bg-white flex items-center justify-center p-2 shrink-0 overflow-hidden">
                {form.logoUrl ? (
                  <img
                    src={form.logoUrl}
                    alt={form.name || 'Logo preview'}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ImagePlus className="w-7 h-7 text-slate-400" aria-hidden="true" />
                )}
              </div>

              <div className="space-y-2 min-w-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => void handleLogoFileChange(e)}
                  className="hidden"
                  id="admin-product-logo-upload"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={uploadingLogo}
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#061838] hover:bg-[#0B224B] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                  >
                    {uploadingLogo ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <ImagePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {uploadingLogo
                        ? t.admin.products.logoUploadingLabel
                        : t.admin.products.logoUploadButton}
                    </span>
                  </button>

                  {form.logoUrl && (
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, logoUrl: '' }))}
                      className="min-h-[42px] px-3 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-lg cursor-pointer"
                    >
                      {t.admin.products.logoRemoveButton}
                    </button>
                  )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t.admin.products.logoHint}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prod-name"
                className="block text-xs font-semibold text-[#061838]"
              >
                {t.admin.products.nameLabel} *
              </label>
              <input
                id="prod-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder={t.admin.products.namePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
              />
            </div>

            <div>
              <label
                htmlFor="prod-category"
                className="block text-xs font-semibold text-[#061838]"
              >
                {t.admin.products.categoryLabel} *
              </label>
              <input
                id="prod-category"
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                placeholder={t.admin.products.categoryPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="prod-url"
              className="block text-xs font-semibold text-[#061838]"
            >
              {t.admin.products.externalUrlLabel}
            </label>
            <input
              id="prod-url"
              type="url"
              value={form.externalUrl}
              onChange={(e) => setForm((prev) => ({ ...prev, externalUrl: e.target.value }))}
              placeholder="https://..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prod-desc-sw"
                className="block text-xs font-semibold text-[#061838]"
              >
                {t.admin.products.descSwLabel}
              </label>
              <textarea
                id="prod-desc-sw"
                rows={3}
                value={form.descriptionSw}
                onChange={(e) => setForm((prev) => ({ ...prev, descriptionSw: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
              />
            </div>
            <div>
              <label
                htmlFor="prod-desc-en"
                className="block text-xs font-semibold text-[#061838]"
              >
                {t.admin.products.descEnLabel}
              </label>
              <textarea
                id="prod-desc-en"
                rows={3}
                value={form.descriptionEn}
                onChange={(e) => setForm((prev) => ({ ...prev, descriptionEn: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#061838] cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((prev) => ({ ...prev, published: e.target.checked }))}
              className="w-4 h-4 accent-[#0066FF] rounded"
            />
            <span>{t.admin.products.publishedLabel}</span>
          </label>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving || uploadingLogo}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              <span>{t.admin.products.saveButton}</span>
            </button>
            <button
              type="button"
              onClick={handleCloseForm}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              {t.admin.products.cancelButton}
            </button>
          </div>
        </form>
      )}

      {/* Group 1: ANZO Products */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[#061838]">
            {t.productsPage.anzoProductsTitle} ({anzoItems.length})
          </h2>
          <button
            type="button"
            onClick={() => openCreateForm('anzo_product')}
            className="text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
          >
            + {t.admin.products.groupAnzoProduct}
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {anzoItems.map(renderProductRow)}
        </div>
      </div>

      {/* Group 2: Created by ANZO */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[#061838]">
            {t.productsPage.createdByAnzoTitle} ({createdItems.length})
          </h2>
          <button
            type="button"
            onClick={() => openCreateForm('created_by_anzo')}
            className="text-xs font-semibold text-[#0066FF] hover:text-[#0052CC] cursor-pointer"
          >
            + {t.admin.products.groupCreatedByAnzo}
          </button>
        </div>
        {createdItems.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 sm:p-8 text-center text-sm text-slate-500">
            {t.productsPage.createdByAnzoEmpty}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {createdItems.map(renderProductRow)}
          </div>
        )}
      </div>
    </div>
  );
}
