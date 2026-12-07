'use client';
import SectionTitle from '@/components/SectionTitle';
import { MY_STACK } from '@/lib/data';
import { ISkill } from '@/types';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import {
    Blocks,
    Boxes,
    Braces,
    CreditCard,
    Database,
    FlaskConical,
    TestTube2,
    Workflow,
    type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import React, { useRef } from 'react';

const SKILL_GLYPHS: Record<NonNullable<ISkill['glyph']>, LucideIcon> = {
    braces: Braces,
    boxes: Boxes,
    database: Database,
    blocks: Blocks,
    workflow: Workflow,
    'test-tube': TestTube2,
    flask: FlaskConical,
    'credit-card': CreditCard,
};

const SkillGlyph = ({ glyph }: { glyph?: ISkill['glyph'] }) => {
    if (!glyph) return null;
    const Icon = SKILL_GLYPHS[glyph];
    return <Icon size={32} strokeWidth={1.75} aria-hidden />;
};

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Skills = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const slideUpEl =
                containerRef.current?.querySelectorAll('.slide-up');

            if (!slideUpEl?.length) return;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                    end: 'top 45%',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up', {
                opacity: 0,
                y: 40,
                ease: 'none',
                stagger: 0.4,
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
                    end: 'bottom 10%',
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

    return (
        <section id="skills" ref={containerRef}>
            <div className="container">
                <SectionTitle title="Skills" />

                <div className="space-y-20">
                    {Object.entries(MY_STACK).map(([key, value]) => (
                        <div className="grid sm:grid-cols-12" key={key}>
                            <div className="sm:col-span-5">
                                <p className="slide-up text-5xl font-anton leading-none text-muted-foreground uppercase">
                                    {key}
                                </p>
                            </div>

                            <div className="sm:col-span-7 flex gap-x-11 gap-y-9 flex-wrap">
                                {value.map((item) => (
                                    <div
                                        className="slide-up flex gap-3.5 items-center leading-none"
                                        key={item.name}
                                    >
                                        <span className="inline-flex h-10 min-w-10 shrink-0 items-center justify-center text-foreground">
                                            {item.icon ? (
                                                <Image
                                                    src={item.icon}
                                                    alt=""
                                                    width={80}
                                                    height={40}
                                                    unoptimized={item.icon.endsWith(
                                                        '.svg',
                                                    )}
                                                    className="h-10 w-auto max-w-[4.75rem] object-contain"
                                                />
                                            ) : (
                                                <SkillGlyph glyph={item.glyph} />
                                            )}
                                        </span>
                                        <span className="text-2xl">
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
