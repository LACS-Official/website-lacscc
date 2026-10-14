interface ModalAction {
  href?: string;
  target?: string;
  text: string;
  icon?: string;
  className?: string;
  onClick?: () => void;
  isPrimary?: boolean;
}

interface Window {
  showModal?: (imageUrl?: string, title?: string, description?: string, actions?: ModalAction[]) => void;
  hideModal?: () => void;
  toggleAppTheme?: () => void;
  toggleAppLanguage?: () => void;
}
