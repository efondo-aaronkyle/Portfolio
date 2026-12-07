"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import { getTechIcon } from "@/components/sections/projects";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface Connection {
  toolId: string;
  projectId: string;
  side: "left" | "right";
}

interface ToolItem {
  id: string;
  name: string;
  category: "interface" | "backend";
  projectIds: string[];
}

const INTERFACE_TOOLS: ToolItem[] = [
  { id: "react", name: "React", category: "interface", projectIds: ["project-1", "project-2", "project-3"] },
  { id: "tailwind", name: "Tailwind CSS", category: "interface", projectIds: ["project-1", "project-2", "project-3", "project-5"] },
  { id: "shadcn", name: "Shadcn UI", category: "interface", projectIds: ["project-1", "project-2", "project-3"] },
  { id: "javascript", name: "JavaScript", category: "interface", projectIds: ["project-1", "project-2", "project-5"] },
  { id: "threejs", name: "Three.js", category: "interface", projectIds: ["project-2"] },
  { id: "bootstrap", name: "Bootstrap", category: "interface", projectIds: ["project-5"] },
];

const BACKEND_TOOLS: ToolItem[] = [
  { id: "go", name: "Go (Golang)", category: "backend", projectIds: ["project-1", "project-2"] },
  { id: "express", name: "Express.js", category: "backend", projectIds: ["project-3"] },
  { id: "python", name: "Python", category: "backend", projectIds: ["project-4", "project-5"] },
  { id: "java", name: "Java", category: "backend", projectIds: ["project-6"] },
  { id: "mysql", name: "MySQL", category: "backend", projectIds: ["project-1", "project-2", "project-3", "project-6"] },
  { id: "docker", name: "Docker", category: "backend", projectIds: ["project-1", "project-2", "project-3"] },
  { id: "aws", name: "AWS", category: "backend", projectIds: ["project-1", "project-2"] },
  { id: "sqlite", name: "SQLite", category: "backend", projectIds: ["project-5"] },
];

export function WiredStackNetwork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const toolRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const projectRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted ? resolvedTheme !== "light" : true;

  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [paths, setPaths] = useState<
    {
      id: string;
      d: string;
      toolId: string;
      projectId: string;
      side: "left" | "right";
    }[]
  >([]);

  const { projects } = portfolioData;

  // Hover takes precedence on desktop; tap selection powers phones & touch tablets
  const activeTool = hoveredTool ?? selectedTool;
  const activeProject = hoveredProject ?? selectedProject;

  const handleToggleTool = (toolId: string) => {
    setSelectedProject(null);
    setSelectedTool((prev) => (prev === toolId ? null : toolId));
  };

  const handleToggleProject = (projectId: string) => {
    setSelectedTool(null);
    setSelectedProject((prev) => (prev === projectId ? null : projectId));
  };

  const clearSelection = () => {
    setSelectedTool(null);
    setSelectedProject(null);
    setHoveredTool(null);
    setHoveredProject(null);
  };

  // Build all connections
  const connections: Connection[] = React.useMemo(() => {
    const list: Connection[] = [];
    INTERFACE_TOOLS.forEach((tool) => {
      tool.projectIds.forEach((pId) => {
        list.push({ toolId: tool.id, projectId: pId, side: "left" });
      });
    });
    BACKEND_TOOLS.forEach((tool) => {
      tool.projectIds.forEach((pId) => {
        list.push({ toolId: tool.id, projectId: pId, side: "right" });
      });
    });
    return list;
  }, []);

  // Compute SVG S-curves between nodes
  const calculatePaths = useCallback(() => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    if (containerRect.width === 0 || containerRect.height === 0) return;

    const newPaths: {
      id: string;
      d: string;
      toolId: string;
      projectId: string;
      side: "left" | "right";
    }[] = [];

    connections.forEach((conn) => {
      const toolEl = toolRefs.current[conn.toolId];
      const projectEl = projectRefs.current[conn.projectId];

      if (!toolEl || !projectEl) return;

      const toolRect = toolEl.getBoundingClientRect();
      const projectRect = projectEl.getBoundingClientRect();

      let x1 = 0;
      let y1 = 0;
      let x2 = 0;
      let y2 = 0;

      if (conn.side === "left") {
        // From UI tool right edge to Project left edge
        x1 = toolRect.right - containerRect.left;
        y1 = toolRect.top + toolRect.height / 2 - containerRect.top;
        x2 = projectRect.left - containerRect.left;
        y2 = projectRect.top + projectRect.height / 2 - containerRect.top;
      } else {
        // From Project right edge to Backend tool left edge
        x1 = projectRect.right - containerRect.left;
        y1 = projectRect.top + projectRect.height / 2 - containerRect.top;
        x2 = toolRect.left - containerRect.left;
        y2 = toolRect.top + toolRect.height / 2 - containerRect.top;
      }

      // Smooth horizontal cubic bezier curve
      const dx = Math.abs(x2 - x1);
      const curvature = Math.max(dx * 0.5, 40);
      const cp1x = conn.side === "left" ? x1 + curvature : x1 + curvature;
      const cp1y = y1;
      const cp2x = conn.side === "left" ? x2 - curvature : x2 - curvature;
      const cp2y = y2;

      const d = `M ${x1} ${y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`;

      newPaths.push({
        id: `${conn.toolId}-${conn.projectId}-${conn.side}`,
        d,
        toolId: conn.toolId,
        projectId: conn.projectId,
        side: conn.side,
      });
    });

    setPaths(newPaths);
  }, [connections]);

  // Recalculate on mount, resize, and scroll
  useEffect(() => {
    calculatePaths();

    const handleResize = () => {
      calculatePaths();
    };

    window.addEventListener("resize", handleResize);

    const timer = setTimeout(() => {
      calculatePaths();
    }, 150);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [calculatePaths]);

  // Determine if a connection wire is active
  const isConnectionActive = (conn: {
    toolId: string;
    projectId: string;
  }) => {
    if (activeTool && conn.toolId === activeTool) return true;
    if (activeProject && conn.projectId === activeProject) return true;
    return false;
  };

  // Determine if a project is connected to current hover
  const isProjectHighlighted = (pId: string) => {
    if (activeProject === pId) return true;
    if (activeTool) {
      const tool = [...INTERFACE_TOOLS, ...BACKEND_TOOLS].find(
        (t) => t.id === activeTool
      );
      return tool?.projectIds.includes(pId) ?? false;
    }
    return false;
  };

  // Determine if a tool is connected to current hover
  const isToolHighlighted = (toolId: string) => {
    if (activeTool === toolId) return true;
    if (activeProject) {
      const tool = [...INTERFACE_TOOLS, ...BACKEND_TOOLS].find(
        (t) => t.id === toolId
      );
      return tool?.projectIds.includes(activeProject) ?? false;
    }
    return false;
  };

  const hasAnyHover = Boolean(activeTool || activeProject);

  const activeToolMeta = activeTool
    ? [...INTERFACE_TOOLS, ...BACKEND_TOOLS].find((t) => t.id === activeTool)
    : null;
  const activeProjectMeta = activeProject
    ? projects.find((p) => p.id === activeProject)
    : null;

  return (
    <div className="relative w-full select-none">
      {/* Compact Tap-Interactive Explorer for Mobile & Tablet (< lg) */}
      <div className="lg:hidden flex flex-col gap-5">
        {/* Top Interactive Hint / Active Selection Status (directly below the 3 tabs) */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono text-muted-foreground truncate">
            {activeToolMeta
              ? `Connected to ${activeToolMeta.name} (${activeToolMeta.projectIds.length} ${activeToolMeta.projectIds.length === 1 ? "project" : "projects"})`
              : activeProjectMeta
              ? `Stack used in ${activeProjectMeta.title}`
              : "Tap any skill or project to trace connections."}
          </span>
          {hasAnyHover && (
            <button
              type="button"
              onClick={clearSelection}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-primary hover:underline cursor-pointer shrink-0"
            >
              <span>Clear</span>
              <X className="size-3" />
            </button>
          )}
        </div>

        {/* Open Skill Chip Groups (no outer card container) */}
        <div className="flex flex-col gap-4">
          {/* Frontend & UI Chips */}
          <div className="flex flex-col gap-2">
            <span className="text-[10.5px] font-mono uppercase tracking-widest text-muted-foreground font-semibold">
              Frontend & UI
            </span>
            <div className="flex flex-wrap gap-1.5">
              {INTERFACE_TOOLS.map((tool) => {
                const isHighlighted = isToolHighlighted(tool.id);
                const isDimmed = hasAnyHover && !isHighlighted;
                const isSelected = activeTool === tool.id;

                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleToggleTool(tool.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer",
                      isSelected
                        ? "border-primary bg-primary/15 text-foreground shadow-xs ring-1 ring-primary/30 font-semibold"
                        : isHighlighted
                        ? "border-primary/70 bg-card text-foreground shadow-2xs"
                        : isDimmed
                        ? "border-border/40 bg-card/30 text-muted-foreground opacity-45"
                        : "border-border/70 bg-card/80 text-foreground/90 hover:border-border"
                    )}
                  >
                    <span className="size-4 flex items-center justify-center shrink-0 [&_svg]:size-3.5">
                      {getTechIcon(tool.name)}
                    </span>
                    <span>{tool.name}</span>
                    <span
                      className={cn(
                        "inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full text-[10px] font-mono font-bold",
                        isHighlighted
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {tool.projectIds.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Backend & Data Chips */}
          <div className="flex flex-col gap-2">
            <span className="text-[10.5px] font-mono uppercase tracking-widest text-muted-foreground font-semibold">
              Backend & Data
            </span>
            <div className="flex flex-wrap gap-1.5">
              {BACKEND_TOOLS.map((tool) => {
                const isHighlighted = isToolHighlighted(tool.id);
                const isDimmed = hasAnyHover && !isHighlighted;
                const isSelected = activeTool === tool.id;

                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleToggleTool(tool.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer",
                      isSelected
                        ? "border-primary bg-primary/15 text-foreground shadow-xs ring-1 ring-primary/30 font-semibold"
                        : isHighlighted
                        ? "border-primary/70 bg-card text-foreground shadow-2xs"
                        : isDimmed
                        ? "border-border/40 bg-card/30 text-muted-foreground opacity-45"
                        : "border-border/70 bg-card/80 text-foreground/90 hover:border-border"
                    )}
                  >
                    <span className="size-4 flex items-center justify-center shrink-0 [&_svg]:size-3.5">
                      {getTechIcon(tool.name)}
                    </span>
                    <span>{tool.name}</span>
                    <span
                      className={cn(
                        "inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full text-[10px] font-mono font-bold",
                        isHighlighted
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {tool.projectIds.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Connected Projects List */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[10.5px] font-mono uppercase tracking-widest text-muted-foreground font-semibold">
            Projects
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {projects.map((proj) => {
              const isHighlighted = isProjectHighlighted(proj.id);
              const isDimmed = hasAnyHover && !isHighlighted;
              const isSelected = activeProject === proj.id;

              return (
                <div
                  key={proj.id}
                  onClick={() => handleToggleProject(proj.id)}
                  className={cn(
                    "group relative w-full p-2.5 rounded-xl border transition-all duration-200 bg-card/85 shadow-2xs cursor-pointer",
                    isSelected
                      ? "border-primary bg-card shadow-md ring-1 ring-primary/40"
                      : isHighlighted
                      ? "border-primary/80 bg-card shadow-sm ring-1 ring-primary/20"
                      : isDimmed
                      ? "border-border/40 bg-card/35 opacity-45"
                      : "border-border/70 hover:border-border"
                  )}
                >
                  <div className="flex items-center justify-between gap-2.5 min-w-0">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <div className="relative w-14 h-8 rounded-md overflow-hidden border border-border/70 bg-muted shrink-0 shadow-2xs">
                        {proj.image ? (
                          <Image
                            src={proj.image}
                            alt={proj.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="size-full flex items-center justify-center text-[10px] font-mono text-muted-foreground">
                            UI
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-foreground tracking-tight truncate">
                          {proj.title}
                        </h4>
                        <p className="text-[10px] font-mono text-muted-foreground truncate">
                          {proj.focus || "Web Application"}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/projects?id=${proj.id}#${proj.id}`}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`View ${proj.title} case study`}
                      className="text-muted-foreground hover:text-primary transition-colors shrink-0 p-1"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3-Column Interactive Wired Canvas (Desktop >= lg) */}
      <div
        ref={containerRef}
        className="relative w-full px-1 sm:px-4 hidden lg:flex flex-row items-start justify-between gap-10 lg:gap-16 xl:gap-20"
      >
        {/* SVG Bezier Animated Beams Overlay (Desktop >= lg) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full z-10 hidden lg:block"
        >
          {/* Render All Connection Curves */}
          {paths.map((p, idx) => {
            const active = isConnectionActive(p);
            const dimmed = hasAnyHover && !active;

            return (
              <g key={p.id}>
                {/* Base connection wire */}
                <path
                  d={p.d}
                  fill="none"
                  stroke={isDark ? "#F4F4F5" : "#0A0A0A"}
                  strokeWidth={active ? 2.5 : 1}
                  strokeOpacity={active ? 1 : dimmed ? (isDark ? 0.04 : 0.07) : (isDark ? 0.15 : 0.16)}
                  className="transition-all duration-300"
                  strokeLinecap="round"
                />

                {/* Glowing stroke underlay when active */}
                {active && (
                  <path
                    d={p.d}
                    fill="none"
                    stroke={isDark ? "#F0F0F3" : "#171717"}
                    strokeWidth={5}
                    strokeOpacity={isDark ? 0.35 : 0.3}
                    strokeLinecap="round"
                    className="blur-[2px] transition-all duration-300"
                  />
                )}

                {/* Animated beam pulse along active wire */}
                {active && (
                  <motion.path
                    d={p.d}
                    fill="none"
                    stroke={isDark ? "#FAFAFA" : "#0A0A0A"}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeDasharray="40 160"
                    animate={{
                      strokeDashoffset: p.side === "left" ? [200, 0] : [0, 200],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                )}

                {/* Idle ambient pulse for visual richness (every 3rd wire) */}
                {!hasAnyHover && idx % 3 === 0 && (
                  <motion.path
                    d={p.d}
                    fill="none"
                    stroke={isDark ? "#F4F4F5" : "#0A0A0A"}
                    strokeWidth={1.5}
                    strokeOpacity={isDark ? 0.35 : 0.22}
                    strokeLinecap="round"
                    strokeDasharray="25 175"
                    animate={{
                      strokeDashoffset: p.side === "left" ? [200, 0] : [0, 200],
                    }}
                    transition={{
                      duration: 4.5,
                      delay: (idx % 6) * 0.6,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* COLUMN 1 (Left): Frontend / UI Tools */}
        <div className="w-full md:w-56 lg:w-60 shrink-0 flex flex-col gap-2 z-20">
          <div className="mb-2 px-2 flex items-center justify-center text-xs font-mono text-muted-foreground uppercase tracking-widest">
            <span className="font-semibold text-foreground/80">Frontend & UI</span>
          </div>

          {INTERFACE_TOOLS.map((tool) => {
            const isHighlighted = isToolHighlighted(tool.id);
            const isDimmed = hasAnyHover && !isHighlighted;
            const isSelected = activeTool === tool.id;

            return (
              <button
                key={tool.id}
                ref={(el) => {
                  toolRefs.current[tool.id] = el;
                }}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                onClick={() => handleToggleTool(tool.id)}
                type="button"
                className={cn(
                  "group relative w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary",
                  isSelected
                    ? "border-primary bg-card text-foreground shadow-lg ring-1 ring-primary/40 -translate-x-0.5"
                    : isHighlighted
                    ? "border-primary/80 bg-card text-foreground shadow-md ring-1 ring-primary/20"
                    : isDimmed
                    ? "border-border/40 bg-card/40 text-muted-foreground opacity-55 dark:opacity-35"
                    : "border-border/70 bg-card/85 text-foreground/90 shadow-2xs hover:border-border hover:bg-card hover:text-foreground hover:shadow-xs"
                )}
              >
                {/* Count badge */}
                <span
                  className={cn(
                    "size-5 rounded-full text-[10px] font-mono font-bold flex items-center justify-center shrink-0 transition-colors",
                    isHighlighted
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:text-foreground group-hover:bg-muted/90"
                  )}
                >
                  {tool.projectIds.length}
                </span>

                {/* Tool Name */}
                <span className="text-xs font-semibold truncate flex-1">
                  {tool.name}
                </span>

                {/* Tech Icon */}
                <div className="size-6 flex items-center justify-center shrink-0 text-foreground/85 group-hover:text-primary transition-all [&_svg]:size-[19px] [&_svg]:transition-transform group-hover:[&_svg]:scale-110">
                  {getTechIcon(tool.name)}
                </div>

                {/* Connection Port Dot (Right Edge) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 size-2 rounded-full border border-background transition-all duration-300",
                    isHighlighted
                      ? "bg-primary shadow-[0_0_8px_var(--primary)] scale-110"
                      : "bg-muted-foreground/40"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* COLUMN 2 (Center): Featured Projects - lessened width for wider distance */}
        <div className="w-full md:w-72 lg:w-80 max-w-xs sm:max-w-sm shrink-0 flex flex-col gap-2.5 z-20 mx-auto">
          <div className="mb-2 px-2 flex items-center justify-center text-xs font-mono text-muted-foreground uppercase tracking-widest">
            <span className="font-semibold text-foreground/80">Projects</span>
          </div>

          {projects.map((proj) => {
            const isHighlighted = isProjectHighlighted(proj.id);
            const isDimmed = hasAnyHover && !isHighlighted;
            const isSelected = activeProject === proj.id;

            return (
              <div
                key={proj.id}
                ref={(el) => {
                  projectRefs.current[proj.id] = el;
                }}
                onMouseEnter={() => setHoveredProject(proj.id)}
                onMouseLeave={() => setHoveredProject(null)}
                onClick={() => handleToggleProject(proj.id)}
                className={cn(
                  "group relative w-full p-2 sm:p-2.5 rounded-xl border transition-all duration-200 bg-card/85 hover:bg-card shadow-2xs cursor-pointer",
                  isSelected
                    ? "border-primary bg-card shadow-lg ring-1 ring-primary/40 scale-[1.01]"
                    : isHighlighted
                    ? "border-primary/80 bg-card shadow-md ring-1 ring-primary/20 scale-[1.005]"
                    : isDimmed
                    ? "border-border/40 bg-card/40 opacity-55 dark:opacity-35"
                    : "border-border/70 hover:border-border hover:shadow-xs"
                )}
              >
                {/* Connection Port Dot (Left Edge) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 size-2 rounded-full border border-background transition-all duration-300",
                    isHighlighted
                      ? "bg-primary shadow-[0_0_8px_var(--primary)] scale-110"
                      : "bg-muted-foreground/40"
                  )}
                />

                <div className="flex items-center justify-between gap-3 min-w-0">
                  {/* Left: Rectangular Thumbnail & Titles */}
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    {/* Rectangular Screenshot Thumbnail */}
                    <div className="relative w-14 sm:w-16 h-8 sm:h-9 rounded-md overflow-hidden border border-border/70 bg-muted shrink-0 shadow-2xs">
                      {proj.image ? (
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="size-full flex items-center justify-center text-[10px] font-mono text-muted-foreground">
                          UI
                        </div>
                      )}
                    </div>

                    {/* Titles */}
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs sm:text-sm font-bold text-foreground tracking-tight truncate group-hover:text-primary transition-colors">
                        {proj.title}
                      </h4>
                      <p className="text-[10px] font-mono text-muted-foreground truncate">
                        {proj.focus || "Web Application"}
                      </p>
                    </div>
                  </div>

                  {/* Right: Direct Project Link */}
                  <Link
                    href={`/projects?id=${proj.id}#${proj.id}`}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`View ${proj.title} case study`}
                    className="text-muted-foreground hover:text-primary transition-colors shrink-0 group-hover:text-primary p-0.5"
                  >
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>

                {/* Connection Port Dot (Right Edge) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 size-2 rounded-full border border-background transition-all duration-300",
                    isHighlighted
                      ? "bg-primary shadow-[0_0_8px_var(--primary)] scale-110"
                      : "bg-muted-foreground/40"
                  )}
                />
              </div>
            );
          })}
        </div>

        {/* COLUMN 3 (Right): Backend, Data & Cloud Tools */}
        <div className="w-full md:w-56 lg:w-60 shrink-0 flex flex-col gap-2 z-20">
          <div className="mb-2 px-2 flex items-center justify-center text-xs font-mono text-muted-foreground uppercase tracking-widest">
            <span className="font-semibold text-foreground/80">Backend & Data</span>
          </div>

          {BACKEND_TOOLS.map((tool) => {
            const isHighlighted = isToolHighlighted(tool.id);
            const isDimmed = hasAnyHover && !isHighlighted;
            const isSelected = activeTool === tool.id;

            return (
              <button
                key={tool.id}
                ref={(el) => {
                  toolRefs.current[tool.id] = el;
                }}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                onClick={() => handleToggleTool(tool.id)}
                type="button"
                className={cn(
                  "group relative w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary",
                  isSelected
                    ? "border-primary bg-card text-foreground shadow-lg ring-1 ring-primary/40 translate-x-0.5"
                    : isHighlighted
                    ? "border-primary/80 bg-card text-foreground shadow-md ring-1 ring-primary/20"
                    : isDimmed
                    ? "border-border/40 bg-card/40 text-muted-foreground opacity-55 dark:opacity-35"
                    : "border-border/70 bg-card/85 text-foreground/90 shadow-2xs hover:border-border hover:bg-card hover:text-foreground hover:shadow-xs"
                )}
              >
                {/* Connection Port Dot (Left Edge) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 size-2 rounded-full border border-background transition-all duration-300",
                    isHighlighted
                      ? "bg-primary shadow-[0_0_8px_var(--primary)] scale-110"
                      : "bg-muted-foreground/40"
                  )}
                />

                {/* Tech Icon on left */}
                <div className="size-6 flex items-center justify-center shrink-0 text-foreground/85 group-hover:text-primary transition-all [&_svg]:size-[19px] [&_svg]:transition-transform group-hover:[&_svg]:scale-110">
                  {getTechIcon(tool.name)}
                </div>

                {/* Tool Name */}
                <span className="text-xs font-semibold truncate flex-1">
                  {tool.name}
                </span>

                {/* Count badge on right */}
                <span
                  className={cn(
                    "size-5 rounded-full text-[10px] font-mono font-bold flex items-center justify-center shrink-0 transition-colors",
                    isHighlighted
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:text-foreground group-hover:bg-muted/90"
                  )}
                >
                  {tool.projectIds.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default WiredStackNetwork;
