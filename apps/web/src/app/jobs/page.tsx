import { JobCard } from "@/components/jobs/job-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function JobsPage() {
    // Mock data
    const jobs = [
        {
            id: '1',
            title: 'Working Student - Backend/Python',
            company: 'TechCorp GmbH',
            city: 'Berlin',
            remote_type: 'Hybrid',
            match_score: 95,
            match_reason: ['Perfect stack match (Python/FastAPI)', 'Fits availability (Mon/Wed)', 'Hybrid in Berlin']
        },
        {
            id: '2',
            title: 'Data Engineering Werkstudent',
            company: 'DataFlow Inc.',
            city: 'Berlin',
            remote_type: 'Remote',
            match_score: 85,
            match_reason: ['Good learning opportunity for AWS', 'Fully Remote']
        },
        {
            id: '3',
            title: 'Frontend Developer (Student)',
            company: 'Creative Studio',
            city: 'Hamburg',
            remote_type: 'Onsite',
            match_score: 40,
            match_reason: [] // Low match
        }
    ];

    return (
        <div className="container mx-auto py-8 px-4 flex flex-col md:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="w-full md:w-64 space-y-6">
                <div>
                    <h3 className="font-semibold mb-4">Filters</h3>
                    <div className="space-y-4">
                        <div>
                            <Label>Location</Label>
                            <Input placeholder="City..." />
                        </div>
                        <div>
                            <Label className="block mb-2">Type</Label>
                            <div className="space-y-2">
                                <label className="flex items-center space-x-2 text-sm">
                                    <input type="checkbox" className="rounded" /> <span>Remote</span>
                                </label>
                                <label className="flex items-center space-x-2 text-sm">
                                    <input type="checkbox" className="rounded" /> <span>Hybrid</span>
                                </label>
                            </div>
                        </div>
                        <Button className="w-full">Apply Filters</Button>
                    </div>
                </div>
            </aside>

            {/* Main Feed */}
            <main className="flex-1">
                <h1 className="text-2xl font-bold mb-6">Recommended for you</h1>
                <div className="space-y-4">
                    {jobs.map(job => (
                        <JobCard key={job.id} {...job} />
                    ))}
                </div>
            </main>
        </div>
    );
}
