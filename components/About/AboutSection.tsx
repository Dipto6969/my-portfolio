"use client";

import { PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import { HomepageDocument } from "@/prismicio-types";
import { PrismicNextLink } from "@prismicio/next";

export default function AboutSection({ data }: { data: HomepageDocument["data"] }) {
    if (!data.about_heading && !data.about_text) return null;

    return (
        <section className="py-24" id="about">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                    {data.about_heading && (
                        <div className="text-4xl font-bold mb-6 [&_*]:m-0">
                            <PrismicRichText field={data.about_heading} />
                        </div>
                    )}

                    {data.about_text && (
                        <div className="text-gray-300 text-lg mb-8 space-y-4">
                            <PrismicRichText field={data.about_text} />
                        </div>
                    )}

                    {data.resume && (
                        <PrismicNextLink
                            field={data.resume}
                            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105"
                        >
                            Download Resume
                        </PrismicNextLink>
                    )}
                </div>

                <div className="order-1 md:order-2 flex justify-center">
                    {data.avatar && (
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-indigo-500/30">
                            <PrismicNextImage
                                field={data.avatar}
                                className="object-cover w-full h-full"
                                priority
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
