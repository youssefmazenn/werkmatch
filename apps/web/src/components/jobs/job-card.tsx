import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BadgeCheck, MapPin, Clock, Building2 } from 'lucide-react';

interface JobCardProps {
    id: string;
    title: string;
    company: string;
    city: string;
    remote_type: string;
    match_score: number;
    match_reason: string[];
}

export function JobCard({ id, title, company, city, remote_type, match_score, match_reason }: JobCardProps) {
    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg font-bold text-gray-900 dark:text-white">
                            <Link href={`/jobs/${id}`} className="hover:underline">{title}</Link>
                        </CardTitle>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                            <Building2 className="h-4 w-4 mr-1" /> {company}
                        </div>
                    </div>
                    {match_score > 80 && (
                        <div className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full flex items-center">
                            <BadgeCheck className="h-3 w-3 mr-1" /> {match_score}% Match
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent className="pb-3">
                <div className="flex gap-4 text-xs text-gray-500 mb-3">
                    <div className="flex items-center"><MapPin className="h-3 w-3 mr-1" /> {city}</div>
                    <div className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {remote_type}</div>
                </div>

                {match_reason && match_reason.length > 0 && (
                    <div className="bg-indigo-50 dark:bg-zinc-800/50 p-2 rounded-md text-xs text-indigo-800 dark:text-indigo-300">
                        <p className="font-semibold mb-1">Why it matches:</p>
                        <ul className="list-disc list-inside space-y-0.5">
                            {match_reason.map((r, i) => (
                                <li key={i}>{r}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </CardContent>
            <CardFooter>
                <Button className="w-full" variant="outline" asChild>
                    <Link href={`/jobs/${id}`}>View Details</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
