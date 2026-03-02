export interface SkillGroup {
    category: string;
    skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
    {
        category: "AI, ML & Accelerated Compute",
        // Ordered: Hardware/Low-level -> Frameworks -> Models -> APIs
        skills: [
            "CUDA",                     // The "Greatest" - shows you understand the metal
            "JAX / Flax",               // Niche, high-performance research stack
            "Reinforcement Learning",   // Complex math/logic (your 2048 project)
            "Agentic LLM Integration", // Showing breadth of model usage
            "Tensor Operations",        // Low-level math
            "Scikit-learn",             // Standard ML
            "ElevenLabs API",           // Voice AI
            "Computer Vision"           // From your Project Sentinel
        ]
    },
    {
        category: "Data Engineering & Cloud Infrastructure",
        // Ordered: High-scale data pipes -> Enterprise Data -> Cloud Providers -> DBs
        skills: [
            "Apache Kafka",             // Enterprise scale data streaming
            "Spring Boot",              // Enterprise scale data streaming
            "Redis",                    // High-speed caching
            "Databricks",               // Enterprise data platform
            "Actian Vector",            // Specialized analytics DB
            "AWS / GCP",                // The big clouds
            "Vultr",                    // Alternative cloud (shows versatility)
            "Docker",                   // Containerization
            "SQL / PostgreSQL"          // Foundation
        ]
    },
    {
        category: "Real-Time Web & Application Development",
        // Ordered: Real-time comms -> Frameworks -> BaaS -> Scripting
        skills: [
            "WebRTC",                   // Complex peer-to-peer (uKnight differentiator)
            "WebSockets",               // Real-time server comms
            "Next.js / React",          // Industry standard frontend
            "TypeScript",               // Essential for scale
            "Supabase / Firebase",      // Backend-as-a-Service
            "Flask / FastAPI",          // Python backends
            "Selenium / Beautiful Soup" // Automation & Scraping tools
        ]
    }
];
