import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export default function Layout() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
            <Header />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
                {/* Child routes matching the URL will render here */}
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
