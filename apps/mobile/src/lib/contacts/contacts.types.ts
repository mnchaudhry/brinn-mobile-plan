export interface PickedContact {
  name: string;
  phone: string | null;
  birthday: string | null;
}

export type ContactResult = { status: 'picked'; contact: PickedContact } | { status: 'cancelled' } | { status: 'refused' };
