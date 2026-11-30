import { db } from "../_utils/firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  query,
} from "firebase/firestore";

// Data structure in Cloud Firestore:
// users (collection) > userId (document) > items (subcollection) > itemId (document)

// Retrieve every item in the signed-in user's items subcollection.
export async function getItems(userId) {
  const items = [];

  const itemsRef = collection(db, "users", userId, "items");
  const itemsQuery = query(itemsRef);
  const querySnapshot = await getDocs(itemsQuery);

  querySnapshot.forEach((docSnapshot) => {
    items.push({ id: docSnapshot.id, ...docSnapshot.data() });
  });

  return items;
}

// Add a new item to the user's items subcollection.
// Returns the id of the newly created document.
export async function addItem(userId, item) {
  const itemsRef = collection(db, "users", userId, "items");
  const docRef = await addDoc(itemsRef, item);
  return docRef.id;
}

// Optional Challenge: remove an item from the user's items subcollection.
export async function deleteItem(userId, itemId) {
  const itemRef = doc(db, "users", userId, "items", itemId);
  await deleteDoc(itemRef);
}
