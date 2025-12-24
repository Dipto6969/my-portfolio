"use client";

import { useRef, useEffect, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SkillDocument } from "@/prismicio-types";
import { PrismicNextImage } from "@prismicio/next";

gsap.registerPlugin(ScrollTrigger);

interface SkillCategory {
    title: string;
    skills: SkillDocument[];
}

export default function SkillsVisualizer({ skills }: { skills: SkillDocument[] }) {
    const sectionRef = useRef<HTMLElement>(null);

    // Categorize skills
    const categories = useMemo<SkillCategory[]>(() => {
        const frontend = skills.filter(s => s.data.category === "Frontend");
        const backend = skills.filter(s => s.data.category === "Backend");
        const database = skills.filter(s => s.data.category === "Database");
        const tools = skills.filter(s => 
            s.data.category !== "Frontend" && 
            s.data.category !== "Backend" && 
            s.data.category !== "Database" &&
            s.data.category !== null
        );

        return [
            { title: "Frontend", skills: frontend },
            { title: "Backend", skills: backend },
            { title: "Database", skills: database },
            { title: "Tools & Platforms", skills: tools },
        ].filter(cat => cat.skills.length > 0); // Only show categories with skills
    }, [skills]);

    useEffect(() => {
        if (!sectionRef.current || categories.length === 0) return;

        const ctx = gsap.context(() => {
            // Animate each category
            categories.forEach((_, index) => {
                const categoryElement = sectionRef.current?.querySelector(`[data-category-index="${index}"]`);
                if (!categoryElement) return;

                const items = categoryElement.querySelectorAll('.skill-item');
                
                gsap.fromTo(
                    items,
                    {
                        opacity: 0,
                        y: 20,
                        scale: 0.95,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.3,
                        stagger: 0.03,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: categoryElement,
                            start: "top 90%",
                            once: true,
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [categories]);

    if (skills.length === 0) return null;

    return (
        <section ref={sectionRef} className="py-16 sm:py-20 md:py-24" id="skills">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 text-center bg-linear-to-r from-white via-indigo-200 to-white bg-clip-text text-transparent">
                    Technologies
                </h2>
                <p className="text-center text-gray-400 mb-12 sm:mb-16 text-base sm:text-lg">
                    Tools & frameworks I use to bring ideas to life
                </p>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                    {categories.map((category, index) => (
                        <div 
                            key={category.title} 
                            data-category-index={index}
                            className="bg-linear-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-indigo-500/50 transition-all duration-500 shadow-xl"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-2 h-8 bg-linear-to-b from-indigo-500 to-purple-500 rounded-full"></div>
                                <h3 className="text-2xl md:text-3xl font-bold text-white">
                                    {category.title}
                                </h3>
                            </div>
                            <ul className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <li
                                        key={skill.id}
                                        className="skill-item px-5 py-2.5 bg-gray-800/80 backdrop-blur border border-gray-700 rounded-xl text-base text-gray-200 hover:bg-linear-to-r hover:from-indigo-600/20 hover:to-purple-600/20 hover:border-indigo-500 hover:text-white hover:scale-105 transition-all duration-300 cursor-default flex items-center gap-2.5 shadow-lg hover:shadow-indigo-500/20"
                                    >
                                        {skill.data.icon_image?.url && (
                                            <div className="w-6 h-6 shrink-0 bg-white rounded-lg flex items-center justify-center p-0.5">
                                                <PrismicNextImage
                                                    field={skill.data.icon_image}
                                                    className="w-full h-full object-contain"
                                                    fallbackAlt=""
                                                />
                                            </div>
                                        )}
                                        <span className="whitespace-nowrap font-medium">{skill.data.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
