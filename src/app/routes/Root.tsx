import { Outlet, ScrollRestoration } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export default function Root() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#FF2A2A]/30 selection:text-[#FF2A2A] overflow-x-hidden font-sans antialiased">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
