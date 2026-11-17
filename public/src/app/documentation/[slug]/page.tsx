import { SHUTDOWN_NOTICE } from "@/utils/shutdownNotice";

export default function DocPage() {
  return (
    <div>
      <h1 className="text-4xl font-extrabold mb-6">Shutdown Notice</h1>
      <pre className="whitespace-pre-wrap break-words bg-gray-50 border border-gray-200 rounded-xl p-6 text-sm sm:text-base text-gray-800 leading-relaxed">
        {SHUTDOWN_NOTICE}
      </pre>
    </div>
  );
}
