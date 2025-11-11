import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  writeBatch,
  getDocs,
  query,
  QuerySnapshot,
  DocumentData
} from 'firebase/firestore';
import { db } from './firebaseConfig';
import { initialStudentDataForSeed } from '../data/studentData';
import { initialUserDataForSeed } from '../data/userData';
import { initialSectionDataForSeed, initialRoomDataForSeed } from '../data/schedulingData';
import { initialClassScheduleDataForSeed } from '../data/classScheduleData';

// --- Generic Firestore Functions ---

export const getCollection = <T>(collectionPath: string, callback: (data: T[]) => void) => {
  const collectionRef = collection(db, collectionPath);
  // FIX: Explicitly type `snapshot` as QuerySnapshot to ensure `docs` property is available.
  return onSnapshot(query(collectionRef), (snapshot: QuerySnapshot<DocumentData>) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
    callback(data);
  });
};

export const addData = async (collectionPath: string, data: any) => {
  const collectionRef = collection(db, collectionPath);
  const docRef = await addDoc(collectionRef, data);
  return { id: docRef.id, ...data };
};

export const updateData = (collectionPath: string, id: string, data: any) => {
  const docRef = doc(db, collectionPath, id);
  return updateDoc(docRef, data);
};

export const deleteData = (collectionPath: string, id: string) => {
  const docRef = doc(db, collectionPath, id);
  return deleteDoc(docRef);
};


// --- Database Seeding ---

export const seedDatabase = async () => {
  try {
    const seedingMarkerRef = doc(db, 'internal', 'seedingComplete');
    const seedingMarkerSnap = await getDocs(query(collection(db, 'internal')));

    if (!seedingMarkerSnap.empty) {
      return; // Seeding already done
    }

    console.log("First time setup: Seeding database...");

    const batch = writeBatch(db);

    // Maps to hold old numeric IDs to new string IDs
    const roomIdMap = new Map<number, string>();
    const sectionIdMap = new Map<number, string>();

    // 1. Seed Rooms
    initialRoomDataForSeed.forEach(room => {
      const { id, ...data } = room;
      const docRef = doc(collection(db, 'rooms'));
      batch.set(docRef, data);
      roomIdMap.set(id, docRef.id);
    });

    // 2. Seed Sections (and update roomId)
    initialSectionDataForSeed.forEach(section => {
      const { id, roomId, ...data } = section;
      const newRoomId = roomId ? roomIdMap.get(roomId) : null;
      const docRef = doc(collection(db, 'sections'));
      batch.set(docRef, { ...data, roomId: newRoomId });
      sectionIdMap.set(id, docRef.id);
    });
    
    // 3. Seed Users
    initialUserDataForSeed.forEach(user => {
        // FIX: The `user` object is of type Omit<User, 'id'>, so it doesn't have an `id` property to destructure.
        const data = user;
        const docRef = doc(collection(db, 'users'));
        batch.set(docRef, data);
    });

    // 4. Seed Students (and update sectionId)
    initialStudentDataForSeed.forEach(student => {
        const { id, sectionId, ...data } = student;
        const newSectionId = sectionId ? sectionIdMap.get(sectionId) : null;
        const docRef = doc(collection(db, 'students'));
        batch.set(docRef, { ...data, sectionId: newSectionId });
    });
    
    // 5. Seed Schedules (update sectionId and roomId)
    initialClassScheduleDataForSeed.forEach(schedule => {
        const { id, sectionId, roomId, ...data } = schedule;
        const newSectionId = sectionIdMap.get(sectionId);
        const newRoomId = roomIdMap.get(roomId);
        if (newSectionId && newRoomId) {
            const docRef = doc(collection(db, 'schedules'));
            batch.set(docRef, { ...data, sectionId: newSectionId, roomId: newRoomId });
        }
    });

    // Mark seeding as complete
    batch.set(seedingMarkerRef, { completed: true, timestamp: new Date() });

    await batch.commit();
    console.log("Database seeding complete.");

  } catch (error) {
    console.error("Error seeding database: ", error);
  }
};