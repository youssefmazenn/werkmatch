import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BadgeCheck, Clock, XCircle, CheckCircle } from "lucide-react";

export default function ApplicationsPage() {
    const applications = [
        { id: 1, title: "Working Student Python", company: "TechCorp", status: "Applied", date: "2 days ago" },
        { id: 2, title: "Frontend Developer", company: "Creative Studio", status: "Interview", date: "1 week ago" },
        { id: 3, title: "Data Analyst", company: "DataFlow", status: "Saved", date: "3 days ago" },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Applied': return 'bg-blue-100 text-blue-700';
            case 'Interview': return 'bg-purple-100 text-purple-700';
            case 'Offer': return 'bg-green-100 text-green-700';
            case 'Saved': return 'bg-gray-100 text-gray-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="container mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold mb-6">My Applications</h1>

            <div className="grid gap-4">
                {applications.map(app => (
                    <Card key={app.id} className="flex flex-row items-center justify-between p-4">
                        <div>
                            <h3 className="font-semibold text-lg">{app.title}</h3>
                            <p className="text-sm text-gray-500">{app.company} • {app.date}</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(app.status)}`}>
                            {app.status}
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
