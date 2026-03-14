import { db } from "../FirebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
  where,
  Timestamp,
} from "firebase/firestore";

export interface SaleEntry {
  id?: string;
  brand: string;
  product: string;
  variant: string;
  qty: number;
  price: number;
  time: string;
  createdAt?: any;
}

export interface DaySummary {
  id?: string;
  date: string;
  totalSales: number;
  totalItems: number;
  entries: SaleEntry[];
  savedAt?: any;
}

export const addSale = async (sale: Omit<SaleEntry, "id">) => {
  const docRef = await addDoc(collection(db, "dailySales"), {
    ...sale,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

// ✅ FIXED: Now only fetches sales created TODAY
export const getTodaySales = async (): Promise<SaleEntry[]> => {
  // Build start and end of today in local time
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);

  const q = query(
    collection(db, "dailySales"),
    where("createdAt", ">=", Timestamp.fromDate(startOfToday)),
    where("createdAt", "<=", Timestamp.fromDate(endOfToday)),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as SaleEntry[];
};

export const updateSale = async (id: string, data: Partial<SaleEntry>) => {
  const ref = doc(db, "dailySales", id);
  await updateDoc(ref, data);
};

export const deleteSale = async (id: string) => {
  await deleteDoc(doc(db, "dailySales", id));
};

export const saveDaySummary = async (
  sales: SaleEntry[],
  date: string
): Promise<string> => {
  const totalSales = sales.reduce((sum, s) => sum + s.qty * s.price, 0);
  const totalItems = sales.reduce((sum, s) => sum + s.qty, 0);

  const docRef = await addDoc(collection(db, "salesHistory"), {
    date,
    totalSales,
    totalItems,
    entries: sales.map(({ id, ...rest }) => rest),
    savedAt: serverTimestamp(),
  });
  return docRef.id;
};

// ✅ BONUS FIX: Also clears out today's dailySales after saving the summary
// so the next day starts with a clean slate automatically
export const saveDaySummaryAndClear = async (
  sales: SaleEntry[],
  date: string
): Promise<string> => {
  // 1. Save the summary
  const summaryId = await saveDaySummary(sales, date);

  // 2. Delete all entries from dailySales
  const snapshot = await getDocs(collection(db, "dailySales"));
  const deletePromises = snapshot.docs.map((d) =>
    deleteDoc(doc(db, "dailySales", d.id))
  );
  await Promise.all(deletePromises);

  return summaryId;
};

export const getSalesHistory = async (): Promise<DaySummary[]> => {
  const q = query(collection(db, "salesHistory"), orderBy("savedAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as DaySummary[];
};
