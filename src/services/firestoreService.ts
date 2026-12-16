import {
  Timestamp,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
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

export interface SiteContentRecord {
  slotId: string;
  valueEn: string;
  valueSw: string;
  published: boolean;
  updatedBy: string;
  updatedAt?: Timestamp | null;
}

export type AccountRole = 'client' | 'admin';
export type AccountStatus = 'active' | 'suspended';
export type AccountAuthProvider = 'password' | 'google';

export interface UserAccountRecord {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  role: AccountRole;
  status: AccountStatus;
  emailVerified: boolean;
  authProvider: AccountAuthProvider;
  adminNotes?: string;
  createdAt?: Timestamp | null;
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

export async function saveProductSetting(
  productId: string,
  externalUrl: string,
  screenshotUrl: string,
  published: boolean,
  uid: string
): Promise<void> {
  const path = `productSettings/${productId}`;
  try {
    await setDoc(doc(db, 'productSettings', productId), {
      productId,
      externalUrl: externalUrl.trim().slice(0, 500),
      screenshotUrl: screenshotUrl.trim().slice(0, 500),
      published,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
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

export async function ensureOwnUserAccount(input: {
  uid: string;
  fullName: string;
  email: string;
  phone?: string;
  organization?: string;
  emailVerified: boolean;
  authProvider: AccountAuthProvider;
}): Promise<UserAccountRecord> {
  const path = `users/${input.uid}`;
  const ref = doc(db, 'users', input.uid);
  const safeName = (input.fullName || input.email.split('@')[0] || 'ANZO Member')
    .trim()
    .slice(0, 120);
  const finalName = safeName.length >= 2 ? safeName : 'ANZO Member';

  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) {
      const payload = {
        uid: input.uid,
        fullName: finalName,
        email: input.email.trim().slice(0, 160),
        phone: (input.phone ?? '').trim().slice(0, 25),
        organization: (input.organization ?? '').trim().slice(0, 160),
        role: 'client' as const,
        status: 'active' as const,
        emailVerified: input.emailVerified,
        authProvider: input.authProvider,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, payload);
      return {
        ...payload,
        createdAt: null,
        updatedAt: null,
      };
    }

    const data = existing.data() as UserAccountRecord;
    if (data.emailVerified !== input.emailVerified) {
      await updateDoc(ref, {
        emailVerified: input.emailVerified,
        updatedAt: serverTimestamp(),
      });
      return { ...data, emailVerified: input.emailVerified };
    }
    return data;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateOwnUserProfile(
  uid: string,
  updates: {
    fullName: string;
    phone: string;
    organization: string;
    emailVerified: boolean;
  }
): Promise<void> {
  const path = `users/${uid}`;
  const cleanName = updates.fullName.trim().slice(0, 120);
  try {
    await updateDoc(doc(db, 'users', uid), {
      fullName: cleanName.length >= 2 ? cleanName : 'ANZO Member',
      phone: updates.phone.trim().slice(0, 25),
      organization: updates.organization.trim().slice(0, 160),
      emailVerified: updates.emailVerified,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeUserAccounts(
  onUpdate: (accounts: UserAccountRecord[]) => void,
  onFailure?: (err: Error) => void
): () => void {
  const collectionPath = 'users';
  const q = query(
    collection(db, collectionPath),
    orderBy('createdAt', 'desc'),
    limit(50)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: UserAccountRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          uid: String(data.uid ?? d.id),
          fullName: String(data.fullName ?? ''),
          email: String(data.email ?? ''),
          phone: String(data.phone ?? ''),
          organization: String(data.organization ?? ''),
          role: (data.role as AccountRole) ?? 'client',
          status: (data.status as AccountStatus) ?? 'active',
          emailVerified: Boolean(data.emailVerified),
          authProvider: (data.authProvider as AccountAuthProvider) ?? 'password',
          adminNotes: typeof data.adminNotes === 'string' ? data.adminNotes : '',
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

export async function updateUserAccountAdmin(
  userId: string,
  status: AccountStatus,
  adminNotes?: string
): Promise<void> {
  const path = `users/${userId}`;
  const payload: Record<string, unknown> = {
    status,
    updatedAt: serverTimestamp(),
  };
  if (typeof adminNotes === 'string') {
    payload.adminNotes = adminNotes.trim().slice(0, 1000);
  }

  try {
    await updateDoc(doc(db, 'users', userId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
