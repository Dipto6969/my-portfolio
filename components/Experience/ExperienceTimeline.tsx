"use client";

import { ExperienceDocument } from "@/prismicio-types";
import { PrismicRichText } from "@prismicio/react";

export default function ExperienceTimeline({ experiences }: { experiences: ExperienceDocument[] }) {
    if (experiences.length === 0) return null;

    return (
        <section className="py-16 sm:py-20 md:py-24" id="experience">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12">Experience</h2>
            <div className="space-y-4 sm:space-y-6">
                {experiences.map((exp) => {
                    const data = exp.data as any;
                    const startDate = data.start_date || "";
                    const endDate = data.end_date || "";
                    const dateRange = `${startDate} - ${endDate}`;

                    return (
                        <div
                            key={exp.id}
                            className="group relative border border-white/10 rounded-lg p-4 sm:p-6 hover:border-indigo-500/50 transition-all duration-300 hover:bg-white/5"
                        >
                            {/* Background glow effect */}
                            <div className="absolute inset-0 bg-linear-to-r from-indigo-500/0 via-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-indigo-500/5 rounded-lg transition-all duration-300 pointer-events-none" />

                            {/* Content */}
                            <div className="relative z-10">
                                {/* Header: Job Title & Employment Type */}
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white">
                                        {data.job_title}
                                    </h3>
                                    {data.employment_type && (
                                        <span className="text-xs sm:text-sm font-medium text-indigo-400 mt-1 md:mt-0 inline-block md:inline">
                                            {data.employment_type}
                                        </span>
                                    )}
                                </div>

                                {/* Company & Location */}
                                <div className="flex flex-col md:flex-row md:items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
                                    <p className="text-base sm:text-lg text-gray-300 font-medium">
                                        {data.company}
                                    </p>
                                    {data.location && (
                                        <span className="text-gray-500 md:before:content-['•'] md:before:mx-2">
                                            {data.location}
                                        </span>
                                    )}
                                </div>

                                {/* Date Range */}
                                <p className="text-sm text-gray-400 mb-4">
                                    {dateRange}
                                </p>

                                {/* Description */}
                                <div className="mb-4 text-gray-300 max-w-2xl">
                                    <PrismicRichText field={data.description} />
                                </div>

                                {/* Skills */}
                                {data.skills && data.skills.length > 0 && (
                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                                        {data.skills.map((skill: any, index: number) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 text-sm bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 rounded-full hover:bg-indigo-500/20 transition-colors"
                                            >
                                                {skill.skill_name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
