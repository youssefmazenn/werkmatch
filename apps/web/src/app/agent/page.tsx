import { ChatInterface } from "@/components/agent/chat-interface";
import { ProfileSidebar } from "@/components/agent/profile-sidebar";

export default function AgentPage() {
    return (
        <div className="flex h-screen bg-white">
            <ProfileSidebar />
            <div className="flex-1 p-4 md:p-6 flex flex-col">
                <header className="mb-4">
                    <h1 className="text-xl font-bold">WerkMatch Agent</h1>
                    <p className="text-sm text-gray-500">I'm here to find you the perfect student job.</p>
                </header>
                <div className="flex-1 h-full min-h-0">
                    <ChatInterface />
                </div>
            </div>
        </div>
    );
}
