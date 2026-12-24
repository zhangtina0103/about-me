export const profile = {
  name: 'Kristina Zhang',
  email: 'zhangktyi@gmail.com',
  phone: '(516) 667-8385',
  location: 'Long Island, New York',
  github: 'https://github.com/zhangtina0103',
  huggingface: 'https://huggingface.co/zhangtin',
  scholar: 'https://scholar.google.com/citations?user=oX4ZQIQAAAAJ&hl=en',
  photo: '/profile.png',
  year: 'Senior',
  classYear: '2027',
  major: 'Artificial Intelligence & Mathematics (Courses 6-4 & 18)',
  tagline: 'AI Safety · Computational Biology · ML Infrastructure',
  bio: `I'm a senior at MIT studying Artificial Intelligence & Mathematics (Courses 6-4 & 18), with a concentration in French and a planned MEng in EECS (2027–2028). My research focuses on AI safety and computational biology — from LLM alignment and risk preferences to protein and pathology models. On the engineering side, I work on large-scale ML infrastructure for distributed training, diagnosis, and inference.`,
  futureCoursework:
    'Operating Systems Engineering, Reinforcement Learning, Distributed Systems Engineering',
};

export const sectionLinks = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Work' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'highlights', label: 'Awards' },
];

export const education = {
  mit: {
    school: 'Massachusetts Institute of Technology (MIT)',
    location: 'Cambridge, MA',
    dates: '2023 – 2027',
    degrees: [
      {
        title: 'Master of Engineering in Electrical Engineering & Computer Science',
        dates: '2027 – 2028',
      },
      {
        title: 'Bachelor of Science in Artificial Intelligence & Mathematics (Courses 6-4 & 18)',
        dates: '2023 – 2027',
        details: ['GPA: 4.9 / 5.0', 'Concentration in French'],
      },
    ],
    honors: [
      'Eta Kappa Nu (HKN) Honor Society, 2026',
      'MIT Social and Ethical Responsibility of Computing (SERC) Fellow, 2026',
      'Burchard Scholar, 2026',
      'Regeneron Science Talent Search Scholar, 2023',
    ],
    coursework:
      'Deep Learning, Natural Language Processing, Inference and Representation in AI, Machine Learning, TinyML and Efficient Computing, Computational Systems Biology, Robotics: Science and Systems, Computation Structures, C and Assembly, Statistics, Probability, Optimization, Algorithms, Discrete Mathematics',
    teaching: [
      '6.S095 Probability Problem Solving — Instructor · January – February 2026',
      '6.3700 Probability & Statistics — Teaching Assistant · September – December 2026',
      '6.C01 Modeling with Machine Learning — Lab Assistant · February – May 2026',
      '6.C06 Linear Algebra & Optimization — Grader · September – December 2025, September – December 2026',
      '7.01x Introductory Biology — Tutor · September – December 2023',
    ],
  },
  highSchool: {
    school: 'Syosset Senior High School',
    location: 'Syosset, NY',
    dates: '2019 – 2023',
    details: ['GPA (Weighted): 100.00 / 100', 'SAT: 1580 (Math 800, EBRW 780)'],
  },
};

export const highlights = {
  awards: [
    'MIT Pokerbots — Most Improved Award ($750) · January – February 2026',
    'MIT 6.1040 web.lab — 4th place among 372 teams ($1,500) · January – February 2025',
    'Regeneron Science Talent Search Scholar (2023) — top 300 nationally',
    'Junior Science and Humanities Symposium Semi-Finalist (2023)',
    'Published book "Seesaw" — United Culture Press (2022)',
    'Le Grand Concours (French National Exam) — Gold Medal (2019), Silver Medal (2020)',
    'Japanese National Exam Level 3 — Honorable Mention (2022)',
  ],
  fencing: {
    college: [
      'NCAA Division III Northeast All-Conference (Women\'s Épée)',
      'USFCA All-Academic Honors',
    ],
    precollege: [
      'National "A" rated épée fencer (New York Fencing Academy); 8 years competitive experience',
      '12th on Cadet Women\'s Épée (U17) national rolling points list; Cadet World Cup qualifier',
      '51st on Junior Women\'s Épée (U20) national rolling points list',
      'National circuit (NACs, Junior Olympics, Nationals): 2× top 8, 3× top 16, 2× top 32 in Cadet/Junior Women\'s Épée',
      'Regional circuit (RJCC/ROC): 27 total podium finishes — 2× gold, 4× silver, 9× bronze, 12× top 8',
    ],
  },
};

export const publications = [
  {
    title: 'Out-of-Distribution Generalization of Risk Aversion in Language Models',
    authors: 'K. Zhang, J.C. Okoroafor, B. Maltbie, A. Lin, A. Bokka, E. Thornley',
    venue:
      'ICML 2026 AIWILD Workshop; NeurIPS 2026 EconML Workshop. arXiv:2607.02755',
    year: '2026',
    url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=oX4ZQIQAAAAJ&citation_for_view=oX4ZQIQAAAAJ:u-x6o8ySG0sC',
  },
  {
    title:
      'Effects of Engagement with Different Authentic Audiovisual Stimuli on the Listening Proficiency of Higher-level and General Second Language (L2) Learners',
    authors: 'T.T. Zhang',
    venue: 'Scholarly Review Journal',
    year: '2023',
    url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=oX4ZQIQAAAAJ&citation_for_view=oX4ZQIQAAAAJ:u5HHmVD_uO8C',
  },
];

export const research = [
  {
    title: 'SERC Scholar (AI Safety)',
    org: 'MIT Schwarzman College of Computing',
    dates: 'September 2025 – May 2026',
    pi: 'Elliott Thornley',
    bullets: [
      'Built a benchmark for OOD generalization of learned risk preferences across extreme stake scales; co-first author, accepted to ICML 2026 AIWILD and NeurIPS 2026 EconML workshops.',
      'Fine-tuned Qwen, LLaMA, and Gemma with DPO to encode constant absolute risk aversion, achieving 50+% improvement over base models on extreme-stakes risk-consistency and cooperation metrics.',
    ],
    repo: 'https://github.com/zhangtina0103/risk-averse-LLMs',
  },
  {
    title: 'Computational Biology Researcher',
    org: 'MIT Varanasi Research Group',
    dates: 'February 2026 – Present',
    pi: 'Kripa Varanasi',
    bullets: [
      'Developed ContextFM, a flow matching model that predicts multiplex protein marker images from H&E histology, outperforming GAN and diffusion baselines on HEMIT (Pearson 0.750, SSIM 0.862).',
      'Designed a cross-attention mechanism for joint multi-marker prediction (+9% Pearson on sparse markers); first author on a manuscript for virtual multiplex IF in immuno-oncology.',
    ],
    repo: 'https://github.com/zhangtina0103/Pix2pix_DualBranch',
  },
  {
    title: 'Diffusion Modeling Researcher',
    org: 'MIT Computer Science & AI Laboratory',
    dates: 'January – February 2026',
    pi: 'Tommi Jaakkola, Regina Barzilay',
    bullets: [
      'Implemented and ablated an iterative denoise–renoise refinement loop in BoltzGen, a diffusion-based protein binder design pipeline, to increase structural diversity and design optimality.',
      'Ran experiments varying noise reintroduction schedules and iteration counts, analyzing tradeoffs between diversity and structural plausibility of generated binders.',
    ],
  },
];

export const workExperience = [
  {
    title: 'Incoming Quantitative Researcher Intern',
    org: 'Two Sigma',
    dates: 'June – August 2027',
    bullets: [],
  },
  {
    title: 'Incoming Agent Infrastructure Systems Intern',
    org: 'Together AI',
    dates: 'January – April 2027',
    bullets: [],
  },
  {
    title: 'ML Infrastructure Engineer Intern',
    org: 'Amazon AGI',
    dates: 'June – August 2026',
    bullets: [
      'Built an agentic diagnosis harness for large-scale distributed training failures, plus an NCCL tracing library using statistical anomaly filtering to isolate throttled nodes and NVLink/PCIe thermal bottlenecks.',
    ],
  },
  {
    title: 'NLP Research Intern',
    org: 'Lenovo',
    dates: 'June – August 2025',
    bullets: [
      'Fine-tuned Qwen2.5-3B with SFT and GRPO (veRL, LLaMA-Factory) for single- and multi-turn function calling, improving Berkeley Function Calling Leaderboard accuracy by 3% over baseline.',
    ],
  },
];

export const projects = [
  {
    title: 'Poker Bot',
    tech: 'Python · C++',
    award: 'MIT Pokerbots — Most Improved Award ($750) · January – February 2026',
    description:
      'GTO-inspired poker bot with Monte Carlo equity estimation under imperfect information.',
    repo: 'https://github.com/zhangtina0103/mit-poker-bots',
  },
  {
    title: 'Antibody Fitness Prediction',
    tech: 'Python · PyTorch · ESM-2 · RFdiffusion · Chai-1',
    description:
      'Fine-tuned ESM-2 on FLAb antibody fitness benchmarks (Spearman up to 0.809) and ranked RFdiffusion-generated candidates, validating top designs with Chai-1.',
    repo: 'https://github.com/zhangtina0103/antibody-diffusion',
  },
  {
    title: 'GPU Kernel Optimization',
    tech: 'CUDA · Triton',
    description:
      'Implemented CUDA/Triton matmul and FlashAttention kernels from scratch; 1355 GFLOPS Triton vs 480 GFLOPS tiled CUDA on T4 FP32.',
    repo: 'https://github.com/zhangtina0103/kernel-optimization',
  },
  {
    title: 'ML Inference Engine',
    tech: 'vLLM · FastAPI · Python',
    description:
      'Served DPO fine-tuned LLaMA 3.1 8B via vLLM and FastAPI on L40S (42 tok/s); PagedKV cache and continuous batching with Prometheus monitoring.',
    repo: 'https://github.com/zhangtina0103/inference-server',
  },
  {
    title: 'Distributed Training',
    tech: 'PyTorch · NCCL · CUDA',
    description:
      'Implemented DDP from scratch with custom AllReduce via NCCL; trained a CNN across two L40S GPUs with DistributedSampler.',
    repo: 'https://github.com/zhangtina0103/mnist-ddp',
  },
  {
    title: 'BattleLingo — Foreign Language Learning Game',
    tech: 'MongoDB · Express · React · Node.js · Socket.io',
    award: 'MIT 6.1040 web.lab — 4th place among 372 teams ($1,500) · January – February 2025',
    description:
      'Full-stack real-time multiplayer language-learning game for MIT 6.1040 web.lab.',
    repo: 'https://github.com/zhangtina0103/battleLingo',
  },
];

export const skills = [
  {
    category: 'Post-training & Evaluation',
    items: [
      'SFT, DPO, GRPO, QLoRA',
      'TRL, veRL, LLaMA-Factory',
      'Out-of-distribution evaluation',
    ],
  },
  {
    category: 'ML & Software',
    items: [
      'Python, PyTorch, HuggingFace, scikit-learn',
      'NumPy, pandas, C/C++, SQL, Julia, R',
      'Bash, Git, Docker, MongoDB',
    ],
  },
  {
    category: 'Systems',
    items: [
      'Linux, Kubernetes, Docker',
      'NCCL, Prometheus, Grafana, py-spy',
      'AWS CDK/EKS, CloudFormation',
    ],
  },
  {
    category: 'Languages',
    items: ['English (native)', 'Mandarin (fluent)', 'French (proficient)', 'Japanese (intermediate)'],
  },
];

export const activities = {
  mit: [
    {
      title: 'Executive Editor',
      org: 'MIT Science Policy Review',
      dates: 'September 2023 – Present',
      bullets: [
        'Manage editorial teams through the full publication cycle, from pitch and drafting through peer review, revision, and final release.',
      ],
    },
  ],
};
