'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_EXPERIENCE } from '@/lib/data';
import { cn } from '@/lib/utils';
import { IExperienceRole } from '@/types';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ChevronDown } from 'lucide-react';
import { useRef, useState } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const roleKey = (company: string, role: IExperienceRole) =>
    `${company}-${role.title}-${role.duration}`;

const Experiences = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [openRoles, setOpenRoles] = useState<Record<string, boolean>>({
        'CSG-Software Engineer-Sep 2025 – Nov 2026': true,
    });

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                    end: 'top 40%',
                    toggleActions: 'restart none none reverse',
                    scrub: 1,
                },
            });

            tl.from('.experience-item', {
                y: 50,
                opacity: 0,
                stagger: 0.3,
            });
        },
        { scope: containerRef },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 50%',
                    end: 'bottom 20%',
                    scrub: 1,
                },
            });

            tl.to(containerRef.current, {
                y: -150,
                opacity: 0,
            });
        },
        { scope: containerRef },
    );

    const toggleRole = (key: string) => {
        setOpenRoles((current) => ({
            ...current,
            [key]: !current[key],
        }));
    };

    return (
        <section className="py-section" id="my-experience">
            <div className="container" ref={containerRef}>
                <SectionTitle title="My Experience" />

                <div className="grid gap-20">
                    {MY_EXPERIENCE.map((item) => (
                        <div
                            key={item.company}
                            className="experience-item"
                        >
                            <p className="text-xl text-muted-foreground">
                                {item.company}
                            </p>
                            <p className="mt-2 text-base text-muted-foreground">
                                {[
                                    item.employmentType,
                                    item.location,
                                    item.workMode,
                                ]
                                    .filter(Boolean)
                                    .join(' · ')}
                            </p>

                            <div
                                className={cn(
                                    'mt-8 space-y-12',
                                    item.roles.length > 1 &&
                                        'border-l border-border pl-5 sm:pl-8',
                                )}
                            >
                                {item.roles.map((role) => {
                                    const key = roleKey(item.company, role);
                                    const isOpen = Boolean(openRoles[key]);

                                    return (
                                        <div key={key}>
                                            <p className="text-4xl sm:text-5xl font-anton leading-[0.95] break-words">
                                                {role.title}
                                            </p>
                                            <p className="mt-3 text-lg text-muted-foreground">
                                                {role.duration}
                                            </p>
                                            {role.summary && (
                                                <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-muted-foreground">
                                                    {role.summary}
                                                </p>
                                            )}

                                            <button
                                                type="button"
                                                className="mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary"
                                                aria-expanded={isOpen}
                                                onClick={() => toggleRole(key)}
                                            >
                                                {isOpen
                                                    ? 'Hide details'
                                                    : 'View details'}
                                                <ChevronDown
                                                    size={16}
                                                    className={cn(
                                                        'transition-transform duration-300',
                                                        isOpen && 'rotate-180',
                                                    )}
                                                />
                                            </button>

                                            <div
                                                className={cn(
                                                    'grid transition-[grid-template-rows] duration-300',
                                                    isOpen
                                                        ? 'grid-rows-[1fr]'
                                                        : 'grid-rows-[0fr]',
                                                )}
                                            >
                                                <div className="overflow-hidden">
                                                    <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-5 text-base leading-relaxed text-muted-foreground">
                                                        {role.bullets.map(
                                                            (bullet) => (
                                                                <li
                                                                    key={bullet}
                                                                >
                                                                    {bullet}
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                    <ul className="mt-5 flex max-w-3xl flex-wrap gap-2">
                                                        {role.tech.map(
                                                            (skill) => (
                                                                <li
                                                                    key={skill}
                                                                    className="rounded-full border border-border px-3 py-1 text-sm text-foreground"
                                                                >
                                                                    {skill}
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                    {role.link && (
                                                        <a
                                                            href={role.link.url}
                                                            target="_blank"
                                                            rel="noreferrer noopener"
                                                            className="mt-5 inline-block text-base text-primary hover:underline"
                                                        >
                                                            {role.link.label}
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experiences;
