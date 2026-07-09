import ChatbotWidget from './ChatbotWidget';
import Navbar from './Navbar';
import Footer from './Footer';

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#030712] text-slate-200 selection:bg-emerald-500/30">
      <Navbar />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 mt-20 overflow-y-auto p-6 md:p-10 scrollbar-hide">
          <div className="max-w-7xl mx-auto">
            <section className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md p-8 min-h-[400px]">
              {children}
            </section>
          </div>
        </div>
        <Footer />
      </main>
      <ChatbotWidget />
    </div>
  );
}
