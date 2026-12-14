export type ToastVariant = "success" | "info" | "error";

export type Toast = {
  title: string;
  message: string;
  variant: ToastVariant;
};
