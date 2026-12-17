window.PORTFOLIO_CONFIG = {
      profile: {
        name: 'Saksham Sahu',
        email: 'sahusaksham333@gmail.com',
        githubUsername: 'Sahusaksham333',
        githubUrl: 'https://github.com/Sahusaksham333',
        websiteUrl: 'https://riseahead333.in',
        linkedinUrl: 'https://linkedin.com/in/sakshamsahu333',
        resumeUrl: 'https://drive.google.com/drive/folders/1nkpAx5j-llVEqMAoWWoDHjwC5_ZSQfsW?usp=sharing'
      },
      expertise: [
        {
          id: 'prog',
          num: '01',
          icon: 'code-2',
          title: 'Programming and Data Science',
          skills: ['Python', 'C++', 'C', 'SQL', 'NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib']
        },
        {
          id: 'ai',
          num: '02',
          icon: 'bot',
          title: 'Artificial Intelligence and Agentic Systems',
          skills: ['Machine Learning', 'LangChain', 'LangGraph', 'LlamaIndex', 'Ollama', 'RAG', 'Vector Databases', 'AI Agents']
        },
        {
          id: 'dq',
          num: '03',
          icon: 'shield-check',
          title: 'Data Quality and Engineering',
          skills: ['Pandera', 'Great Expectations', 'Deepchecks', 'Isolation Forest', 'Data Profiling', 'Anomaly Detection']
        },
        {
          id: 'infra',
          num: '04',
          icon: 'server',
          title: 'Development and Infrastructure',
          skills: ['FastAPI', 'Streamlit', 'React', 'PostgreSQL', 'Qdrant', 'MongoDB', 'MySQL', 'Docker', 'Git', 'Linux']
        }
      ],
      projects: [
        {
          id: 'titan-data-refinery',
          filterTags: ['agentic', 'data'],
          category: 'Agentic AI | Data Engineering | Data Quality',
          status: 'Architecture & Engineering System',
          title: 'Titan Data Refinery',
          summary: 'An agentic data-quality system designed to analyse datasets, profile data, detect anomalies, validate schemas and support intelligent data correction.',
          highlights: [
            'Modular multi-step data validation and profiling architecture combining Pandera, Great Expectations, and Deepchecks.',
            'Statistical and ML-driven anomaly detection using Isolation Forest to surface corrupted records and distribution shifts.',
            'Orchestrated LLM-powered reasoning workflows built with LangGraph, LangChain, and local Ollama models for intelligent remediation suggestions.'
          ],
          tech: ['Python', 'LangGraph', 'LangChain', 'Ollama', 'Pandera', 'Great Expectations', 'Deepchecks', 'Isolation Forest'],
          githubUrl: '',
          liveUrl: ''
        },
        {
          id: 'placement-intelligence-ai',
          filterTags: ['agentic'],
          category: 'Agentic AI | RAG | Recruitment Technology',
          status: 'Multi-Stage AI Platform',
          title: 'Placement Intelligence AI',
          summary: 'An AI-powered recruitment simulation platform designed around three assessment stages: Aptitude, Coding, and HR & Technical Interview.',
          highlights: [
            'Three-stage structured candidate simulation workflow covering Aptitude, Coding, and HR & Technical Interview rounds.',
            'Document-based knowledge retrieval powered by Retrieval-Augmented Generation (RAG) with Qdrant vector search and PostgreSQL.',
            'Full-stack React and FastAPI architecture integrated with local Ollama models for privacy-preserving LLM evaluation.'
          ],
          tech: ['React', 'FastAPI', 'Local Ollama Models', 'PostgreSQL', 'Qdrant', 'RAG'],
          githubUrl: '',
          liveUrl: ''
        },
        {
          id: 'riseahead',
          filterTags: ['edtech'],
          category: 'EdTech | Full-Stack Development | DSA',
          status: 'Live Platform · riseahead333.in',
          title: 'RiseAhead',
          summary: 'An education and placement preparation platform designed to help students develop programming, problem-solving, and core computer science skills.',
          highlights: [
            '1,627 DSA problems organised across 22 chapters for Pattern-Wise DSA Mastery, alongside 9,881+ total chapter-indexed practice questions.',
            'Integrated multi-language coding compiler supporting Python, JavaScript, C++17, and Java.',
            'Dedicated Core CS preparation (OOPS, SQL, DBMS, Computer Networks) plus Aptitude and Reasoning modules deployed with FastAPI, Docker, Neon PostgreSQL, and GitHub Actions CI.'
          ],
          tech: ['FastAPI', 'Docker', 'PostgreSQL (Neon)', 'Python', 'JavaScript', 'C++17', 'Java', 'GitHub Actions CI'],
          githubUrl: 'https://github.com/Sahusaksham333/RiseAhead-Pattern-Wise-DSA-Mastery',
          liveUrl: 'https://riseahead333.in'
        },
        {
          id: 'supportpilot',
          filterTags: ['agentic'],
          category: 'Agentic AI | RAG | Infosys Springboard',
          status: 'AI Internship Project · Ongoing',
          title: 'SupportPilot — AI Ticket Resolution Agent',
          summary: 'AI-powered customer support and ticket resolution platform built with Python, FastAPI, ML ticket classification, multi-agent RAG over ChromaDB & Ollama, and Jira integration.',
          highlights: [
            'Implements ML-based ticket classification, priority prediction, and automated categorization in FastAPI.',
            'Integrates RAG, ChromaDB, and Ollama in a multi-agent workflow for diagnosis, retrieval, resolution validation, and escalation.',
            'Includes Jira integration and automated email communication modules for end-to-end ticket management.'
          ],
          tech: ['Python', 'FastAPI', 'RAG', 'ChromaDB', 'Ollama', 'Multi-Agent AI', 'Jira'],
          githubUrl: '',
          liveUrl: ''
        }
      ],
      education: [
        {
          period: '2023 – Present',
          title: 'B.Tech — Mathematics and Computing',
          org: 'Madhav Institute of Technology and Science (MITS), Gwalior, India',
          detail: 'CGPA: 7.04 · Core coursework in Data Structures & Algorithms, DBMS, Computer Networks, and Mathematical Computing.'
        },
        {
          period: '2022',
          title: 'Higher Secondary (PCM) — 76.4%',
          org: 'Arpana Convent Higher Secondary School, Indore',
          detail: ''
        },
        {
          period: 'Secondary',
          title: 'Secondary School — 80.67%',
          org: "Children's Academy, Indore",
          detail: ''
        }
      ],
      experience: [
        {
          period: 'Ongoing',
          title: 'AI Intern — Project: SupportPilot',
          org: 'Infosys Springboard (AI, ML & Agentic AI)',
          detail: 'Developing an AI-powered customer support platform with Python, FastAPI, ML classification/priority prediction, RAG (ChromaDB + Ollama), multi-agent troubleshooting, and Jira integration.'
        },
        {
          period: 'Nov 2025 – Jan 2026',
          title: 'Junior Agentic AI Developer',
          org: 'SmaranAI.in',
          detail: 'Developed applied Agentic AI workflows and LLM integration pipelines in a collaborative engineering team.'
        },
        {
          period: '2024 – Present',
          title: 'Executive (Startup Cell) & Technical Lead (Soft Civil Club)',
          org: 'MITS Gwalior',
          detail: 'Leading student technical initiatives, hands-on workshops, and campus outreach activities.'
        }
      ],
      interests: [
        { num: '01', icon: 'bot', title: 'Agentic AI', desc: 'Tool-using, stateful multi-agent orchestration for complex reasoning tasks.' },
        { num: '02', icon: 'cpu', title: 'Autonomous AI Systems', desc: 'Self-verifying workflows with structured planning, diagnosis, and escalation.' },
        { num: '03', icon: 'sparkles', title: 'Large Language Models', desc: 'Local inference, prompt reliability, and structured outputs with Ollama & Hugging Face.' },
        { num: '04', icon: 'book-open', title: 'Retrieval-Augmented Generation', desc: 'Grounded document retrieval and citation-backed synthesis pipelines.' },
        { num: '05', icon: 'activity', title: 'Machine Learning', desc: 'Classification, anomaly detection, and applied predictive modelling.' },
        { num: '06', icon: 'shield-check', title: 'Data Quality Engineering', desc: 'Automated schema validation, profiling, and drift detection at pipeline boundaries.' },
        { num: '07', icon: 'database', title: 'Vector Search', desc: 'Dense semantic indexing and hybrid retrieval with Qdrant and ChromaDB.' },
        { num: '08', icon: 'layers', title: 'AI Infrastructure & MLOps', desc: 'Containerised FastAPI services, CI automation, and reproducible model deployment.' }
      ]
    };
