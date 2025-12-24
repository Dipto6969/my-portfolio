"use client";

import dynamic from "next/dynamic";
import ContactForm from "@/components/Contact/ContactForm";
import SocialLinks from "@/components/Hero/SocialLinks";
import { PrismicRichText } from "@prismicio/react";
import * as prismic from "@prismicio/client";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";

const ProjectShowcase = dynamic(() => import("@/components/Projects/ProjectShowcase"), { ssr: false });
const SkillsVisualizer = dynamic(() => import("@/components/Skills/SkillsVisualizer"), { ssr: false });
const ExperienceTimeline = dynamic(() => import("@/components/Experience/ExperienceTimeline"), { ssr: false });
const EducationSection = dynamic(() => import("@/components/Education/EducationSection"), { ssr: false });

interface HomeClientProps {
    homepage: prismic.Content.HomepageDocument | null;
    projects: prismic.Content.ProjectDocument[];
    experiences: prismic.Content.ExperienceDocument[];
    skills: prismic.Content.SkillDocument[];
    education: unknown[] | [];
}

export default function HomeClient({ homepage, projects, experiences, skills, education }: HomeClientProps) {
    const data = homepage?.data;

    return (
        <main className="relative min-h-screen">

            <div className="relative pt-20 sm:pt-28 md:pt-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto pointer-events-none" style={{
                zIndex: 1,
                position: 'relative',
                transform: 'translateZ(0)',
                WebkitTransform: 'translateZ(0)',
                willChange: 'transform'
            }}>

                {/* Hero Content */}
                <header className="pointer-events-auto min-h-[85vh] sm:min-h-[90vh] flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-16 items-center">

                    {/* Left Column: Text */}
                    <div className="flex-1 text-left z-10 max-w-2xl">
                        <div className="animate-fade-in-up mb-2">
                            <span className="text-indigo-400 font-medium tracking-wider uppercase mb-2 block text-xs sm:text-sm">Hello, I am</span>

                            {/* Primary Name (Hardcoded for design impact, or we can make dynamic) */}
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-3 sm:mb-4 text-white leading-tight">
                                Mohtasim <br className="hidden md:block" />
                                <span className="text-white">Dipto</span>
                            </h1>

                            {/* Secondary Headline (Role) - Smaller as requested */}
                            {data?.headline && (
                                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-gray-300 mb-4 sm:mb-6 **:m-0">
                                    <PrismicRichText field={data.headline} />
                                </div>
                            )}
                        </div>

                        <div className="text-sm sm:text-base md:text-lg text-gray-400 animate-fade-in-up delay-100 mb-6 sm:mb-8 leading-relaxed">
                            {data?.subheadline ? (
                                <PrismicRichText field={data.subheadline} />
                            ) : (
                                <p>Building immersive digital experiences.</p>
                            )}
                        </div>

                        {data?.resume && (
                            <div className="animate-fade-in-up delay-200">
                                <PrismicNextLink
                                    field={data.resume}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-white text-black hover:bg-indigo-50 border border-transparent font-bold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl text-sm sm:text-base"
                                >
                                    Download Resume
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                </PrismicNextLink>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Avatar on the Right */}
                    {data?.avatar && (
                        <div className="shrink-0 flex justify-center md:justify-end animate-fade-in-up delay-300 mt-6 md:mt-0">
                            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-80 lg:w-96 md:h-80 lg:h-96 rounded-3xl sm:rounded-4xl overflow-hidden border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 ease-out">
                                <PrismicNextImage
                                    field={data.avatar}
                                    className="object-cover w-full h-full"
                                    priority
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                            </div>
                        </div>
                    )}
                </header>

                {/* Social Links */}
                <SocialLinks homepage={homepage} />

                <div className="pointer-events-auto space-y-0 mt-0">
                    {/* Sections Order: Skills -> Projects -> Experience -> Education -> Contact */}
                    <SkillsVisualizer skills={skills} />
                    <ProjectShowcase projects={projects} />
                    <ExperienceTimeline experiences={experiences} />
                    <EducationSection education={education} />
                    <ContactForm />
                </div>
            </div>

        </main>
    );
}
