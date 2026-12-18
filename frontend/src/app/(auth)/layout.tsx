import GuestGuard from "@/components/layout/GuestGuard";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <GuestGuard>{children}</GuestGuard>;
};

export default layout;
