import { db } from "../_utils/firebase";
import { collection, getDocs, addDoc, deleteDoc, doc, query } from "firebase/firestore";

// get every item in the user's list (users/{userId}/items)
export async function getItems(userId) {
  const itemsRef = collection(db, "users", userId, "items");
  const snapshot = await getDocs(query(itemsRef));

  const items = [];
  snapshot.forEach((itemDoc) => {
    items.push({ id: itemDoc.id, ...itemDoc.data() });
  });
  return items;
}

// add an item to the user's list and return the id Firestore gave it
export async function addItem(userId, item) {
  const itemsRef = collection(db, "users", userId, "items");
  const docRef = await addDoc(itemsRef, item);
  return docRef.id;
}

// optional challenge: remove an item from the user's list
export async function deleteItem(userId, itemId) {
  await deleteDoc(doc(db, "users", userId, "items", itemId));
}
