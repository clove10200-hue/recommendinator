import { db, DatabaseName } from "../firebaseConfig";
import { collection, query, getDocs, addDoc, orderBy, limit, doc, deleteDoc, where } from "firebase/firestore";

/**
 * @param {Record<{
 * user_id: string;
 * name: string;
 * description: string;
 * poster_path: string;
 * imdb_id: string;
 * tmdb_id: string;
 * }>} data the entry data to be stored
 */
export async function createFavorite(data = {}) {
  // console.log("Creating favorite with data:", data);
  try {
    const docRef = await addDoc(collection(db, DatabaseName.FAVORITES), data);
    return { id: docRef.id, ...data };
  } catch (error) {
    console.error("Favorite add error:", error.message);
    return null;
  }
}

/**
 * @param {Record<{
 * user_id: string;
 * name: string;
 * description: string;
 * poster_path: string;
 * imdb_id: string;
 * tmdb_id: string;
 * }>} data the entry data to be stored
 */
export async function createBlacklist(data = {}) {
  // console.log("Creating blacklist with data:", data);
  try {
    const docRef = await addDoc(collection(db, DatabaseName.BLACKLIST), data);
    return { id: docRef.id, ...data };
  } catch (error) {
    console.error("Blacklist add error:", error.message);
    return null;
  }
}

/**
 * Function for removing favorite entries from the database.
 * @param entryName document id of the entry to be deleted, as string
 */
export async function deleteFavorite(entryName) {
  if (!entryName) {
    console.error("Entry name is required to call deleteFavorite");
    return;
  }
  try {
    await deleteDoc(doc(db, DatabaseName.FAVORITES, entryName));
  } catch (error) {
    console.error("Delete error:", error.message);
  }
}

/**
 * Function for removing blacklist entires from the database.
 * @param entryName document id of the entry to be deleted, as string
 */
export async function deleteBlacklist(entryName) {
  if (!entryName) {
    console.error("Entry name is required to call deleteBlacklist");
    return;
  }
  try {
    await deleteDoc(doc(db, DatabaseName.BLACKLIST, entryName));
  } catch (error) {
    console.error("Delete error:", error.message);
  }
}

/**
 * @param {DatabaseName} collection the collection name to fetch the entries from
 * @returns map of the entries in the collection
 */
export async function fetchEntry(collection) {
  if (!collection) {
    console.error("Collection name is required to call fetchEntry");
    return null;
  }
  try {
    const snapshot = await getDocs(query(collection(db, collection), orderBy("name", "desc"), limit(5)));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Entry fetch error:", error.message);
    return null;
  }
}

/**
 * @param {string} user_id The user ID to fetch the favorite entries for
 * @returns map of the entries in the collection
 */
export async function fetchAllFavorites(user_id) {
  if (!user_id) {
    console.error("Must be logged in to call fetchAllFavorites");
    return null;
  }
  try {
    const snapshot = await getDocs(query(collection(db, DatabaseName.FAVORITES), where("user_id", "==", user_id)));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Entry fetch error:", error.message);
    return null;
  }
}

/**
 * @param {string} user_id The user ID to fetch the blacklist entries for
 * @returns map of the entries in the collection
 */
export async function fetchAllBlacklists(user_id) {
  if (!user_id) {
    console.error("Must be logged in to call fetchAllBlacklists");
    return null;
  }
  try {
    const snapshot = await getDocs(query(collection(db, DatabaseName.BLACKLIST), where("user_id", "==", user_id)));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Entry fetch error:", error.message);
    return null;
  }
}
