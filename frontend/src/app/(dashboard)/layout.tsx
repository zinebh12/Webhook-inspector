import { Suspense } from "react";

import { Navbar } from "@/components/layout/NavBar";
import { SearchProvider } from "@/lib/search.context";
import AuthGuard from "@/components/layout/AuthGuard";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AuthGuard>
      <main className="bg-[#0b1220] text-white">
        <Suspense>
          <SearchProvider>
            <Navbar /> {children}
          </SearchProvider>
        </Suspense>
      </main>
    </AuthGuard>
  );
};

export default layout;
