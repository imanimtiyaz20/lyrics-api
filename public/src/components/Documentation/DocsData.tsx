import { SHUTDOWN_NOTICE } from "@/utils/shutdownNotice";

const ShutdownSection = () => (
    <pre className="whitespace-pre-wrap break-words bg-gray-50 border border-gray-200 rounded-xl p-6 text-sm sm:text-base text-gray-800 leading-relaxed">
        {SHUTDOWN_NOTICE}
    </pre>
);

export const DOCS_STRUCTURE = [
    {
        category: "Status",
        items: [
            {
                title: "Shutdown Notice",
                slug: "status",
                content: (
                    <ShutdownSection />
                ),
            },
        ],
    },
];
