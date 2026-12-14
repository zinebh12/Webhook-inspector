export type ToastVariant = "success" | "info" | "error";

export type Toast = {
  title: string;
  message: string;
  variant: ToastVariant;
};

export type ToastProps = {
  title: string;
  message: string;
  variant?: ToastVariant;
  onClose: () => void;
  duration?: number;
};
