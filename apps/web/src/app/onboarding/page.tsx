'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, ChevronRight, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function OnboardingPage() {
    const [step, setStep] = useState(1);
    const [isUploading, setIsUploading] = useState(false);
    const router = useRouter();

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setIsUploading(true);
            // Simulate API call to /api/agent/extract-cv
            setTimeout(() => {
                setIsUploading(false);
                setStep(2);
            }, 1500);
        }
    };

    const nextStep = () => setStep(step + 1);

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                <div className="mb-8 flex justify-between items-center text-sm font-medium text-gray-500">
                    <span className={step >= 1 ? "text-indigo-600" : ""}>1. Upload CV</span>
                    <span className={step >= 2 ? "text-indigo-600" : ""}>2. Availability</span>
                    <span className={step >= 3 ? "text-indigo-600" : ""}>3. Preferences</span>
                </div>

                {step === 1 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Upload your CV</CardTitle>
                            <CardDescription>
                                We'll extract your skills and experience to find the best matches.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-lg p-10 mt-2 hover:bg-gray-50 transition-colors">
                            <Upload className="h-10 w-10 text-gray-400 mb-4" />
                            <Label htmlFor="cv-upload" className="cursor-pointer bg-indigo-50 text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-100 transition-colors">
                                {isUploading ? 'Analyzing...' : 'Select PDF File'}
                            </Label>
                            <Input
                                id="cv-upload"
                                type="file"
                                accept=".pdf"
                                className="hidden"
                                onChange={handleFileUpload}
                                disabled={isUploading}
                            />
                            <p className="text-xs text-gray-500 mt-2">PDF up to 5MB</p>
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button variant="ghost" onClick={() => setStep(2)}>Skip for now</Button>
                        </CardFooter>
                    </Card>
                )}

                {step === 2 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>When are you available?</CardTitle>
                            <CardDescription>Set your standard weekly availability.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4">
                                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                                    <div key={day} className="flex items-center space-x-2 border p-3 rounded-md">
                                        <input type="checkbox" className="rounded text-indigo-600" defaultChecked />
                                        <span className="text-sm">{day}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 space-y-2">
                                <Label>Max hours per week</Label>
                                <Input type="number" defaultValue={20} className="max-w-[100px]" />
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                            <Button onClick={() => setStep(3)}>Next <ChevronRight className="ml-2 h-4 w-4" /></Button>
                        </CardFooter>
                    </Card>
                )}

                {step === 3 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Preferences</CardTitle>
                            <CardDescription>Refine your job search.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>Preferred City</Label>
                                <Input placeholder="e.g. Berlin" defaultValue="Berlin" />
                            </div>
                            <div className="flex items-center space-x-2 mt-4">
                                <input type="checkbox" id="remote" className="rounded text-indigo-600" />
                                <Label htmlFor="remote">I'm open to Remote work</Label>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                            <Button onClick={() => router.push('/agent')}>
                                Finish Setup <Check className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>
                    </Card>
                )}
            </div>
        </div>
    );
}
