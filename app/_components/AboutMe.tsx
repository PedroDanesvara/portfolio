'use client';
import { GENERAL_INFO } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HIGHLIGHTS = [
    'Migrated a platform’s entire infrastructure from Heroku to AWS at Sintatica, cutting monthly cloud costs by 46%.',
    'Built backend, web, and mobile features for Stelar Pay’s payment checkout platform, with CI/CD on GitHub Actions and Azure environments provisioned with Bicep.',
    'Migrated at least 3 telecom backend modules from Perl to Python at CSG, working alongside 4 international teams.',
];

const AboutMe = () => {
    const container = React.useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-in',
                    trigger: container.current,
                    start: 'top 80%',
                    end: 'top 40%',
                    scrub: 0.5,
                },
            });

            tl.from('.slide-up-and-fade', {
                y: 150,
                opacity: 0,
                stagger: 0.05,
            });
        },
        { scope: container },
    );

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'about-me-out',
                    trigger: container.current,
                    start: 'bottom 50%',
                    end: 'bottom 10%',
                    scrub: 0.5,
                },
            });

            tl.to('.slide-up-and-fade', {
                y: -150,
                opacity: 0,
                stagger: 0.02,
            });
        },
        { scope: container },
    );

    return (
        <section className="pb-section" id="about-me">
            <div className="container" ref={container}>
                <h2 className="text-4xl md:text-6xl font-thin mb-20 slide-up-and-fade text-center">
                    Software Engineer with 4+ years of experience building and
                    modernizing web, mobile, and backend systems.
                </h2>

                <p className="pb-3 border-b text-muted-foreground slide-up-and-fade"></p>

                <div className="grid md:grid-cols-12 mt-9">
                    <div className="md:col-span-4">
                        <p className="text-4xl md:text-5xl slide-up-and-fade">
                            Hi, I&apos;m Pedro.
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
                            <p className="slide-up-and-fade">
                                I specialize in Python/Django backends and
                                payment platforms, from online checkout to
                                in-store payment terminals, and I&apos;ve also
                                worked on enterprise software for the telecom
                                industry.
                            </p>
                            <p className="slide-up-and-fade">
                                <span className="text-foreground">
                                    Stack — Core:
                                </span>{' '}
                                Python, Django, React, TypeScript, PostgreSQL,
                                AWS.{' '}
                                <span className="text-foreground">Also:</span>{' '}
                                .NET (C#), Next.js, Angular, React Native,
                                Node.js, Oracle Database, Azure (Bicep), GitHub
                                Actions, Docker, Vitest, Playwright.
                            </p>
                            <div className="slide-up-and-fade">
                                <p className="text-foreground">Highlights</p>
                                <ul className="mt-3 list-disc space-y-3 pl-5">
                                    {HIGHLIGHTS.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                            <p className="slide-up-and-fade">
                                Based in Marabá, Brazil (UTC-3), available for
                                remote roles with daily overlap with US and
                                European teams. Open to Software Engineer
                                positions, backend or full stack.
                            </p>
                            <p className="slide-up-and-fade">
                                Languages: English (advanced), Spanish
                                (intermediate), Portuguese (native).
                            </p>
                            <p className="slide-up-and-fade">
                                Reach me at{' '}
                                <a
                                    href={`mailto:${GENERAL_INFO.email}`}
                                    className="text-foreground hover:text-primary"
                                >
                                    {GENERAL_INFO.email}
                                </a>
                                , or on GitHub at{' '}
                                <a
                                    href={GENERAL_INFO.github}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="text-foreground hover:text-primary"
                                >
                                    github.com/PedroDanesvara
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
