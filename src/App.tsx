import * as React from 'react';
import {
    Pencil1Icon,
    TrashIcon,
    ReloadIcon,
    PlusIcon,
    DotsVerticalIcon,
    CheckIcon,
} from '@radix-ui/react-icons';
import { FormEvent, useEffect, useState } from 'react';
import Modal from './components/Modal';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuItemIndicator,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@radix-ui/react-dropdown-menu';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import A from './a';

interface Note {
    id: number;
    title: string;
    content: string;
    color: string;
}

type NoteInput = Omit<Note, 'id'>;

export default function App() {
    const [isNewNoteOpen, setIsNewNoteOpen] = useState(false);

    const [notes, setNotes] = React.useState<Note[]>([
        // real examples
        {
            id: 1,
            title: 'Art',
            content:
                'Art is a form of expression that allows people to express their emotions and thoughts through visual and auditory means.',
            color: 'bg-red-300',
        },
        {
            id: 2,
            title: 'Music',
            content: 'Music is all about the emotions and thoughts',
            color: 'bg-blue-300',
        },
        {
            id: 3,
            title: 'Science',
            content:
                'Science is allows people to express their emotions and thoughts through numbers and equations.',
            color: 'bg-green-300',
        },
        {
            id: 4,
            title: 'Math',
            content: 'Math is a specific form of science',
            color: 'bg-yellow-300',
        },
        {
            id: 5,
            title: 'History',
            content:
                'History is a form of expression that allows people to express their emotions and thoughts through numbers and equations.',
            color: 'bg-purple-300',
        },
        {
            id: 6,
            title: 'Geography',
            content:
                'Geography is a form of expression that allows people to express their emotions and thoughts through numbers and equations.',
            color: 'bg-orange-300',
        },
        {
            id: 7,
            title: 'Art',
            content:
                'Art is a form of expression that allows people to express their emotions and thoughts through visual and auditory means.',
            color: 'bg-red-300',
        },
        {
            id: 8,
            title: 'Music',
            content: 'Music is all about the emotions and thoughts',
            color: 'bg-blue-300',
        },
        {
            id: 9,
            title: 'Science',
            content:
                'Science is allows people to express their emotions and thoughts through numbers and equations.',
            color: 'bg-green-300',
        },
        {
            id: 10,
            title: 'Math',
            content: 'Math is a specific form of science',
            color: 'bg-yellow-300',
        },
    ]);

    const handleAddNote = () => {
        const colors = [
            'bg-white',
            'bg-blue-300',
            'bg-yellow-300',
            'bg-red-300',
            'bg-purple-300',
            'bg-green-300',
        ];

        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        const newNote = {
            id: notes.length + 1,
            title: 'New Note',
            content: 'This is a new note',
            color: randomColor,
        };

        setNotes((prev) => [...prev, newNote]);
    };

    const handleUpdateNote = (noteId: number, updates: Partial<Note>) => {
        const thisNoteIndex = notes.findIndex((note) => note.id === noteId);
        const cloneNotes = [...notes];

        cloneNotes[thisNoteIndex] = {
            ...cloneNotes[thisNoteIndex],
            ...updates,
        };

        setNotes(cloneNotes);
    };

    const handleCreateNote = (data: NoteInput) => {
        const newNote: Note = {
            ...data,
            id: notes.length + 1,
        };

        setNotes((prev) => [...prev, newNote]);
    };

    const handleDeleteNote = (noteId: number) => {
        const updatedNotes = notes.filter((note) => note.id !== noteId);

        setNotes(updatedNotes);
    };

    return (
        // <div>
        //     <header className="bg-blue-900 text-white flex items-center justify-between p-2">
        //         <h2 className="font-medium text-xl">Notrix</h2>

        //         <Modal open={isNewNoteOpen} setOpen={setIsNewNoteOpen}>
        //             <Modal.Button asChild>
        //                 <button className="rounded-md border p-2">
        //                     <PlusIcon />
        //                 </button>
        //             </Modal.Button>

        //             <Modal.Content title="Create a note">
        //                 <NoteForm
        //                     handleCreate={handleCreateNote}
        //                     afterSave={() => setIsNewNoteOpen(false)}
        //                 />
        //             </Modal.Content>
        //         </Modal>
        //     </header>

        //     <div className="py-10">
        //         <div className="max-w-sm mx-auto">
        //             {notes.map((note) => (
        //                 <NoteCard
        //                     key={note.id}
        //                     note={note}
        //                     handleUpdate={handleUpdateNote}
        //                     handleDelete={handleDeleteNote}
        //                 />
        //             ))}
        //             {notes.length === 0 && (
        //                 <div className="text-center text-gray-500">No notes yet</div>
        //             )}
        //             <div className="mt-4 text-center">
        //                 <button
        //                     onClick={handleAddNote}
        //                     className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        //                 >
        //                     Add Note
        //                 </button>
        //             </div>
        //         </div>
        //     </div>
        // </div>
        <A />
    );
}

interface NoteCardProps {
    note: Note;
    handleUpdate: (noteId: number, updates: Partial<Note>) => void;
    handleDelete: (noteId: number) => void;
}

export function NoteCard({ note, handleUpdate, handleDelete }: NoteCardProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isPrivate, setIsPrivate] = useState(false);

    const dropdownControls = useAnimationControls();

    async function closeMenu() {
        await dropdownControls.start('closed');
        setIsMenuOpen(false);
    }

    useEffect(() => {
        if (isMenuOpen) {
            dropdownControls.start('open');
        }
    }, [isMenuOpen, dropdownControls]);

    return (
        <div
            key={note.id}
            className={`mb-4 p-4 border border-gray-200 rounded-md space-y-2 shadow-md ${note.color}`}
        >
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold truncate">{note.title}</h2>
                <div className="flex gap-2">
                    <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                        <DropdownMenuTrigger className="p-2 rounded-md bg-white hover:bg-gray-200">
                            <DotsVerticalIcon />
                        </DropdownMenuTrigger>
                        <AnimatePresence>
                            {isMenuOpen && (
                                <DropdownMenuPortal forceMount>
                                    <DropdownMenuContent
                                        align="start"
                                        className="overflow-hidden min-w-[200px] bg-white rounded-md border-2 border-gray-200 p-2 shadow-lg z-50"
                                        asChild
                                    >
                                        <motion.div
                                            animate={dropdownControls}
                                            initial="open"
                                            exit="closed"
                                            variants={{
                                                open: {
                                                    opacity: 1,
                                                    transition: {
                                                        ease: 'easeOut',
                                                        duration: 0.05,
                                                    },
                                                },
                                                closed: {
                                                    opacity: 0,
                                                    transition: {
                                                        ease: 'easeIn',
                                                        duration: 0.05,
                                                    },
                                                },
                                            }}
                                        >
                                            <Item
                                                onClick={() => {
                                                    setIsEditOpen(true);
                                                }}
                                                closeMenu={closeMenu}
                                            >
                                                <Pencil1Icon />
                                                Edit
                                            </Item>
                                            <Item
                                                onClick={() => {
                                                    setIsDeleteOpen(true);
                                                }}
                                                closeMenu={closeMenu}
                                            >
                                                <TrashIcon />
                                                Delete
                                            </Item>
                                            <DropdownMenuSeparator className="m-2 h-px bg-amber-400" />

                                            <DropdownMenuCheckboxItem
                                                className="flex items-center justify-center"
                                                checked={isPrivate}
                                                onCheckedChange={setIsPrivate}
                                            >
                                                <DropdownMenuItemIndicator className="absolute left-2 inline-flex w-[25px] items-center justify-center">
                                                    <CheckIcon />
                                                </DropdownMenuItemIndicator>
                                                Private note
                                            </DropdownMenuCheckboxItem>
                                        </motion.div>
                                    </DropdownMenuContent>
                                </DropdownMenuPortal>
                            )}
                        </AnimatePresence>
                    </DropdownMenu>
                </div>
            </div>
            <p className="text-sm text-gray-600">{note.content}</p>

            <Modal open={isEditOpen} setOpen={setIsEditOpen}>
                <Modal.Content title="Edit note" description="Edit this note">
                    <NoteForm
                        note={note}
                        handleUpdate={handleUpdate}
                        afterSave={() => setIsEditOpen(false)}
                    />
                </Modal.Content>
            </Modal>
            <Modal open={isDeleteOpen} setOpen={setIsDeleteOpen}>
                <Modal.Content title="Delete note" description="Delete this note">
                    Really wanna delete?
                    <button
                        className="bg-red-300 p-2 rounded-md"
                        onClick={() => {
                            setIsDeleteOpen(false);
                            setTimeout(() => {
                                handleDelete(note.id);
                            }, 500);
                        }}
                    >
                        Yes
                    </button>
                </Modal.Content>
            </Modal>
        </div>
    );
}

const Item = ({
    children,
    onClick,
    closeMenu,
}: {
    children: React.ReactNode;
    onClick: () => void;
    closeMenu: () => Promise<void>;
}) => {
    const controls = useAnimationControls();

    return (
        <DropdownMenuItem
            onSelect={async (e) => {
                e.preventDefault();

                await controls.start({
                    backgroundColor: '#fff',
                    color: '#000',
                    transition: {
                        duration: 0.2,
                    },
                });

                await controls.start({
                    backgroundColor: 'var(--color-sky-400)',
                    color: '#000',
                    transition: {
                        duration: 0.2,
                    },
                });

                await closeMenu();

                onClick();
            }}
            className={`flex items-center gap-2 mb-2 px-3 py-1 select-none rounded-md text-gray-700 data-[highlighted]:bg-sky-400 data-[highlighted]:text-white data-[highlighted]:focus:outline-none transition-colors`}
            asChild
        >
            <motion.div animate={controls}>{children}</motion.div>
        </DropdownMenuItem>
    );
};

export const NoteForm = ({
    note,
    handleUpdate,
    handleCreate,
    afterSave,
}: {
    note?: Note;
    handleUpdate?: (noteId: number, updates: Partial<Note>) => void;
    handleCreate?: (data: NoteInput) => void;
    afterSave: () => void;
}) => {
    const [thisNote, setThisNote] = useState(
        note ?? {
            title: '',
            content: '',
            color: '',
        }
    );
    const [isSaving, setIsSaving] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsSaving(true);

        const data = Object.fromEntries(new FormData(event.currentTarget));

        setTimeout(() => {
            if (note) {
                handleUpdate?.(note.id, data);
            } else {
                handleCreate?.(data as NoteInput);
            }
            setIsSaving(false);

            afterSave();
        }, 1000);
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4">
            <fieldset disabled={isSaving} className="group">
                <div className="group-disabled:opacity-50 space-y-2">
                    <div>
                        <label
                            htmlFor="title"
                            className="text-sm font-medium leading-6 text-gray-900"
                        >
                            Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            className="block w-full rounded-md border border-gray-300 p-2 text-sm text-gray-900 shadow-sm sm:leading-6"
                            placeholder="Type a title..."
                            defaultValue={thisNote?.title}
                            value={thisNote?.title}
                            onChange={(e) =>
                                setThisNote((prev) => ({
                                    ...prev,
                                    title: e.target.value,
                                }))
                            }
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="content"
                            className="text-sm font-medium leading-6 text-gray-900"
                        >
                            Content
                        </label>
                        <textarea
                            id="content"
                            name="content"
                            className="block w-full rounded-md border border-gray-300 p-2 text-sm text-gray-900 shadow-sm sm:leading-6"
                            placeholder="Type the content..."
                            rows={10}
                            defaultValue={thisNote?.content}
                            value={thisNote?.content}
                            onChange={(e) =>
                                setThisNote((prev) => ({
                                    ...prev,
                                    content: e.target.value,
                                }))
                            }
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="color"
                            className="text-sm font-medium leading-6 text-gray-900"
                        >
                            Color
                        </label>
                        <select
                            id="color"
                            name="color"
                            className="p-2 block w-full rounded-md border border-gray-300 text-sm text-gray-900 shadow-sm"
                            defaultValue={thisNote?.color}
                            value={thisNote?.color}
                            onChange={(e) =>
                                setThisNote((prev) => ({
                                    ...prev,
                                    color: e.target.value,
                                }))
                            }
                        >
                            <option value="">Choose a color</option>
                            <option value="bg-white">None</option>
                            <option value="bg-blue-300">Blue</option>{' '}
                            <option value="bg-yellow-300">Yellow</option>{' '}
                            <option value="bg-red-300">Red</option>{' '}
                            <option value="bg-purple-300">Purple</option>{' '}
                            <option value="bg-green-300">Greem</option>
                        </select>
                    </div>
                </div>

                <div className="mt-4 text-right">
                    <Modal.Close className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-600">
                        Cancel
                    </Modal.Close>
                    <button
                        disabled={isSaving}
                        className="inline-flex items-center justify-center bg-green-500 px-4 py-2 text-white text-sm font-medium rounded hover:bg-green-600 group-disabled:pointer-events-none"
                    >
                        <ReloadIcon className="absolute h-4 animate-spin group-enabled:opacity-0" />
                        <span className="group-disabled:opacity-0">Save</span>
                    </button>
                </div>
            </fieldset>
        </form>
    );
};
