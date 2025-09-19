import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Topbar />
                <div className="flex-1 p-8 bg-gray-100">
                    {children}
                </div>
            </div>

        </div>
    );
}
