import {
  collection,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "../lib/firebase";

import type { FirebaseUser } from "../types/User";

export async function getUsers(): Promise<FirebaseUser[]> {
  const snapshot = await getDocs(
    collection(db, "users")
  );

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...(document.data() as Omit<FirebaseUser, "id">),
  }));
}

export async function getUser(
  id: string
): Promise<FirebaseUser | null> {
  const snapshot = await getDoc(
    doc(db, "users", id)
  );

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...(snapshot.data() as Omit<FirebaseUser, "id">),
  };
}