import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  OperationType,
  db,
  handleFirestoreError,
} from '@/src/services/firebase';
import { RequestFormValues } from '@/src/services/requestValidation';
import { Language, PreferredContactMethod, RequestType } from '@/src/translations';

export type RequestStatus = 'new' | 'in_review' | 'contacted';

export type ProductGroup = 'anzo_product' | 'created_by_anzo';
export type ProductReaction = 'like' | 'dislike';

export interface CustomerRequestRecord {
  id: string;
  referenceCode: string;
  requestType: RequestType;
  fullName: string;
  phone: string;
  email: string;
  organization: string;
  category: string;
  extraDetail: string;
  description: string;
  preferredContact: PreferredContactMethod;
  status: RequestStatus;
  adminNotes?: string;
  language: Language;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ServiceSettingRecord {
  serviceId: string;
  visible: boolean;
  updatedBy: string;
  updatedAt?: Timestamp | null;
}

export interface ProductSettingRecord {
  productId: string;
  externalUrl: string;
  screenshotUrl: string;
  published: boolean;
  updatedBy: string;
  updatedAt?: Timestamp | null;
}

export interface CatalogProductRecord {
  productId: string;
  name: string;
  group: ProductGroup;
  category: string;
  descriptionEn: string;
  descriptionSw: string;
  externalUrl: string;
  logoUrl: string;
  published: boolean;
  sortOrder: number;
  updatedBy: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ProductVoteRecord {
  productId: string;
  likesCount: number;
  dislikesCount: number;
  updatedAt?: Timestamp | null;
}

export interface SiteContentRecord {
  slotId: string;
  valueEn: string;
  valueSw: string;
  published: boolean;
  updatedBy: string;
  updatedAt?: Timestamp | null;
}

function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `REQ-${suffix}`;
}

export function slugifyProductId(name: string): string {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
  const suffix = Math.random().toString(36).slice(2, 7);
  const candidate = base ? `${base}-${suffix}` : `item-${suffix}`;
  return candidate.slice(0, 64);
}

export async function submitCustomerRequest(
  values: RequestFormValues,
  language: Language
): Promise<{ id: string; referenceCode: string }> {
  const docId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const referenceCode = generateReferenceCode();
  const path = `customerRequests/${docId}`;

  const payload = {
    referenceCode,
    requestType: values.requestType,
    fullName: values.fullName.trim().slice(0, 120),
    phone: values.phone.trim().slice(0, 25),
    email: values.email.trim().slice(0, 160),
    organization: values.organization.trim().slice(0, 160),
    category: values.category.trim().slice(0, 140),
    extraDetail: (values.extraDetail || 'Standard').trim().slice(0, 140),
    description: values.description.trim().slice(0, 4000),
    preferredContact: values.preferredContact,
    status: 'new' as const,
    language,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'customerRequests', docId), payload);
    return { id: docId, referenceCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeCustomerRequests(
  onUpdate: (records: CustomerRequestRecord[]) => void,
  onFailure?: (err: Error) => void
): () => void {
  const collectionPath = 'customerRequests';
  const q = query(
    collection(db, collectionPath),
    orderBy('createdAt', 'desc'),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: CustomerRequestRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          referenceCode: String(data.referenceCode ?? ''),
          requestType: (data.requestType as RequestType) ?? 'service',
          fullName: String(data.fullName ?? ''),
          phone: String(data.phone ?? ''),
          email: String(data.email ?? ''),
          organization: String(data.organization ?? ''),
          category: String(data.category ?? ''),
          extraDetail: String(data.extraDetail ?? ''),
          description: String(data.description ?? ''),
          preferredContact: (data.preferredContact as PreferredContactMethod) ?? 'whatsapp',
          status: (data.status as RequestStatus) ?? 'new',
          adminNotes: typeof data.adminNotes === 'string' ? data.adminNotes : '',
          language: (data.language as Language) ?? 'en',
          createdAt: data.createdAt ?? null,
          updatedAt: data.updatedAt ?? null,
        };
      });
      onUpdate(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, collectionPath);
      } catch (wrapped) {
        if (onFailure && wrapped instanceof Error) {
          onFailure(wrapped);
        }
      }
    }
  );
}

export async function updateCustomerRequestStatus(
  requestId: string,
  status: RequestStatus,
  adminNotes?: string
): Promise<void> {
  const path = `customerRequests/${requestId}`;
  const updatePayload: Record<string, unknown> = {
    status,
    updatedAt: serverTimestamp(),
  };
  if (typeof adminNotes === 'string') {
    updatePayload.adminNotes = adminNotes.trim().slice(0, 2000);
  }

  try {
    await updateDoc(doc(db, 'customerRequests', requestId), updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchPublicServiceSettings(): Promise<ServiceSettingRecord[]> {
  const path = 'serviceSettings';
  try {
    const q = query(collection(db, path), where('visible', '==', false), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ServiceSettingRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllServiceSettings(): Promise<ServiceSettingRecord[]> {
  const path = 'serviceSettings';
  try {
    const q = query(collection(db, path), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ServiceSettingRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveServiceSetting(
  serviceId: string,
  visible: boolean,
  uid: string
): Promise<void> {
  const path = `serviceSettings/${serviceId}`;
  try {
    await setDoc(doc(db, 'serviceSettings', serviceId), {
      serviceId,
      visible,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchPublicProductSettings(): Promise<ProductSettingRecord[]> {
  const path = 'productSettings';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(10));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ProductSettingRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllProductSettings(): Promise<ProductSettingRecord[]> {
  const path = 'productSettings';
  try {
    const q = query(collection(db, path), limit(10));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ProductSettingRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function mapCatalogProductDoc(id: string, data: Record<string, unknown>): CatalogProductRecord {
  const group: ProductGroup =
    data.group === 'created_by_anzo' ? 'created_by_anzo' : 'anzo_product';
  return {
    productId: String(data.productId ?? id),
    name: String(data.name ?? ''),
    group,
    category: String(data.category ?? ''),
    descriptionEn: String(data.descriptionEn ?? ''),
    descriptionSw: String(data.descriptionSw ?? ''),
    externalUrl: String(data.externalUrl ?? ''),
    logoUrl: String(data.logoUrl ?? ''),
    published: Boolean(data.published),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 10,
    updatedBy: String(data.updatedBy ?? ''),
    createdAt: (data.createdAt as Timestamp | null) ?? null,
    updatedAt: (data.updatedAt as Timestamp | null) ?? null,
  };
}

export async function fetchPublicCatalogProducts(): Promise<CatalogProductRecord[]> {
  const path = 'catalogProducts';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(60));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCatalogProductDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllCatalogProducts(): Promise<CatalogProductRecord[]> {
  const path = 'catalogProducts';
  try {
    const q = query(collection(db, path), limit(60));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCatalogProductDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCatalogProduct(input: {
  productId: string;
  name: string;
  group: ProductGroup;
  category: string;
  descriptionEn: string;
  descriptionSw: string;
  externalUrl: string;
  logoUrl: string;
  published: boolean;
  sortOrder: number;
  uid: string;
  isNew: boolean;
}): Promise<void> {
  const path = `catalogProducts/${input.productId}`;
  const cleanEn = input.descriptionEn.trim().slice(0, 1200);
  const cleanSw = input.descriptionSw.trim().slice(0, 1200);
  const fallbackDesc = cleanEn || cleanSw;

  const basePayload = {
    productId: input.productId,
    name: input.name.trim().slice(0, 120),
    group: input.group,
    category: input.category.trim().slice(0, 120),
    descriptionEn: cleanEn || fallbackDesc,
    descriptionSw: cleanSw || fallbackDesc,
    externalUrl: input.externalUrl.trim().slice(0, 500),
    logoUrl: input.logoUrl.trim().slice(0, 180000),
    published: input.published,
    sortOrder: Math.max(0, Math.min(1000, Math.round(input.sortOrder))),
    updatedBy: input.uid,
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = doc(db, 'catalogProducts', input.productId);
    if (input.isNew) {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, basePayload);
    }
  } catch (error) {
    // Fallback if doc didn't exist yet when editing a default flagship item
    if (
      error instanceof Error &&
      (error.message.includes('not-found') || error.message.includes('No document to update'))
    ) {
      try {
        await setDoc(doc(db, 'catalogProducts', input.productId), {
          ...basePayload,
          createdAt: serverTimestamp(),
        });
        return;
      } catch (retryError) {
        handleFirestoreError(retryError, OperationType.WRITE, path);
      }
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCatalogProduct(productId: string): Promise<void> {
  const path = `catalogProducts/${productId}`;
  try {
    await deleteDoc(doc(db, 'catalogProducts', productId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAllProductVotes(): Promise<ProductVoteRecord[]> {
  const path = 'productVotes';
  try {
    const q = query(collection(db, path), where('isPublic', '==', true), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        productId: String(data.productId ?? d.id),
        likesCount: typeof data.likesCount === 'number' ? Math.max(0, Math.floor(data.likesCount)) : 0,
        dislikesCount:
          typeof data.dislikesCount === 'number' ? Math.max(0, Math.floor(data.dislikesCount)) : 0,
        updatedAt: (data.updatedAt as Timestamp | null) ?? null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function submitProductReaction(
  productId: string,
  prevReaction: ProductReaction | null,
  nextReaction: ProductReaction | null
): Promise<ProductVoteRecord> {
  const path = `productVotes/${productId}`;
  const ref = doc(db, 'productVotes', productId);

  let likeDelta = 0;
  let dislikeDelta = 0;
  if (prevReaction === 'like') likeDelta -= 1;
  if (prevReaction === 'dislike') dislikeDelta -= 1;
  if (nextReaction === 'like') likeDelta += 1;
  if (nextReaction === 'dislike') dislikeDelta += 1;

  if (likeDelta === 0 && dislikeDelta === 0) {
    return { productId, likesCount: 0, dislikesCount: 0 };
  }

  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        const likesCount = Math.max(0, likeDelta);
        const dislikesCount = Math.max(0, dislikeDelta);
        if (likesCount + dislikesCount === 0) {
          return { productId, likesCount: 0, dislikesCount: 0 };
        }
        tx.set(ref, {
          productId,
          likesCount,
          dislikesCount,
          isPublic: true,
          updatedAt: serverTimestamp(),
        });
        return { productId, likesCount, dislikesCount };
      }

      const data = snap.data();
      const currentLikes =
        typeof data.likesCount === 'number' ? Math.max(0, Math.floor(data.likesCount)) : 0;
      const currentDislikes =
        typeof data.dislikesCount === 'number' ? Math.max(0, Math.floor(data.dislikesCount)) : 0;

      const likesCount = Math.max(0, currentLikes + likeDelta);
      const dislikesCount = Math.max(0, currentDislikes + dislikeDelta);

      if (likesCount === currentLikes && dislikesCount === currentDislikes) {
        return { productId, likesCount, dislikesCount };
      }

      tx.update(ref, {
        likesCount,
        dislikesCount,
        updatedAt: serverTimestamp(),
      });
      return { productId, likesCount, dislikesCount };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchPublicSiteContent(): Promise<SiteContentRecord[]> {
  const path = 'siteContent';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as SiteContentRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllSiteContent(): Promise<SiteContentRecord[]> {
  const path = 'siteContent';
  try {
    const q = query(collection(db, path), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as SiteContentRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveSiteContentSlot(
  slotId: string,
  valueEn: string,
  valueSw: string,
  published: boolean,
  uid: string
): Promise<void> {
  const path = `siteContent/${slotId}`;
  try {
    await setDoc(doc(db, 'siteContent', slotId), {
      slotId,
      valueEn: valueEn.trim().slice(0, 2000),
      valueSw: valueSw.trim().slice(0, 2000),
      published,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
