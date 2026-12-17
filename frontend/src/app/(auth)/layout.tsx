import AuthGuard from "@/components/layout/AuthGuard";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <AuthGuard requireAuth={false}>{children}</AuthGuard>;
};

export default layout;
