'use client';

import { useRef, useEffect, useState, useCallback, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import styles from './ProjectsOverlay.module.css';
import DigitalGlitchTail from '@/components/ui/DigitalGlitchTail';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, Draggable);
}

// --- LOGO MAPPING ---
// Using SimpleIcons CDN for consistent SVG logos
const TECH_LOGOS: Record<string, string> = {
    'Python': 'https://cdn.simpleicons.org/python/white',
    'FastAPI': 'https://cdn.simpleicons.org/fastapi/white',
    'Docker': 'https://cdn.simpleicons.org/docker/white',
    'Rust': 'https://cdn.simpleicons.org/rust/white',
    'PyTorch': 'https://cdn.simpleicons.org/pytorch/white',
    'GitHub Actions': 'https://cdn.simpleicons.org/githubactions/white',
    'Streamlit': 'https://cdn.simpleicons.org/streamlit/white',
    'LangGraph': 'https://cdn.simpleicons.org/langchain/white',
    'Tauri': 'https://cdn.simpleicons.org/tauri/white',
    'Flutter': 'https://cdn.simpleicons.org/flutter/white',
    'Firebase': 'https://cdn.simpleicons.org/firebase/white',
    'Gemini': 'https://cdn.simpleicons.org/googlegemini/white',
    'SQLite': 'https://cdn.simpleicons.org/sqlite/white',
    'Next.js': 'https://cdn.simpleicons.org/nextdotjs/white',
    'TypeScript': 'https://cdn.simpleicons.org/typescript/white',
    'React': 'https://cdn.simpleicons.org/react/white',
    'Tailwind': 'https://cdn.simpleicons.org/tailwindcss/white',
};

// --- ANIMATION CONSTANTS ---
const NUM_PATHS = 2;
const NUM_POINTS = 10;
const STABLE_DELAYS = [0.02, 0.05, 0.03, 0.06, 0.04, 0.07, 0.03, 0.05, 0.04, 0.02];
const DELAY_PER_PATH = 0.1;

// --- REAL PROJECT DATA ---
interface ProjectItem {
    id: number;
    title: string;
    category: string;
    year: string;
    description: string;
    longDescription: string;
    features: string[];
    tags: string[];
    image: string;
    github: string;
    live?: string;
    color: string;
}

const PROJECTS: ProjectItem[] = [
    {
        id: 1,
        title: 'AEGIS SUPPORT COPILOT',
        category: 'AI Agents / Evals',
        year: '2026',
        description: 'Durable multi-agent support copilot with LangGraph SQLite checkpointing, HITL approval gates, multi-LLM failover, and an LLM-as-a-judge CI gate.',
        longDescription: `A production-grade multi-agent customer support pipeline built on LangGraph StateGraph with SQLite checkpointing for persistent pause/resume across crashes and Human-in-the-Loop (HITL) approval gates.

Includes automated provider failover (Groq gpt-oss-120b → Google Gemma), runtime ChromaDB citation grounding filters (0.0 grounding violations), and an automated CI quality gate over 60 golden tickets (86.7% triage accuracy, 36 offline unit tests) blocking PRs on >2% regression.`,
        features: [
            'Durable LangGraph StateGraph with SQLite crash-recovery checkpointing',
            'Interactive Human-in-the-Loop (HITL) interrupt & resume approval gates',
            'Automated Groq → Google Gemma failover router & grounding filter',
            'LLM-as-a-judge CI gate over 60 golden cases (86.7% triage accuracy)',
            '0.0 grounding violations & 36 offline deterministic unit tests'
        ],
        tags: ['Python', 'LangGraph', 'SQLite', 'Streamlit', 'GitHub Actions'],
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop',
        github: 'https://github.com/Rythamo8055/aegis-support-copilot',
        color: '#7C3AED'
    },
    {
        id: 2,
        title: 'NEXARA AI (DOCUQA)',
        category: 'Hybrid RAG / Search',
        year: '2026',
        description: 'Hybrid semantic search & grounded RAG engine combining BM25 + MiniLM embeddings (RRF), cross-encoder reranking, and ~80–90% semantic cache cost reduction.',
        longDescription: `An end-to-end document Q&A and retrieval engine built with token-aware parent-child chunking (800/300 tokens, 15% overlap), ChromaDB, BM25 + vector Reciprocal Rank Fusion (RRF), and cross-encoder reranking (ms-marco-MiniLM-L6-v2).

Evaluated with Ragas-style lexical and LLM-judged harnesses achieving 0.982 context precision, 0.791 faithfulness, 100% grounded answers with extractive fallback, 0 stress-test errors, and an embedding-cosine SQLite semantic cache cutting repeat LLM API costs by ~80–90%.`,
        features: [
            'Hybrid BM25 + MiniLM-L6-v2 vector search via Reciprocal Rank Fusion',
            'Cross-encoder reranking achieving 0.982 context precision',
            'Embedding-cosine SQLite semantic cache (~80–90% LLM cost reduction)',
            '5-provider fallback router (Groq → Gemini → OpenAI → Anthropic → Ollama)',
            'Prompt-injection guardrails & deterministic extractive fallback'
        ],
        tags: ['Python', 'FastAPI', 'SQLite', 'Next.js', 'Streamlit'],
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2000&auto=format&fit=crop',
        github: 'https://github.com/Rythamo8055/docuqa-rag',
        live: 'https://nexaraium.streamlit.app',
        color: '#0EA5E9'
    },
    {
        id: 3,
        title: 'BREACHKIT REDTEAM LAB',
        category: 'AI Security / Benchmarks',
        year: '2026',
        description: 'Automated OWASP LLM Top 10 adversarial benchmark and guardrails suite with machine-readable JSON scorecards and CI regression gating (100% → 0% attack rate).',
        longDescription: `An end-to-end LLM security engineering lab that pairs a deliberately vulnerable RAG/tool-calling FastAPI banking target with a 14-probe behavioral attack suite covering 9 OWASP Top 10 LLM categories.

Every metric is generated automatically into machine-readable JSON scorecards with zero hand-written numbers, wired into GitHub Actions (evals/ci_gate.py) to block jailbreak regressions and cut attack success rate from 100% to 0%.`,
        features: [
            '14-probe automated attack suite across 9 OWASP LLM Top 10 categories',
            'Defense middleware layers dropping attack success rate 100% → 0%',
            'Machine-readable before/after JSON scorecards & automated report',
            'GitHub Actions adversarial regression CI gate (evals/ci_gate.py)',
            'Interactive sandbox UI with real-time defense ON/OFF toggles'
        ],
        tags: ['Python', 'FastAPI', 'Docker', 'Streamlit', 'GitHub Actions'],
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop',
        github: 'https://github.com/Rythamo8055/breachkit-redteam-lab',
        live: 'https://breachkit-redteam-lab-rcjbgidrmdqwanua4suyhr.streamlit.app/',
        color: '#EF4444'
    },
    {
        id: 4,
        title: 'ARTHIV VOICE AI',
        category: 'Voice AI / Hiring Agent',
        year: '2026',
        description: 'Real-time multimodal AI interview platform with full-duplex WebSocket voice streaming, sliding-window context compression, and PDF resume analysis.',
        longDescription: `Built with Python, Google ADK, Gemini 3 Flash Native Audio, FastAPI, and Next.js for real-time adaptive voice interviews.

Features bidirectional WebSocket audio streaming, proactive audio and affective dialog, sliding-window context window compression for long sessions, multimodal resume analysis, and SHA-256 device-fingerprint rate limiting deployed for GCP Cloud Run.`,
        features: [
            'Full-duplex bidirectional WebSocket real-time audio streaming',
            'Google ADK multi-agent resume analysis & interview planning',
            'Sliding-window context compression for long interview sessions',
            'SHA-256 device-fingerprint concurrency rate limiting',
            'Dockerized FastAPI backend + Next.js frontend on Cloud Run'
        ],
        tags: ['Python', 'FastAPI', 'Gemini', 'Next.js', 'Docker'],
        image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=2000&auto=format&fit=crop',
        github: 'https://github.com/Rythamo8055/GEMINI-3-HACKATHON',
        color: '#10B981'
    },
    {
        id: 5,
        title: 'NEEDLE 2 — EDGE LLM',
        category: 'Edge AI / Systems',
        year: '2026',
        description: 'Quantized 45M-parameter agentic LLM (14MB binary, 28MB RAM) embedded in Rust/Tauri executing 17 OS tools in 20ms completely offline.',
        longDescription: `On-device edge intelligence combining a 45M-parameter tool-calling model with a low-latency Rust/Tauri and Python command palette (needle-ry1).

Executes 17 native OS diagnostics and developer workflows completely offline in 28MB RAM at ~20ms reflex latency with 0.84–0.97 tool-calling confidence.`,
        features: [
            '14MB quantized 45M-parameter LLM running in 28MB RAM offline',
            '~20ms local reflex routing across 17 native OS & CLI tools',
            '0.84–0.97 tool-calling confidence with zero cloud API latency',
            'Cross-platform Tauri + Rust & Python desktop architecture'
        ],
        tags: ['Rust', 'Tauri', 'Python', 'TypeScript'],
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop',
        github: 'https://github.com/Rythamo8055/needle',
        color: '#F59E0B'
    },
    {
        id: 6,
        title: 'SHIPGRAPH',
        category: 'Delivery Graph / Infra',
        year: '2026',
        description: 'Engineering delivery graph explorer connecting 5,311 nodes and 16,957 relationships across incidents, releases, PRs, commits, and engineers.',
        longDescription: `Connects the dots across people, code, and production deploys—tracing incidents to affected services, releases, PRs, commits, and authoring engineers, plus blast-radius and contributor pathfinding.`,
        features: [
            '5,311 graph nodes and 16,957 engineering delivery relationships',
            'Incident-to-fixer lineage and release blast-radius analysis',
            'Multi-hop engineer connection pathfinder across shared repos'
        ],
        tags: ['TypeScript', 'Next.js', 'React', 'Tailwind'],
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
        github: 'https://github.com/Rythamo8055/shipgraph',
        live: 'https://shipgraph.rythamo.qzz.io',
        color: '#6366F1'
    },
    {
        id: 7,
        title: 'CARBON-AWARE SCHEDULING ZOO',
        category: 'ML Systems / Simulation',
        year: '2026',
        description: 'Simulation & energy benchmark comparing 7 scheduling algorithms across 1.2M HPC job traces, real UK/US grid traces, and Intel RAPL ML inference telemetry.',
        longDescription: `A complete research and simulation framework comparing 7 carbon-aware scheduling algorithms (including Adaptive FTL-style meta-selection) across Batch, Interactive, Streaming ML Inference, and DAG workflows.

Evaluated on 1.2M Frontier-2024 HPC traces and 5,762 real UK/US carbon-intensity intervals alongside Intel RAPL hardware energy telemetry (12.42 ± 0.69 mWh/inference), achieving up to 69.1% carbon reduction on DAG workloads and accompanied by an ACM-format research paper draft.`,
        features: [
            '7 scheduling algorithms incl. Adaptive FTL-style meta-selection',
            'Evaluated across 1.2M Frontier-2024 HPC traces & 5,762 UK/US intervals',
            'Up to 69.1% carbon reduction (DAG) and 37.4% (Batch)',
            'Real Intel RAPL energy profiling (12.42 ± 0.69 mWh/inference)',
            'Complete ACM-format LaTeX paper & reproducible JSON results'
        ],
        tags: ['Python', 'PyTorch', 'GitHub Actions'],
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop',
        github: 'https://github.com/Rythamo8055/Research',
        color: '#22C55E'
    }
];

interface ProjectsOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

const ProjectsOverlay = ({ isOpen, onClose }: ProjectsOverlayProps) => {
    const [mounted, setMounted] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

    // Refs
    const overlayRef = useRef<HTMLDivElement>(null);
    const contentWrapperRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const wavePathRefs = useRef<(SVGPathElement | null)[]>([]);
    const allPointsRef = useRef<number[][]>([]);
    const detailRef = useRef<HTMLDivElement>(null);
    const tagsContainerRef = useRef<HTMLDivElement>(null); // Ref for draggable boundary


    // Initialize on mount
    useEffect(() => {
        setMounted(true);
        allPointsRef.current = [];
        for (let i = 0; i < NUM_PATHS; i++) {
            const points: number[] = [];
            for (let j = 0; j < NUM_POINTS; j++) {
                points.push(100);
            }
            allPointsRef.current.push(points);
        }
    }, []);

    // Scramble Text Animation Effect (Existing)
    useEffect(() => {
        if (!isOpen || !showContent) return;

        const titles = document.querySelectorAll(`.${styles.projectTitle}`);
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';

        titles.forEach((title) => {
            const originalText = title.textContent || '';
            const maxFrames = 40;

            ScrollTrigger.create({
                trigger: title,
                start: "top 85%",
                onEnter: () => {
                    let frame = 0;
                    const loop = () => {
                        frame++;
                        const progress = frame / maxFrames;
                        const revealedCount = Math.floor(progress * originalText.length);

                        let displayText = '';
                        for (let i = 0; i < originalText.length; i++) {
                            if (i < revealedCount) {
                                displayText += originalText[i];
                            } else {
                                // Keep spaces as spaces, scramble others
                                if (originalText[i] === ' ') {
                                    displayText += ' ';
                                } else {
                                    displayText += chars[Math.floor(Math.random() * chars.length)];
                                }
                            }
                        }

                        title.textContent = displayText;

                        if (frame < maxFrames) {
                            requestAnimationFrame(loop);
                        } else {
                            title.textContent = originalText;
                        }
                    };
                    loop();
                },
                once: true // Only animate once
            });
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => {
                // Be careful not to kill global triggers, only ones related to this component if possible
                // Here we rely on React unmounting or next effect run to clean up naturally if needed, 
                // but explicit kill might be safer if we stored instances.
            });
        };
    }, [isOpen, showContent]);

    // Initialize Draggable for Detail View Logos
    useEffect(() => {
        let draggables: globalThis.Draggable[] = [];
        if (selectedProject && detailRef.current) {
            // Wait for render
            setTimeout(() => {
                draggables = Draggable.create(`.${styles.detailTag}`, {
                    type: "x,y",
                    edgeResistance: 0.65,
                    bounds: `.${styles.detailTags}`,
                    inertia: true
                });
            }, 500);
        }
        return () => {
            draggables.forEach(d => d.kill());
        };
    }, [selectedProject]);

    // Render wave paths
    const renderWaves = useCallback(() => {
        for (let i = 0; i < NUM_PATHS; i++) {
            const path = wavePathRefs.current[i];
            const points = allPointsRef.current[i];
            if (!path || !points) continue;

            let d = `M 0 ${points[0]} C`;
            for (let j = 0; j < NUM_POINTS - 1; j++) {
                const p = ((j + 1) / (NUM_POINTS - 1)) * 100;
                const cp = p - (1 / (NUM_POINTS - 1) * 100) / 2;
                d += ` ${cp} ${points[j]} ${cp} ${points[j + 1]} ${p} ${points[j + 1]}`;
            }
            d += ` V 100 H 0`;
            path.setAttribute('d', d);
        }
    }, []);

    // --- OPEN ANIMATION (Wave Transition) ---
    useEffect(() => {
        if (!isOpen || !mounted) return;

        // Reset points
        for (let i = 0; i < NUM_PATHS; i++) {
            if (allPointsRef.current[i]) {
                for (let j = 0; j < NUM_POINTS; j++) {
                    allPointsRef.current[i][j] = 100;
                }
            }
        }

        setIsAnimating(true);
        document.body.style.overflow = 'hidden';

        if (overlayRef.current) {
            gsap.set(overlayRef.current, { visibility: 'visible', opacity: 1 });
        }

        requestAnimationFrame(() => {
            const tl = gsap.timeline({
                onUpdate: renderWaves,
                onComplete: () => {
                    setShowContent(true);
                    setIsAnimating(false);
                },
            });

            for (let i = 0; i < NUM_PATHS; i++) {
                const points = allPointsRef.current[i];
                const pathDelay = DELAY_PER_PATH * i;

                for (let j = 0; j < NUM_POINTS; j++) {
                    const delay = STABLE_DELAYS[j];
                    tl.to(points, {
                        [j]: 0,
                        duration: 0.8,
                        ease: 'power3.inOut',
                    }, delay + pathDelay);
                }
            }
        });
    }, [isOpen, mounted, renderWaves]);

    // --- SVG STROKE ANIMATION (Draw on Scroll) ---
    useLayoutEffect(() => {
        if (!showContent || !pathRef.current || !contentWrapperRef.current || selectedProject) return;

        const path = pathRef.current;
        const wrapper = contentWrapperRef.current;

        // Calculate total path length
        const pathLength = path.getTotalLength();

        // CSS Prep: Set stroke-dasharray and stroke-dashoffset to hide path initially
        gsap.set(path, {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
        });

        // Entrance animation for content
        gsap.fromTo(wrapper,
            { opacity: 0 },
            { opacity: 1, duration: 0.5 }
        );

        // MorphSVG Animation - shapes morph into CRAFT letters
        // @ts-ignore - MorphSVGPlugin is loaded via CDN
        if (typeof window !== 'undefined' && window.MorphSVGPlugin) {
            // @ts-ignore
            gsap.registerPlugin(window.MorphSVGPlugin);

            // Convert shapes to paths for morphing
            // @ts-ignore
            window.MorphSVGPlugin.convertToPath("#shape-c, #shape-r, #shape-a, #shape-f, #shape-t");

            // Create the morphing timeline - shapes morph SIMULTANEOUSLY with longer intervals
            const morphTl = gsap.timeline({
                repeat: -1,
                repeatDelay: 3,  // 3 second pause before repeating
                delay: 1,
                yoyo: true,
                defaults: { duration: 1.5, ease: "power2.inOut" }
            });

            // Simultaneous morphing - all shapes start together
            morphTl
                .to("#shape-c", { morphSVG: "#letter-c" })
                .to("#shape-r", { morphSVG: "#letter-r" }, "<")
                .to("#shape-a", { morphSVG: "#letter-a" }, "<")
                .to("#shape-f", { morphSVG: "#letter-f" }, "<")
                .to("#shape-t", { morphSVG: "#letter-t" }, "<");
        }

        // Small delay to ensure DOM is ready
        const timer = setTimeout(() => {
            // The Animation: Animate stroke-dashoffset to 0 (draw the path)
            gsap.to(path, {
                strokeDashoffset: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: `.${styles.spotlightWrapper}`,
                    scroller: wrapper,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: true,
                    invalidateOnRefresh: true,
                }
            });

            // Project row animations
            const rows = gsap.utils.toArray(`.${styles.projectRow}`);
            rows.forEach((row: any) => {
                gsap.from(row, {
                    y: 80,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: row,
                        scroller: wrapper,
                        start: 'top 90%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });

            ScrollTrigger.refresh();
        }, 100);

        return () => {
            clearTimeout(timer);
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, [showContent, selectedProject]);

    // --- PROJECT DETAIL VIEW ---
    const openProjectDetail = (project: typeof PROJECTS[0]) => {
        setSelectedProject(project);

        // Animate in detail view
        requestAnimationFrame(() => {
            if (detailRef.current) {
                gsap.fromTo(detailRef.current,
                    { opacity: 0, y: 50 },
                    { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
                );
            }
        });
    };

    const closeProjectDetail = () => {
        if (detailRef.current) {
            gsap.to(detailRef.current, {
                opacity: 0,
                y: 50,
                duration: 0.3,
                ease: 'power3.in',
                onComplete: () => setSelectedProject(null)
            });
        }
    };

    // --- CLOSE ANIMATION (Wave Reverse) ---
    const handleClose = useCallback(() => {
        if (isAnimating) return;

        if (selectedProject) {
            closeProjectDetail();
            return;
        }

        setIsAnimating(true);
        setShowContent(false); // Hide content immediately so waves are visible

        const tl = gsap.timeline({
            onUpdate: renderWaves,
            onComplete: () => {
                setIsAnimating(false);
                document.body.style.overflow = '';

                if (overlayRef.current) {
                    gsap.set(overlayRef.current, { visibility: 'hidden', opacity: 0 });
                }

                onClose();
            },
        });

        for (let i = 0; i < NUM_PATHS; i++) {
            const points = allPointsRef.current[i];
            const pathDelay = DELAY_PER_PATH * (NUM_PATHS - i - 1);

            for (let j = 0; j < NUM_POINTS; j++) {
                const delay = STABLE_DELAYS[j];
                tl.to(points, {
                    [j]: 100,
                    duration: 0.8,
                    ease: 'power3.inOut',
                }, delay + pathDelay);
            }
        }
    }, [isAnimating, onClose, renderWaves, selectedProject]);

    // Escape key handler
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && !isAnimating && isOpen) {
                if (selectedProject) {
                    closeProjectDetail();
                } else {
                    handleClose();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, isAnimating, handleClose, selectedProject]);

    if (!isOpen && !isAnimating) return null;
    if (!mounted) return null;

    const stopPropagation = (e: any) => e.stopPropagation();

    return createPortal(
        <div ref={overlayRef} className={styles.overlay} onWheel={stopPropagation} onTouchMove={stopPropagation}>

            {/* WAVE SVG TRANSITION LAYERS (White & Black) */}
            <svg className={styles.waveSvg} viewBox="0 0 100 100" preserveAspectRatio="none">
                <path ref={(el) => { wavePathRefs.current[0] = el; }} fill="#ffffff" />
                <path ref={(el) => { wavePathRefs.current[1] = el; }} fill="#0e100f" />
            </svg>

            {showContent && !selectedProject && (
                <div ref={contentWrapperRef} className={styles.contentWrapper}>
                    {/* Close Button */}
                    <button className={styles.closeBtn} onClick={handleClose} aria-label="Close">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>

                    <div ref={containerRef} className={styles.container}>
                        {/* Animated Header with MorphSVG - Shapes morph into CRAFT letters */}
                        <header className={styles.header}>
                            <svg className={styles.morphSvg} viewBox="-80 0 800 180" preserveAspectRatio="xMidYMid meet">
                                <defs>
                                    {/* White/Cream Gradients for each shape */}
                                    <linearGradient id="grad-c" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#fffce1" />
                                        <stop offset="100%" stopColor="#e8e4cc" />
                                    </linearGradient>

                                    <linearGradient id="grad-r" x1="0%" y1="100%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#f0ede0" />
                                        <stop offset="100%" stopColor="#fffce1" />
                                    </linearGradient>

                                    <linearGradient id="grad-a" x1="50%" y1="0%" x2="50%" y2="100%">
                                        <stop offset="0%" stopColor="#fffce1" />
                                        <stop offset="100%" stopColor="#d9d6c5" />
                                    </linearGradient>

                                    <linearGradient id="grad-f" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#f5f2e5" />
                                        <stop offset="100%" stopColor="#fffce1" />
                                    </linearGradient>

                                    <linearGradient id="grad-t" x1="50%" y1="0%" x2="50%" y2="100%">
                                        <stop offset="0%" stopColor="#fffce1" />
                                        <stop offset="100%" stopColor="#e0ddd0" />
                                    </linearGradient>

                                    {/* Hidden letter paths for morphing targets - CRAFT */}
                                    <g id="letters" style={{ visibility: 'hidden' }}>
                                        {/* C - centered at x=80 */}
                                        <path id="letter-c" d="M30 90c0-40 18-60 55-60a68 68 0 0 1 22 3.5c6.7 2.3 10 4.6 10 7 0 1.6-.7 3.6-2.1 6.1s-2.7 3.7-3.7 3.7c-.3 0-1.4-.7-3.6-1.9a49 49 0 0 0-22.5-5.5c-13.7 0-23.8 3.8-30.3 11.4-6.4 7.6-9.7 19.7-9.7 36.1s3.3 28.5 9.6 36.1c6.4 7.7 16.3 11.5 29.7 11.5a55 55 0 0 0 25-6.4c1.7-1 3.3-1.5 4.2-2.1 1.1 0 2.3 1.3 3.8 3.7 1.4 2.5 2.2 4.3 2.2 5.4 0 2.7-3.5 5.3-10.6 8.1-7.2 2.8-15.3 4.2-24.5 4.2-18.7 0-32.5-4.9-41.4-14.7C38.9 128 30 114.8 30 90z" />
                                        {/* R - centered at x=200 */}
                                        <path id="letter-r" d="M150 145V30c0-3.4 1.7-5.2 5-5.2h42c12.8 0 22.5 3 29.2 8.8a29.6 29.6 0 0 1 10 23c0 11.2-4.2 19.8-12.6 25.8a43 43 0 0 1-24.8 9l41 52.5c.5.7.8 1.4.8 2.1 0 2-2.7 3-8 3h-2c-4.2 0-7-.7-8.3-2.2l-40.3-52h-17v49c0 3.4-1.7 5.2-5 5.2h-5c-3.3 0-5-1.8-5-5.2zm15-63h28c9.5 0 17-2.5 22.4-7.5 5.5-5 8.2-11.5 8.2-19.5 0-6.5-2.2-11.5-6.5-15-4.3-3.5-11.2-5.2-20.6-5.2H165v47.2z" />
                                        {/* A - centered at x=320 */}
                                        <path id="letter-a" d="M270 145c0-.6.2-1.3.5-2.3l40.3-111.5c.6-1.8 2.8-2.7 6.8-2.7h5c3.9 0 6.2.9 6.7 2.7l40.3 111.7c.4.8.6 1.5.6 2.2 0 1.9-2.5 2.9-7.3 2.9h-1.4c-3.9 0-6.2-.8-6.7-2.7l-10-27.8h-50l-9.7 27.8c-.6 1.8-2.8 2.7-6.8 2.7h-.8c-4.8 0-7.3-1-7.3-2.9zm29.4-40.6h42l-18-50-2.3-9.8-2.7 9.8-18 50z" />
                                        {/* F - centered at x=440 */}
                                        <path id="letter-f" d="M390 145V30c0-3.4 1.7-5.2 5-5.2h65c3 0 4.5 1.5 4.5 4.5v3c0 3-1.5 4.5-4.5 4.5h-55v42h48c3 0 4.5 1.5 4.5 4.5v3c0 3-1.5 4.5-4.5 4.5h-48v54c0 3.4-1.7 5.2-5 5.2h-5c-3.3 0-5-1.8-5-5.2z" />
                                        {/* T - centered at x=560 */}
                                        <path id="letter-t" d="M520 37h-35c-3 0-4.5-1.5-4.5-4.5v-3c0-3 1.5-4.5 4.5-4.5h85c3 0 4.5 1.5 4.5 4.5v3c0 3-1.5 4.5-4.5 4.5h-35v108c0 3.4-1.7 5.2-5 5.2h-5c-3.3 0-5-1.8-5-5.2V37z" />
                                    </g>
                                </defs>

                                {/* Visible animated shapes - 5 evenly spaced shapes for CRAFT */}
                                {/* Each shape centered at: 80, 200, 320, 440, 560 (120px apart) */}
                                <circle id="shape-c" fill="url(#grad-c)" cx="80" cy="90" r="45" className={styles.morphShape} />
                                <rect id="shape-r" fill="url(#grad-r)" x="155" y="45" width="90" height="90" rx="8" className={styles.morphShape} />
                                <polygon id="shape-a" fill="url(#grad-a)" points="275,135 320,45 365,135" className={styles.morphShape} />
                                <polygon id="shape-f" fill="url(#grad-f)" points="440,45 490,65 490,115 440,135 390,115 390,65" className={styles.morphShape} />
                                <polygon id="shape-t" fill="url(#grad-t)" points="560,45 605,90 560,135 515,90" className={styles.morphShape} />
                            </svg>
                            <p className={styles.subtitle}>More than Syllabus — A Collection of My Curiosity and Skills</p>
                        </header>

                        {/* Glitch Canvas Layer */}
                        <DigitalGlitchTail isActive={true} zIndex={999999} />

                        {/* Spotlight Section with SVG Curve */}
                        <div className={styles.spotlightWrapper}>
                            {/* THE SVG PATH - Orange S-Curve that draws on scroll */}
                            <svg className={styles.svgContainer} viewBox="0 0 1000 4000" preserveAspectRatio="none">
                                <path
                                    ref={pathRef}
                                    className={styles.linePath}
                                    d="M 500 0
                                       Q 950 400, 500 800
                                       Q 50 1200, 500 1600
                                       Q 950 2000, 500 2400
                                       Q 50 2800, 500 3200
                                       Q 950 3600, 500 4000"
                                />
                            </svg>

                            {/* Project Rows */}
                            {PROJECTS.map((project, i) => (
                                <div key={project.id} className={`${styles.projectRow} ${i % 2 !== 0 ? styles.reverse : ''}`}>
                                    <div className={styles.textCol}>
                                        <div className={styles.meta}>
                                            <span>{project.year}</span>
                                            <span>—</span>
                                            <span>{project.category}</span>
                                        </div>
                                        <h3 className={styles.projectTitle}>{project.title}</h3>
                                        <p className={styles.projectDesc}>{project.description}</p>
                                        <div className={styles.tags}>
                                            {project.tags.map(tag => (
                                                <div
                                                    key={tag}
                                                    className={styles.tag}
                                                    title={tag}
                                                    style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        padding: '0.5rem',
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '50%',
                                                        background: 'rgba(255, 255, 255, 0.1)',
                                                        borderColor: 'rgba(255, 255, 255, 0.2)',
                                                        borderWidth: '1px',
                                                        borderStyle: 'solid'
                                                    }}
                                                >
                                                    {TECH_LOGOS[tag] ? (
                                                        <img
                                                            src={TECH_LOGOS[tag]}
                                                            alt={tag}
                                                            style={{ width: '20px', height: '20px', objectFit: 'contain' }}
                                                        />
                                                    ) : (
                                                        <span style={{ fontSize: '0.7rem' }}>{tag}</span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={styles.imageCol}>
                                        <div
                                            className={styles.imageContainer}
                                            onClick={() => openProjectDetail(project)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <img src={project.image} alt={project.title} />
                                            <div className={styles.imageOverlay}>
                                                <span>View Details</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer */}
                        {/* Footer */}
                        <footer className={styles.footer}>
                            <h1 className={styles.connectTitle}>LET&apos;S CONNECT</h1>

                            <div className={styles.footerGrid}>
                                <div className={styles.footerCol}>
                                    <h3>Socials</h3>
                                    <div className={styles.linkGroup}>
                                        <a href="https://linkedin.com/in/vishnu-vardhan8055" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                            LinkedIn
                                        </a>
                                        <a href="https://github.com/Rythamo8055" target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                            GitHub
                                        </a>
                                    </div>
                                </div>
                                <div className={styles.footerCol}>
                                    <h3>Contact</h3>
                                    <div className={styles.linkGroup}>
                                        <a href="mailto:vishnuvardhanthe8055@gmail.com" className={styles.footerLink}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                            Email Me
                                        </a>
                                    </div>
                                </div>
                                <div className={styles.footerCol}>
                                    <h3>Action</h3>
                                    <div className={styles.linkGroup}>
                                        <button
                                            onClick={() => contentWrapperRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                                            className={styles.footerLink}
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="16 12 12 8 8 12"></polyline><line x1="12" y1="16" x2="12" y2="8"></line></svg>
                                            Back to Top
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </footer>
                    </div>
                </div>
            )}

            {/* PROJECT DETAIL VIEW */}
            {selectedProject && (
                <div ref={detailRef} className={styles.detailView}>
                    {/* Back Button */}
                    <button className={styles.backBtn} onClick={closeProjectDetail} aria-label="Back">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        <span>Back to Projects</span>
                    </button>

                    {/* Close Button */}
                    <button className={styles.closeBtn} onClick={handleClose} aria-label="Close">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>

                    <div className={styles.detailContent}>
                        {/* Hero Image */}
                        <div className={styles.detailHero}>
                            <img src={selectedProject.image} alt={selectedProject.title} />
                            <div className={styles.detailHeroOverlay} style={{
                                background: `linear-gradient(to bottom, rgba(14,16,15,0) 0%, rgba(14,16,15,0.8) 60%, ${selectedProject.color}44 100%)`
                            }} />
                        </div>

                        {/* Project Info */}
                        <div className={styles.detailInfo}>
                            <div className={styles.detailMeta}>
                                <span style={{ color: selectedProject.color }}>{selectedProject.year}</span>
                                <span>—</span>
                                <span>{selectedProject.category}</span>
                            </div>

                            <h1 className={styles.detailTitle}>{selectedProject.title}</h1>

                            <p className={styles.detailDescription}>{selectedProject.longDescription}</p>

                            {/* Features */}
                            <div className={styles.detailFeatures}>
                                <h3>Key Features</h3>
                                <ul>
                                    {selectedProject.features.map((feature, i) => (
                                        <li key={i}>
                                            <span className={styles.featureIcon} style={{ color: selectedProject.color }}>✦</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Tech Stack - Draggable Logos */}
                            <div className={styles.detailTags} ref={tagsContainerRef}>
                                {selectedProject.tags.map(tag => (
                                    <div
                                        key={tag}
                                        className={styles.detailTag}
                                        title={tag} // Tooltip for accessibility
                                        style={{
                                            borderColor: `${selectedProject.color}44`,
                                            background: `${selectedProject.color}11`,
                                            cursor: 'grab',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            padding: '1rem',
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%'
                                        }}
                                    >
                                        {/* Fallback to text if logo missing, else Image */}
                                        {TECH_LOGOS[tag] ? (
                                            <img
                                                src={TECH_LOGOS[tag]}
                                                alt={tag}
                                                style={{ width: '32px', height: '32px', objectFit: 'contain', pointerEvents: 'none' }}
                                            />
                                        ) : (
                                            <span style={{ fontSize: '0.8rem', color: '#fff' }}>{tag}</span>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className={styles.detailActions}>
                                <a
                                    href={selectedProject.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.githubBtn}
                                    style={{ background: selectedProject.color }}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                    View on GitHub
                                </a>
                                {selectedProject.live && (
                                    <a
                                        href={selectedProject.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.githubBtn}
                                        style={{ background: 'transparent', border: `1px solid ${selectedProject.color}` }}
                                    >
                                        Live Demo ↗
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>,
        document.body
    );
};

export default ProjectsOverlay;
