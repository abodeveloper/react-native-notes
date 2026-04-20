// hooks/useNotes.ts — yangi fayl yarating
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

type Note = { id: string; title: string; tag: string; };
const STORAGE_KEY = 'devnotes_notes';

export function useNotes() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadNotes();
    }, []);

    useEffect(() => {
        if (!loading) saveNotes(notes);
    }, [notes, loading]);

    const loadNotes = async () => {
        try {
            const json = await AsyncStorage.getItem(STORAGE_KEY);
            if (json) setNotes(JSON.parse(json));
        } finally {
            setLoading(false);
        }
    };

    const saveNotes = async (data: Note[]) => {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    };

    const addNote = (title: string) => {
        setNotes(prev => [
            { id: Date.now().toString(), title, tag: 'Yangi' },
            ...prev,
        ]);
    };

    const deleteNote = (id: string) => {
        setNotes(prev => prev.filter(n => n.id !== id));
    };

    return { notes, loading, addNote, deleteNote };
}