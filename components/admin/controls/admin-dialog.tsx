'use client';

import { Modal } from '@heroui/react';
import type { ReactNode } from 'react';

export type AdminDialogProps = {
  title?: ReactNode;
  open: boolean;
  onClose?: () => void;
  content?: ReactNode;
  buttons?: ReactNode;
};

export function AdminDialog({ title, open, onClose, content, buttons }: AdminDialogProps) {
  return (
    <Modal>
      <Modal.Backdrop isOpen={open} onOpenChange={(isOpen) => !isOpen && onClose?.()}
        isDismissable={Boolean(onClose)} isKeyboardDismissDisabled={!onClose}>
        <Modal.Container>
          <Modal.Dialog className="admin-theme rounded-3xl text-[#12172d] [--spacing:0.25rem] sm:max-w-md" aria-label="Boîte de dialogue">
            {title && (
              <Modal.Header>
                <Modal.Heading>{title}</Modal.Heading>
              </Modal.Header>
            )}
            <Modal.Body>{content}</Modal.Body>
            {buttons && <Modal.Footer>{buttons}</Modal.Footer>}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
