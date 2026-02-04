'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit2 } from "lucide-react";

export function ProfileSidebar() {
    // Mock data - would come from API/Context
    const facts = {
        availability: "Mon, Wed (09:00 - 17:00)",
        city: "Berlin",
        remote: "Hybrid allowed",
        hours: "Max 20h/week",
        skills: ["Python", "React", "FastAPI"],
        learning: ["AWS", "System Design"]
    };

    return (
        <div className="w-80 border-r bg-gray-50/50 dark:bg-zinc-900/50 h-full p-4 overflow-y-auto hidden md:block">
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-lg">Your Profile</h2>
                    <Button variant="ghost" size="icon"><Edit2 className="h-4 w-4" /></Button>
                </div>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Availability</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm font-medium">{facts.availability}</p>
                        <p className="text-xs text-gray-500 mt-1">{facts.hours}</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1">
                        <p className="text-sm font-medium">{facts.city}</p>
                        <p className="text-xs text-gray-500">{facts.remote}</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Skills</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-1">
                            {facts.skills.map(s => (
                                <span key={s} className="bg-indigo-100 text-indigo-700 text-xs px-2 py-0.5 rounded-full">{s}</span>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">Want to Learn</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-1">
                            {facts.learning.map(s => (
                                <span key={s} className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">{s}</span>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
