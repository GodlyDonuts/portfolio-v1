export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    tags?: string[];
    metrics?: { label: string; value: string; }[];
    link: string;
    linkType: "GitHub" | "Devpost" | "App Store" | "Invite" | "Source Code";
    span?: "normal" | "large" | "tall";
}

export const PROJECTS: Project[] = [
    {
        "id": "crisis-averted",
        "title": "Crisis Averted",
        "description": "A 3D geospatial intelligence platform that maps humanitarian funding mismatches in real time. Features Pablo, a sovereign AI voice orchestrator that allows users to navigate a 3D globe and analyze data using natural language.",
        "image": "/projects/crisis-averted.webp",
        "tags": [
            "Vultr Cloud",
            "Databricks",
            "Actian Vector DB",
            "Kafka",
            "WebRTC"
        ],
        "metrics": [
            { "label": "AWARD", "value": "3rd Overall Hack @ Hacklytics 2026" },
            { "label": "PERFORMANCE", "value": "Sub-100ms Vector Searches" },
            { "label": "METRIC", "value": "18,000+ Projects Embedded" }
        ],
        "link": "https://devpost.com/software/crisis-averted",
        "linkType": "Devpost",
        "span": "large"
    },
    {
        "id": "vectorized-2048",
        "title": "Vectorized 2048",
        "description": "Massively parallel Deep Reinforcement Learning environment built entirely in JAX. Engineered a custom Dueling Double DQN and a branchless, differentiable physics engine to simulate 4,096 simultaneous games natively on GPU/TPU hardware.",
        "image": "/projects/2048vectorized.jpg",
        "tags": [
            "JAX",
            "Flax",
            "Optax",
            "Deep RL",
            "Dueling DQN",
            "GPU/TPU Accelerated"
        ],
        "metrics": [
            { "label": "PERFORMANCE", "value": "2M+ Steps/Sec Inference" },
            { "label": "PERFORMANCE", "value": "4,000x CPU Speedup" },
            { "label": "METRIC", "value": "Zero CPU Overhead" }
        ],
        "link": "https://github.com/GodlyDonuts/vectorized-2048",
        "linkType": "GitHub",
        "span": "large"
    },
    {
        "id": "project-sentinel",
        "title": "Project Sentinel",
        "description": "Enterprise-grade real-time Voice Anti-Fraud Guardian. Leverages ultra-low latency Llama 3.3-70b inference on Cerebras and full-duplex WebSockets to intercept live audio streams, analyze conversational semantics, and deploy immediate active-defense voice warnings.",
        "image": "/projects/project-sentinel.jpg",
        "tags": [
            "FastAPI",
            "WebSockets",
            "Cerebras (Llama 3.3)",
            "LiquidMetal Raindrop",
            "Deepgram Nova-2",
            "ElevenLabs"
        ],
        "metrics": [
            { "label": "AWARD", "value": "3rd Grand Prize @ AI Championship" },
            { "label": "PERFORMANCE", "value": "Sub-200ms Voice Latency" },
            { "label": "METRIC", "value": "Event-Driven Architecture" }
        ],
        "link": "https://github.com/GodlyDonuts/project-sentinel",
        "linkType": "GitHub",
        "span": "large"
    },
    {
        "id": "aeroforge",
        "title": "AeroForge",
        "description": "Autonomous Generative Engineering Platform driven by a Gemini 3 Pro multi-agent swarm. Orchestrates real-time physics simulations across distributed Vultr NVIDIA H100 clusters via Apache Kafka to design, test, and optimize production-ready mechanical systems with zero human intervention.",
        "image": "/projects/aeroforge.webp",
        "tags": [
            "Gemini 3 Pro",
            "LangGraph",
            "Apache Kafka",
            "NVIDIA Genesis",
            "NVIDIA H100",
            "build123d"
        ],
        "metrics": [
            { "label": "METRIC", "value": ">60Hz Real-Time Telemetry" },
            { "label": "PERFORMANCE", "value": "Distributed GPU Task Sharding" },
            { "label": "METRIC", "value": "Self-Healing Design Loop" }
        ],
        "link": "https://devpost.com/software/aeroforge",
        "linkType": "Devpost",
        "span": "large"
    },
    {
        "id": "uknight",
        "title": "uKnight",
        "description": "Ultra-low latency WebRTC video matchmaking platform exclusive to verified university domains. Engineered a highly scalable real-time WebSocket architecture utilizing STOMP protocols, Redis-backed queueing, and a distributed Spring Boot cluster for sub-100ms peer-to-peer connections.",
        "image": "/projects/uknight.webp",
        "tags": [
            "WebRTC",
            "Spring Boot 21",
            "Redis",
            "PostgreSQL",
            "WebSockets"
        ],
        "metrics": [
            { "label": "PERFORMANCE", "value": "Sub-100ms P2P Matchmaking" },
            { "label": "METRIC", "value": "Distributed State Management" },
            { "label": "METRIC", "value": "GCP Cloud Run Architecture" }
        ],
        "link": "https://github.com/uKnight-Co/uKnight",
        "linkType": "GitHub",
        "span": "large"
    },
    {
        id: "amity",
        title: "Amity",
        description: "A smart wallet for roommates. Automates expense splitting with Gemini Vision and uses AI personas to 'nag' for payments via phone calls.",
        image: "/projects/amity.jpg",
        tags: ["Gemini Vision", "AI Agents"],
        link: "https://devpost.com/software/amity-cabk6r",
        linkType: "Devpost"
    },
    {
        id: "devdraft-ai",
        title: "DevDraft AI",
        description: "Meetings to Code. Fast. An intelligent extraction engine that streams voice data from meetings and converts intent into production-ready React code.",
        image: "/projects/devdraftai.jpg",
        tags: ["Deepgram", "Llama 3", "Gemini"],
        link: "https://devpost.com/software/devdraft-ai",
        linkType: "Devpost",
        span: "tall"
    },
    {
        id: "citymate",
        title: "CityMate",
        description: "Full stack real estate platform with ML-powered recommendations. Built with React, Python, and Supabase. Features intelligent search.",
        image: "/projects/citymate-landingpage.jpg",
        tags: ["Python", "Supabase", "ML"],
        link: "https://devpost.com/software/citymate-82zugd",
        linkType: "Devpost",
        span: "large"
    },
    {
        id: "bite-journal",
        title: "Bite: Food Journal",
        description: "Mobile app acting as a digital food journal. Log dining experiences, search history, and share discoveries.",
        image: "/projects/bite-food-journal.webp",
        link: "https://apps.apple.com/us/app/bite-food-journal/id1557039148",
        linkType: "App Store"
    },
    {
        id: "dacdaq",
        title: "DACDAQ",
        description: "Diamond Anvil Cell Data AQuistion. High performance visualization for novel nano-materials under extreme pressure.",
        image: "/projects/diamond-anvilcells.webp",
        link: "https://github.com/GodlyDonuts/dacdaq",
        linkType: "GitHub",
        span: "tall"
    },
    {
        id: "blackhole-sim",
        title: "Blackhole Sim",
        description: "Realistic Blackhole simulation following cosmic laws using Three.js and GLSL shaders.",
        image: "/projects/blackholeSimulation.webp",
        link: "https://github.com/GodlyDonuts/ThreeJSBlackHoleSimulation",
        linkType: "GitHub"
    },
    {
        id: "sai-bot",
        title: "Sai: AI Genius",
        description: "Multi-model AI integrated Discord Bot for server-wide operations and powerful audits.",
        image: "/projects/sai-discord-bot.webp",
        link: "https://discord.com/oauth2/authorize?client_id=1434255930714751008&permissions=8&integration_type=0&scope=bot+applications.commands",
        linkType: "Invite"
    }
];

export const FEATURED_IDS = ["crisis-averted", "vectorized-2048", "project-sentinel", "aeroforge", "uknight"];
