"use client";

import { PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

interface EducationItem {
    id: string;
    data: {
        institution_name?: string;
        degree?: string;
        field_of_study?: string;
        start_date?: string;
        end_date?: string;
        location?: string;
        grade?: string;
        logo?: unknown;
        description?: unknown;
    };
}

export default function EducationSection({ education }: { education: unknown[] | [] }) {
    if (education.length === 0) return null;

    return (
        <section className="py-16 sm:py-20 md:py-24" id="education">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 md:mb-12">Education</h2>
            <div className="space-y-4 sm:space-y-6">
                {education.map((edu: unknown) => {
                    const item = edu as EducationItem;
                    const { data } = item;
                    const startDate = data.start_date || "";
                    const endDate = data.end_date || "";
                    const dateRange = `${startDate} - ${endDate}`;

                    return (
                        <div
                            key={item.id}
                            className="group relative border border-white/10 rounded-lg p-4 sm:p-6 hover:border-indigo-500/50 transition-all duration-300 hover:bg-white/5"
                        >
                            {/* Background glow effect */}
                            <div className="absolute inset-0 bg-linear-to-r from-indigo-500/0 via-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-indigo-500/5 rounded-lg transition-all duration-300 pointer-events-none" />

                            {/* Content */}
                            <div className="relative z-10 flex flex-col md:flex-row gap-4 sm:gap-6">
                                {/* Logo */}
                                {data.logo !== null && data.logo !== undefined && (
                                    <div className="shrink-0">
                                        <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg overflow-hidden bg-white/5 border border-white/10 p-2">
                                            <PrismicNextImage
                                                field={data.logo as Parameters<typeof PrismicNextImage>[0]['field']}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Details */}
                                <div className="flex-1">
                                    {/* Institution Name */}
                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1">
                                        {String(data.institution_name) || ""}
                                    </h3>

                                    {/* Degree & Field */}
                                    {(data.degree !== null && data.degree !== undefined) || (data.field_of_study !== null && data.field_of_study !== undefined) ? (
                                        <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                                            <p className="text-lg text-gray-300 font-medium">
                                                {String(data.degree) || ""}
                                                {data.field_of_study !== null && data.field_of_study !== undefined && (
                                                    <span className="text-gray-400"> - {String(data.field_of_study)}</span>
                                                )}
                                            </p>
                                        </div>
                                    ) : null}

                                    {/* Date Range & Location */}
                                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-400 mb-3">
                                        <span>{dateRange}</span>
                                        {data.location !== null && data.location !== undefined && (
                                            <>
                                                <span className="hidden md:inline">•</span>
                                                <span>{String(data.location)}</span>
                                            </>
                                        )}
                                        {data.grade !== null && data.grade !== undefined && (
                                            <>
                                                <span className="hidden md:inline">•</span>
                                                <span className="text-indigo-400 font-medium">
                                                    Grade: {String(data.grade)}
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    {/* Description */}
                                    {data.description !== null && data.description !== undefined && (
                                        <div className="text-gray-300 max-w-2xl">
                                            <PrismicRichText field={data.description as Parameters<typeof PrismicRichText>[0]['field']} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
