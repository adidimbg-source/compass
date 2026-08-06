import {
  collection,
  doc,
  setDoc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../lib/firebase";

import type { InventoryRequest } from "../types/Request";

const requestsCollection = collection(
  db,
  "inventories",
  "bar",
  "requests"
);

export function subscribeToRequests(
  callback: (
    requests: InventoryRequest[]
  ) => void
) {
  return onSnapshot(
    requestsCollection,
    (snapshot) => {
      const requests = snapshot.docs.map(
        (document) => {
          const data = document.data();

          return {
            id: document.id,
            ...data,
            deliveredAt:
              typeof data.deliveredAt === "number"
                ? data.deliveredAt
                : null,
          } as InventoryRequest;
        }
      );

      callback(requests);
    }
  );
}

export async function createRequest(
  request: InventoryRequest
) {
  const requestRef = doc(requestsCollection);

  await setDoc(requestRef, {
    ...request,
    id: requestRef.id,
  });
}

export async function acceptRequest(
  id: string
) {
  await updateDoc(
    doc(
      db,
      "inventories",
      "bar",
      "requests",
      id
    ),
    {
      status: "accepted",
    }
  );
}

export async function deliverRequest(
  id: string
) {
  const requestRef = doc(
    db,
    "inventories",
    "bar",
    "requests",
    id
  );

  await updateDoc(requestRef, {
    status: "delivered",
    deliveredAt: Date.now(),
  });
}