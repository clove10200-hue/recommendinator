import { db } from '../firebaseConfig'
import {
  collection,
  query,
  getDocs,
  addDoc,
  orderBy,
  limit,
  doc,
  deleteDoc,
} from 'firebase/firestore'

/** 
 * @param {Record<{
 * user_id: string;
 * name: string;
 * collection: string;
 * description: string;
 * poster_path: string;
 * imdb_id: string;
 * tmdb_id: string;
 * }>} data the blacklist data to be stored
*/
export async function createEntry (data = {}) {
  try {
    const docRef = await addDoc(collection(db, data.collection), data)
    return { id: docRef.id, ...data }
  } catch (error) {
    console.error('Favorite add error:', error.message)
    return null
  }
}

/**
 * @param a document id of the entry to be deleted, as string
 * @param collection collection name where the entry is stored, as string
 */
export async function deleteEntry (a, collection) {
  try {
    await deleteDoc(doc(db, collection, a))
  } catch (error) {
    console.error('Delete error:', error.message)
  }
}

/**
 * @param collection the collection name to fetch the entries from
 * @returns map of the entries in the collection
 */
export async function fetchEntry (collection) {
  try {
    const snapshot = await getDocs(
      query(collection(db, collection), orderBy('name', 'desc'), limit(5))
    )
    currentPage = null
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Article fetch error:', error.message)
    return null
  }
}
