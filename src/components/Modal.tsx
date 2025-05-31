import { Cross1Icon } from '@radix-ui/react-icons';
import { Dialog } from 'radix-ui';
import { ReactNode } from 'react';

interface ModalProps {
    open?: boolean;
    setOpen?: (open: boolean) => void;
    children: ReactNode;
}

export default function Modal({ open, setOpen, children }: ModalProps) {
    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            {children}
        </Dialog.Root>
    );
}

interface ModalContentProps {
    title: string;
    description?: string;
    children: ReactNode;
}

function ModalContent({ title, description, children }: ModalContentProps) {
    return (
        <Dialog.Portal>
            {description && (
                <Dialog.Description className="hidden">{description}</Dialog.Description>
            )}
            <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-[dialog-overlay-show_500ms] data-[state=closed]:animate-[dialog-overlay-hide_500ms]" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white text-gray-900 p-8 shadow rounded-md data-[state=open]:animate-[dialog-content-show_500ms] data-[state=closed]:animate-[dialog-content-hide_500ms]">
                <div className="flex items-center justify-between">
                    <Dialog.Title className="text-xl">{title}</Dialog.Title>
                    <Dialog.Close className="text-gray-300 hover:text-gray-400">
                        <Cross1Icon />
                    </Dialog.Close>
                </div>

                {children}
            </Dialog.Content>
        </Dialog.Portal>
    );
}

Modal.Button = Dialog.Trigger;
Modal.Close = Dialog.Close;
Modal.Content = ModalContent;
Modal.Remo = 'nice guy';
