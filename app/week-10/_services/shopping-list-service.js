import { db } from "../_utils/firebase";
import { collection, getDocs, addDoc, query } from "firebase/firestore";

// get every item in users/{userId}/items
export async function getItems(userId) {
    const itemsQuery = query(collection(db, "users", userId, "items"));
    const snapshot = await getDocs(itemsQuery);
    const items = [];

    snapshot.forEach((doc) => {
        // id goes last so the Firestore document id always wins
        items.push({ ...doc.data(), id: doc.id });
    });

    return items;
}

// add an item to users/{userId}/items and return the new document id
export async function addItem(userId, item) {
    const docRef = await addDoc(collection(db, "users", userId, "items"), item);
    return docRef.id;
}
