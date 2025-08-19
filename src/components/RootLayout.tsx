import { Outlet } from "@tanstack/react-router";
import { Header } from "@/components/Header";

export const RootLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-6">
        <Outlet />
      </main>
    </div>
  );
};
