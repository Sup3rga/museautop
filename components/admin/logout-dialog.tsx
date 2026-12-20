'use client';

import { Button, Modal } from '@heroui/react';
import { Clock, LogOut } from 'lucide-react';

type LogoutDialogProps = {
  open: boolean;
  isForced: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

const COPY = {
  voluntary: {
    icon: LogOut,
    title: 'Se déconnecter ?',
    message: 'Vous devrez saisir à nouveau vos identifiants pour revenir au panneau.',
    confirm: 'Se déconnecter',
  },
  forced: {
    icon: Clock,
    title: 'Votre session a expiré',
    message: 'Vous allez être déconnecté(e). Reconnectez-vous pour reprendre votre travail.',
    confirm: 'Se reconnecter',
  },
};

export function LogoutDialog({ open, isForced, onCancel, onConfirm }: LogoutDialogProps) {
  const { icon: Icon, title, message, confirm } = isForced ? COPY.forced : COPY.voluntary;

  return (
    <Modal>
      <Modal.Backdrop isOpen={open} onOpenChange={(isOpen) => !isOpen && onCancel()}
        isDismissable={!isForced} isKeyboardDismissDisabled={isForced} variant="blur">
        <Modal.Container placement="center">
          <Modal.Dialog className="admin-theme rounded-3xl p-7 text-center text-[#12172d] [--spacing:0.25rem] sm:max-w-sm">
            <Modal.Header className="flex flex-col items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-[#12172d]/6">
                <Icon aria-hidden className="size-6" />
              </span>
              <Modal.Heading className="text-xl font-bold">{title}</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="mt-2 text-sm leading-relaxed text-[#12172d]/65">{message}</Modal.Body>
            <Modal.Footer className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
              {!isForced && (
                <Button variant="outline" className="w-full rounded-xl!" onPress={onCancel}>Annuler</Button>
              )}
              <Button variant="primary" className="w-full rounded-xl!" onPress={onConfirm}>{confirm}</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
