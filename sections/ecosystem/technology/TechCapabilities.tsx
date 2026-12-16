"use client";

import React, { useState, useEffect } from "react";
import { Reveal } from "@/components/ui/Reveal";
import {
  Brain,
  Cloud,
  Terminal,
  Database,
  Workflow,
  Shield,
  ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface CapabilityItem {
  name: string;
  slug: string;
  desc: string;
}

interface PillarDetails {
  id: string;
  name: string;
  subtitle: string;
  href: string;
  icon: React.ReactNode;
  capabilities: CapabilityItem[];
  toolsLabel: string;
  tools: string[];
}

const pillarBgImages: Record<string, string> = {
  ai: "/webp/assets/ecosystem/grid/technology-stack-page_categories-Grid/Generated-Design.webp",
  cloud: "/webp/assets/ecosystem/grid/technology-stack-page_categories-Grid/Generated-Design-1.webp",
  devops: "/webp/assets/ecosystem/grid/technology-stack-page_categories-Grid/Generated-Design-4.webp",
  data: "/webp/assets/ecosystem/grid/technology-stack-page_categories-Grid/Generated-Design-3.webp",
  security: "/webp/assets/ecosystem/grid/technology-stack-page_categories-Grid/Generated-Design-5.webp",
  software: "/webp/assets/ecosystem/grid/technology-stack-page_categories-Grid/Generated-Design-2.webp",
};

export function TechCapabilities() {
  const [activeTab, setActiveTab] = useState("ai");
  const [isHovered, setIsHovered] = useState(false);

  // Exactly the 6 requested tabs in requested order
  const pillars: PillarDetails[] = [
    {
      id: "ai",
      name: "Artificial Intelligence",
      subtitle: "Enterprise Generative AI & Autonomous Agent Fabric",
      href: "/ecosystem/technology-stack/artificial-intelligence",
      icon: <Brain size={16} />,
      capabilities: [
        { 
          name: "Generative AI Pipelines",

          slug: "generative-ai-pipelines",
          desc: "Deploy state-of-the-art LLMs, custom retrieval engines, and context cache systems."
        },
        { 
          name: "Stateful AI Agents",

          slug: "stateful-ai-agents",
          desc: "Configure multi-agent orchestrations executing multi-step business decisions."
        },
        { 
          name: "Deep Machine Learning",

          slug: "deep-machine-learning",
          desc: "Train neural networks, tune custom parameters, and manage inference loops."
        },
        { 
          name: "Natural Language Processing (NLP)",

          slug: "natural-language-processing",
          desc: "Build sentiment models, text processors, and real-time translation systems."
        },
        { 
          name: "Computer Vision Models",

          slug: "computer-vision-models",
          desc: "Deploy object detection, classification pipelines, and image processors."
        },
        { 
          name: "Predictive Analytics",

          slug: "predictive-analytics",
          desc: "Predict sales forecasts, identify churn signals, and model trends."
        },
        { 
          name: "MLOps Automation",

          slug: "mlops-automation",
          desc: "Enforce model registry, tracking, and continuous drift detection."
        }
      ],
      toolsLabel: "Technologies & Frameworks",
      tools: ["OpenAI", "Google Gemini", "Claude Anthropic", "Cohere", "LangChain", "LlamaIndex", "HuggingFace", "PyTorch", "TensorFlow"]
    },
    {
      id: "cloud",
      name: "Cloud Native",
      subtitle: "Resilient Multi-Cloud Kubernetes Platforms",
      href: "/ecosystem/technology-stack/cloud-native",
      icon: <Cloud size={16} />,
      capabilities: [
        { 
          name: "Cloud Migration Planning",

          slug: "cloud-migration-planning",
          desc: "Re-host, re-platform, and migrate workloads with zero downtime."
        },
        { 
          name: "Kubernetes Management",

          slug: "kubernetes-management",
          desc: "Orchestrate multi-tenant clusters with high availability and autoscaling."
        },
        { 
          name: "Container Orchestration",

          slug: "container-orchestration",
          desc: "Deploy Docker, Podman, and containerd microservices securely."
        },
        { 
          name: "Serverless GPU Scaling",

          slug: "serverless-gpu-scaling",
          desc: "Optimize dynamic GPU resources for intensive model inference tasks."
        },
        { 
          name: "Multi-Cloud Architectures",

          slug: "multi-cloud-architectures",
          desc: "Build resilient landing zones across AWS, Azure, GCP, and OCI."
        }
      ],
      toolsLabel: "Platforms & Systems",
      tools: ["Microsoft Azure", "Amazon Web Services (AWS)", "Google Cloud Platform (GCP)", "Oracle Cloud Infrastructure (OCI)"]
    },
    {
      id: "devops",
      name: "DevOps Toolchain",
      subtitle: "Automated Continuous Delivery & GitOps Workflows",
      href: "/ecosystem/technology-stack/devops-toolchain",
      icon: <Workflow size={16} />,
      capabilities: [
        { 
          name: "Continuous Delivery (CI/CD)",

          slug: "continuous-delivery-cicd",
          desc: "Automate Git-triggered build cycles and security scans."
        },
        { 
          name: "Declarative Infrastructure as Code (IaC)",

          slug: "declarative-infrastructure-as-code",
          desc: "Provision server environments with Terraform and Ansible."
        },
        { 
          name: "GitOps Deployments",

          slug: "gitops-deployments",
          desc: "Enforce declarative state synchronizations using ArgoCD loops."
        },
        { 
          name: "Release Automation",

          slug: "release-automation",
          desc: "Deploy canary releases, blue-green pools, and auto-rollbacks."
        },
        { 
          name: "Telemetry & Monitoring",

          slug: "telemetry-monitoring",
          desc: "Gather metrics, system health, and custom dashboard alerts."
        }
      ],
      toolsLabel: "Automation Tools",
      tools: ["GitHub Actions", "Azure DevOps Pipelines", "Jenkins server", "Terraform configurations", "Ansible playbooks", "ArgoCD loops", "Helm packages"]
    },
    {
      id: "data",
      name: "Data Engineering",
      subtitle: "Modern Lakehouse, Warehousing & Streaming Pipelines",
      href: "/ecosystem/technology-stack/data-engineering",
      icon: <Database size={16} />,
      capabilities: [
        { 
          name: "Data Lakes Storage",

          slug: "data-lakes-storage",
          desc: "Design optimized storage partitions, raw lakes, and clean deltas."
        },
        { 
          name: "Modern Warehousing Schemas",

          slug: "modern-warehousing-schemas",
          desc: "Model columnar indexes and warehouse tables for analytics."
        },
        { 
          name: "Real-Time Streaming Event Buses",

          slug: "real-time-streaming-event-buses",
          desc: "Ingest clickstreams and transactions using Kafka pipelines."
        },
        { 
          name: "Analytics Processing",

          slug: "analytics-processing",
          desc: "Compute telemetry metrics, aggregate databases, and build metrics layers."
        },
        { 
          name: "Data Compliance & Governance",

          slug: "data-compliance-governance",
          desc: "Configure catalogs, access controls, and track lineages."
        }
      ],
      toolsLabel: "Technologies & Toolkits",
      tools: ["Snowflake", "Databricks", "Apache Kafka", "Apache Spark", "Google BigQuery", "Apache Airflow", "dbt models"]
    },
    {
      id: "security",
      name: "Cybersecurity",
      subtitle: "Zero-Trust Perimeter & Continuous Cloud Defense",
      href: "/ecosystem/technology-stack/cybersecurity",
      icon: <Shield size={16} />,
      capabilities: [
        { 
          name: "Security Assessments",

          slug: "security-assessments",
          desc: "Audit threat perimeters, networks, and credential boundaries."
        },
        { 
          name: "DevSecOps Pipelines",

          slug: "devsecops-pipelines",
          desc: "Inject static scans, vulnerability checks, and container audits."
        },
        { 
          name: "Identity & Access Management (IAM)",

          slug: "identity-access-management",
          desc: "Configure single sign-on, privileges, and MFA policies."
        },
        { 
          name: "Compliance Audits",

          slug: "compliance-audits",
          desc: "Verify controls against SOC2, ISO 27001, HIPAA, and GDPR rules."
        },
        { 
          name: "Zero Trust Architectures",

          slug: "zero-trust-architectures",
          desc: "Enforce segmentations, endpoint checks, and least-privilege logins."
        }
      ],
      toolsLabel: "Security Systems",
      tools: ["Okta", "Keycloak", "Wiz scanning", "Prisma Cloud", "CrowdStrike", "Snyk", "SonarQube SAST"]
    },
    {
      id: "software",
      name: "Software Engineering",
      subtitle: "Mission-Critical Distributed Systems & Edge Apps",
      href: "/ecosystem/technology-stack/software-engineering",
      icon: <Terminal size={16} />,
      capabilities: [
        { 
          name: "High-Throughput Backends",

          slug: "high-throughput-backends",
          desc: "Design ultra-fast APIs, microservices, and database models."
        },
        { 
          name: "Responsive Edge Frontends",

          slug: "responsive-edge-frontends",
          desc: "Deploy interactive user interfaces using Next.js and Tailwind."
        },
        { 
          name: "Tamper-Proof Integrations",

          slug: "tamper-proof-integrations",
          desc: "Establish secure API connections and token-based authorizations."
        },
        { 
          name: "Cross-Platform Mobile Apps",

          slug: "cross-platform-mobile-apps",
          desc: "Build native mobile experiences using React Native and Flutter."
        }
      ],
      toolsLabel: "Frontend, Backend & Mobile",
      tools: ["React / Next.js", "Angular / Vue", "Python / FastAPI", "Node.js / Express", ".NET / Java Spring", "React Native / Flutter", "Swift / Kotlin"]
    }
  ];

  // Smooth scroll active tab pill into view in the horizontal container on user click
  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    const container = document.getElementById("tech-tab-pills-container");
    const activeEl = document.getElementById(`tech-tab-pill-${tabId}`);
    if (container && activeEl) {
      const containerRect = container.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      const relativeLeft = activeRect.left - containerRect.left + container.scrollLeft;
      const targetScrollLeft = relativeLeft - (containerRect.width / 2) + (activeRect.width / 2);

      container.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: "smooth"
      });
    }
  };

  const currentPillar = pillars.find((p) => p.id === activeTab) || pillars[0];

  return (
    <section
      id="capabilities"
      className="w-full py-24 bg-[#030303] text-white border-b border-zinc-900 relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header Section */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.25em] uppercase text-rose-500 mb-3.5 block">
              CAPABILITY DEEP-DIVE
            </span>
            <h2 className="text-[36px] leading-[44px] sm:text-[46px] sm:leading-[52px] lg:text-[52px] lg:leading-[58px] font-bold tracking-[-1.5px] text-white mb-5">
              Technology <span className="text-rose-500">Framework</span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg font-normal leading-relaxed">
              Explore specialized enterprise capability domains, production-tested architectures, and engineering toolchains.
            </p>
          </div>
        </Reveal>

        {/* Tab Pills Selector - Exactly 6 Categories */}
        <div className="w-full flex justify-center mb-12">
          <div
            id="tech-tab-pills-container"
            className="w-full max-w-full overflow-x-auto scrollbar-hide py-2 px-1"
          >
            <div className="flex items-center gap-1.5 sm:gap-2 mx-auto w-max bg-zinc-950/80 backdrop-blur-xl border border-white/10 p-1.5 sm:p-2 rounded-full shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
              {pillars.map((pillar) => (
                <button
                  key={pillar.id}
                  id={`tech-tab-pill-${pillar.id}`}
                  onClick={() => handleTabClick(pillar.id)}
                  className={`px-3.5 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-all duration-300 border flex items-center gap-2 ${
                    activeTab === pillar.id
                      ? "bg-rose-600 border-rose-600 text-white shadow-[0_4px_20px_rgba(225,29,72,0.4)]"
                      : "bg-transparent border-transparent text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {pillar.icon}
                  <span>{pillar.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Capabilities Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
          
          {/* Left Tall Big Card (Only card with link to dedicated solution page) */}
          <Reveal className="lg:col-span-1 h-full">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 hover:border-rose-500/40 p-8 flex flex-col justify-between h-full min-h-[460px] bg-gradient-to-br from-zinc-950/95 via-[#0a0506]/95 to-[#0f0709]/95 group/tall backdrop-blur-md transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
              {/* Internal decorative glowing meshes */}
              <div className="absolute -right-10 -top-10 w-48 h-48 bg-rose-600/10 rounded-full blur-3xl pointer-events-none transition-all duration-700 group-hover/tall:scale-110" />
              <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-orange-600/5 rounded-full blur-3xl pointer-events-none transition-all duration-700 group-hover/tall:scale-110" />

              {/* Dynamic Abstract Background Image for Left Card */}
              {pillars.map((p) => (
                <img
                  key={p.id}
                  src={pillarBgImages[p.id]}
                  alt=""
                  className={`absolute inset-0 w-full h-full object-cover mix-blend-screen pointer-events-none transition-opacity duration-700 ease-in-out ${
                    activeTab === p.id ? "opacity-35" : "opacity-0"
                  }`}
                  loading="lazy"
                />
              ))}

              {/* Card top details */}
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center mb-6 text-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.2)]">
                  {currentPillar.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight mb-3 group-hover/tall:text-rose-400 transition-colors">
                  {currentPillar.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed mt-2">
                  {currentPillar.subtitle}
                </p>
              </div>

              {/* Big Card Link Button: Explore solution -> Dedicated Page */}
              <div className="relative z-10 mt-8">
                <Link
                  href={currentPillar.href}
                  className="gap-2.5 w-full inline-flex items-center justify-center px-6 py-4 rounded-full text-sm font-semibold tracking-wide bg-gradient-to-r from-red-600 to-rose-500 hover:from-red-500 hover:to-rose-400 text-white transition-all duration-300 shadow-[0_4px_24px_rgba(225,29,72,0.4)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  Explore solution
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Capabilities Grid (Small cards link to their dedicated capability page, 2-line description on hover) */}
          <div className="lg:col-span-3 min-h-[460px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 h-full"
              >
                {currentPillar.capabilities.map((item) => (
                  <Link
                    key={item.name}
                    href={`${currentPillar.href}/${item.slug}`}
                    className="group/card flex flex-col justify-between bg-zinc-950/40 border border-white/5 hover:border-rose-500/30 hover:bg-zinc-950/80 rounded-2xl p-6 sm:p-7 transition-all duration-300 min-h-[190px] md:min-h-[200px] h-full relative overflow-hidden backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] cursor-pointer select-none hover:-translate-y-1"
                  >
                    {/* Blurred background artwork image */}
                    <img
                      src={pillarBgImages[activeTab]}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-15 blur-md pointer-events-none mix-blend-screen scale-110 group-hover/card:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />

                    {/* Subtle color highlight glow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-600/0 via-rose-600/0 to-rose-600/15 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    {/* Top Capability Title */}
                    <div className="relative z-10 transition-transform duration-300 group-hover/card:-translate-y-0.5">
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500/80 shadow-[0_0_8px_rgba(244,63,94,0.6)] group-hover/card:scale-125 transition-transform" />
                        <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 group-hover/card:text-rose-400 transition-colors">
                          Capability
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug group-hover/card:text-rose-300 transition-colors">
                        {item.name}
                      </h4>
                    </div>

                    {/* Short 2-line description visible smoothly on hover */}
                    <div className="relative z-10 mt-auto pt-3">
                      <p className="text-xs sm:text-[13px] text-zinc-400 font-normal leading-relaxed line-clamp-2 transition-all duration-300 opacity-90 sm:opacity-0 sm:group-hover/card:opacity-100 sm:translate-y-1 sm:group-hover/card:translate-y-0 group-hover/card:text-zinc-200">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
