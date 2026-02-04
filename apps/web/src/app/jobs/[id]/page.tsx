import { Button } from "@/components/ui/button";
import { BadgeCheck, MapPin, Clock, Building2, ExternalLink } from "lucide-react";
import Link from 'next/link';

export default function JobDetailPage({ params }: { params: { id: string } }) {
    // Mock data based on id
    const job = {
        id: params.id,
        title: 'Working Student - Backend/Python',
        company: 'TechCorp GmbH',
        city: 'Berlin',
        remote_type: 'Hybrid',
        hours: 20,
        description: `We are looking for a motivated student to join our backend team.
        
        Requirements:
        - Python knowledge
        - Interest in FastAPI
        - Available 20h/week
        
        Benefits:
        - Flexible hours
        - Free coffee`,
        match_score: 95,
        match_reason: ['Perfect stack match (Python/FastAPI)', 'Fits availability (Mon/Wed)', 'Hybrid in Berlin']
    };

    return (
        <div className="container mx-auto py-8 px-4 max-w-4xl">
            <Link href="/jobs" className="text-sm text-gray-500 hover:underline mb-4 inline-block">&larr; Back to jobs</Link>

            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border overflow-hidden p-6 md:p-8">
                <header className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{job.title}</h1>
                        <div className="flex items-center text-lg text-gray-600 dark:text-gray-300 mt-2">
                            <Building2 className="h-5 w-5 mr-1" /> {job.company}
                        </div>
                        <div className="flex gap-4 text-sm text-gray-500 mt-3">
                            <div className="flex items-center"><MapPin className="h-4 w-4 mr-1" /> {job.city}</div>
                            <div className="flex items-center"><Clock className="h-4 w-4 mr-1" /> {job.remote_type} • {job.hours}h/week</div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 w-full md:w-auto">
                        <Button>Apply Now <ExternalLink className="ml-2 h-4 w-4" /></Button>
                        <Button variant="outline">Save Job</Button>
                    </div>
                </header>

                <hr className="my-6 border-gray-100 dark:border-zinc-800" />

                {/* AI Explanation Section */}
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg mb-8">
                    <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 flex items-center mb-2">
                        <BadgeCheck className="h-5 w-5 mr-2" /> Why this matches you
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-indigo-800 dark:text-indigo-200">
                        {job.match_reason.map((r, i) => (
                            <li key={i}>{r}</li>
                        ))}
                    </ul>
                </div>

                <div className="prose dark:prose-invert max-w-none">
                    <h3 className="text-xl font-semibold mb-2">Description</h3>
                    <p className="whitespace-pre-line">{job.description}</p>
                </div>
            </div>
        </div>
    );
}
