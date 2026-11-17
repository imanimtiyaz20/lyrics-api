import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { SHUTDOWN_NOTICE } from "@/utils/shutdownNotice";

export default function LyricsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <Navbar />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-black mb-8">
          lyrics-api is no longer maintained
        </h1>

        <pre className="whitespace-pre-wrap break-words bg-gray-50 border border-gray-200 rounded-xl p-6 text-sm sm:text-base text-gray-800 leading-relaxed">
          {SHUTDOWN_NOTICE}
        </pre>
      </main>

      <Footer />
    </div>
  );
}
