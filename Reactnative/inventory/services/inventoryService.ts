import { db } from "../FirebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";

export interface InventoryItem {
  id?: string;
  name: string;
  quantity: number;
  price: number;
  category: string;
  createdAt?: any;
}

export const addItem = async (item: Omit<InventoryItem, "id">) => {
  const docRef = await addDoc(collection(db, "inventory"), {
    ...item,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getItems = async (): Promise<InventoryItem[]> => {
  const q = query(collection(db, "inventory"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as InventoryItem[];
};

export const updateItem = async (id: string, data: Partial<InventoryItem>) => {
  const ref = doc(db, "inventory", id);
  await updateDoc(ref, data);
};

export const deleteItem = async (id: string) => {
  const ref = doc(db, "inventory", id);
  await deleteDoc(ref);
};
