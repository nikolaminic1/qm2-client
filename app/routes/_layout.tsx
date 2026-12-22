import { Outlet } from "react-router";
import { Footer } from "~/features/navigation/Footer";
import { Navbar } from "~/features/navigation/Navbar";

export default function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
