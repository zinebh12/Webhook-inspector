import { AuthIntro } from "@/components/ui/AuthIntro";
import LoginForm from "@/features/login/components/LoginForm";
const page = () => {
  return (
    <div className="min-h-screen bg-app-background lg:grid lg:grid-cols-2">
      <AuthIntro />
      <LoginForm />
    </div>
  );
};

export default page;
