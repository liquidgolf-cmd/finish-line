"use client";
import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, query, onSnapshot, orderBy } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

export default function IdentityTracker({ userId = "demo-user" }) {
  const [identities, setIdentities] = useState<{id: string, text: string}[]>([]);
  const [newInput, setNewInput] = useState("");

  useEffect(() => {
    const q = query(collection(db, `users/${userId}/identities`), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      setIdentities(snapshot.docs.map(doc => ({ id: doc.id, text: doc.data().statement })));
    });
  }, [userId]);

  const addIdentity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInput.trim()) return;
    await addDoc(collection(db, `users/${userId}/identities`), {
      statement: newInput,
      createdAt: new Date()
    });
    setNewInput("");
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-10">
      <h2 className="text-gray-500 uppercase tracking-[0.3em] text-[10px] mb-8">Identity Statements</h2>
      <div className="space-y-4 mb-12">
        <AnimatePresence>
          {identities.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md italic font-light text-xl text-white/90"
            >
              "{item.text}"
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <form onSubmit={addIdentity} className="relative group">
        <input 
          value={newInput}
          onChange={(e) => setNewInput(e.target.value)}
          placeholder="I am becoming..."
          className="w-full bg-transparent border-b border-white/10 p-4 outline-none focus:border-accent-sky transition-all text-2xl font-light placeholder:text-white/10"
        />
        <button className="absolute right-4 top-5 text-accent-sky font-bold opacity-0 group-hover:opacity-100 transition-opacity">
          SAVE
        </button>
      </form>
    </div>
  );
}