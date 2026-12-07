'use client';
import SectionTitle from '@/components/SectionTitle';
import { CERTIFICATIONS, EDUCATION } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Education = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                    end: 'top 45%',
                    toggleActions: 'restart none none reverse',
                    scrub: 1,
                },
            });

            tl.from('.education-item', {
                y: 40,
                opacity: 0,
                stagger: 0.15,
            });
        },
        { scope: containerRef },
    );

    return (
        <section className="pb-section" id="education">
            <div className="container" ref={containerRef}>
                <SectionTitle title="Education" />

                <div className="education-item">
                    <p className="text-xl text-muted-foreground">
                        {EDUCATION.school}
                    </p>
                    <p className="mt-3.5 text-4xl sm:text-5xl font-anton leading-[0.95]">
                        {EDUCATION.degree}
                    </p>
                    <p className="mt-3 text-lg text-muted-foreground">
                        {EDUCATION.duration}
                    </p>
                </div>

                <div className="education-item mt-16">
                    <p className="text-sm uppercase tracking-widest text-muted-foreground">
                        Certifications
                    </p>
                    <p className="mt-3 text-xl text-muted-foreground">
                        {CERTIFICATIONS.provider}
                    </p>
                    <p className="mt-3 text-3xl sm:text-4xl font-anton leading-[0.95]">
                        {CERTIFICATIONS.course}
                    </p>

                    <div className="mt-8 grid gap-8">
                        {CERTIFICATIONS.modules.map((module) => (
                            <div key={module.name}>
                                <p className="text-lg text-foreground">
                                    {module.name}
                                </p>
                                <p className="mt-1 text-muted-foreground">
                                    {module.date}
                                </p>
                                {module.skills && (
                                    <ul className="mt-3 flex flex-wrap gap-2">
                                        {module.skills.map((skill) => (
                                            <li
                                                key={skill}
                                                className="rounded-full border border-border px-3 py-1 text-sm text-foreground"
                                            >
                                                {skill}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
