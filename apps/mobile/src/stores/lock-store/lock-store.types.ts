export interface LockState {
  isOpen: boolean;
  open: () => void;
  shut: () => void;
}
