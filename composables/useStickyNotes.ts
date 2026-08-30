export type NoteColor = "yellow" | "pink" | "green" | "blue" | "purple";

export interface StickyNote {
  id: string;
  content: string;
  author: string;
  color: NoteColor;
  rotation: number;
  x: number;
  y: number;
  createdAt: string;
}

const STORAGE_KEY = "rayane-sticky-notes";
const MAX_NOTES = 24;
const MAX_CONTENT = 200;

const colors: NoteColor[] = ["yellow", "pink", "green", "blue", "purple"];
const notes = ref<StickyNote[]>([]);
const showForm = ref(false);
let loaded = false;

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

const loadNotes = () => {
  if (!import.meta.client || loaded) return;
  loaded = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) notes.value = parsed;
  } catch {
    notes.value = [];
  }
};

const persist = () => {
  if (!import.meta.client) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.value));
};

export function useStickyNotes() {
  const addNote = (input: { content: string; author?: string; color?: NoteColor }) => {
    const content = input.content.trim().slice(0, MAX_CONTENT);
    if (!content) return null;

    const note: StickyNote = {
      id: `note_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      content,
      author: (input.author || "Visitante").trim().slice(0, 30) || "Visitante",
      color: input.color && colors.includes(input.color) ? input.color : colors[Math.floor(Math.random() * colors.length)],
      rotation: randomBetween(-8, 8),
      x: Math.random() > 0.5 ? randomBetween(2, 14) : randomBetween(72, 84),
      y: randomBetween(12, 64),
      createdAt: new Date().toISOString(),
    };

    notes.value = [...notes.value, note].slice(-MAX_NOTES);
    persist();
    return note;
  };

  const moveNote = (id: string, position: { x: number; y: number }) => {
    const note = notes.value.find((item) => item.id === id);
    if (!note) return;
    note.x = Math.min(86, Math.max(0, position.x));
    note.y = Math.min(78, Math.max(8, position.y));
    persist();
  };

  const removeNote = (id: string) => {
    notes.value = notes.value.filter((note) => note.id !== id);
    persist();
  };

  const openForm = () => {
    showForm.value = true;
  };

  const closeForm = () => {
    showForm.value = false;
  };

  const toggleForm = () => {
    showForm.value = !showForm.value;
  };

  if (import.meta.client) loadNotes();

  return {
    notes,
    showForm,
    addNote,
    moveNote,
    removeNote,
    openForm,
    closeForm,
    toggleForm,
  };
}
