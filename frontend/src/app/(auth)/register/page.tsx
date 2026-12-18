import { AuthIntro } from "@/components/ui/AuthIntro";
import RegisterForm from "@/features/register/components/RegisterForm";

const page = () => {
  return (
    <div className="min-h-screen bg-app-background lg:grid lg:grid-cols-2">
      <AuthIntro />
      <RegisterForm />
    </div>
  );
};

export default page;
