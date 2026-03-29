import { Tag } from '@/types/note';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface NotesDraft {
  title?: string;
  content?: string;
  tag?: Tag;
}

interface DraftStoreProps {
  notesDraft: NotesDraft;
  setNotesDraft: (body: NotesDraft) => void;
  clearNotesDraft: () => void;
}

export const useDraftStore = create<DraftStoreProps>()(
  persist(
    setStore => {
      return {
        notesDraft: {},
        setNotesDraft: body => {
          setStore({ notesDraft: body });
        },
        clearNotesDraft: () => {
          setStore({
            notesDraft: {
              title: '',
              content: '',
              tag: 'Todo',
            },
          });
        },
      };
    },
    {
      name: 'note-draft',
    }
  )
);
