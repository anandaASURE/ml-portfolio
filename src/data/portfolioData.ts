export type ProjectCategory = 'all' | 'computer-vision' | 'generative-ml' | 'graph-learning';

export const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}${relativePath.replace(/^\/+/, '')}`;
};

export interface ArtifactSheet {
  id: string;
  label: string;
  subtitle: string;
  highlights: string[];
  metricLabel?: string;
  metricValue?: string;
}

export interface MajorSkill {
  id: string;
  label: string;
  tone: 'amber' | 'navy';
  categoryLabel: string;
  summary: string;
  skillsBreakdown: string[];
  resumeBasis?: string;
  connectedProjectIds: string[];
}

export interface TechnicalProjectDetail {
  narrative: string[];
  keyDecisions: {
    title: string;
    reasoning: string;
  }[];
  architecturePoints: string[];
  evaluationProtocol: string[];
  reproducibilityNotes: string[];
  todoAssetNotice?: string;
}

export interface ResearchProject {
  id: string;
  index: string;
  category: 'computer-vision' | 'generative-ml' | 'graph-learning';
  categoryLabel: string;
  statusLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  accentTheme: 'yellow' | 'navy' | 'red' | 'ink';
  timeframe: string;
  institutionContext: string;
  coreContribution: string;
  workflowSteps: string[];
  deliverables: string[];
  techStack: string[];
  resumeBullets: string[];
  technicalDetail: TechnicalProjectDetail;
  skillIds: string[];
  problemStatement: string;
  approachPoints: string[];
  tradeoffsAndDecisions: string[];
  evaluationMetrics: {
    name: string;
    specification: string;
    rationale: string;
  }[];
  sheets: ArtifactSheet[];
  githubUrl?: string;
  paperOrReportUrl?: string;
  certificateUrl?: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
}

export interface ExperienceItem {
  id: 'vgnet-iiser' | 'iit-dhanbad';
  role: string;
  organization: string;
  period: string;
  mentor: string;
  projectTitle: string;
  fundingNotice?: string;
  impactSummary: string;
  bullets: string[];
  outcomeTag: string;
  skillIds: string[];
}

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface OutcomeHighlight {
  id: string;
  context: string;
  outcomeTitle: string;
  workflowSummary: string;
  accent: 'yellow' | 'navy' | 'red' | 'ink';
}

export const PROFILE = {
  name: 'Ananda Jana',
  shortName: 'Ananda Jana',
  headlineRole: 'Machine Learning & Research Candidate',
  institution: 'IISER Thiruvananthapuram',
  degree: 'BS-MS Dual Degree in I2 Data Science (Year 3)',
  period: 'Aug 2024 – Present',
  cgpa: '9.81 / 10',
  cgpaContext: 'First 4 Semesters',
  email: 'ananda24@iisertvm.ac.in',
  secondaryEmail: 'ajana2006@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ananda-jana-2a5a43356',
  linkedinDisplay: 'linkedin.com/in/ananda-jana-2a5a43356',
  github: 'https://github.com/anandaASURE',
  githubDisplay: 'github.com/anandaASURE',
  resumePdfUrl: publicAsset('assets/aistudio/ANANDA_RESUME_7_12_d64b3599.pdf'),
  portraitUrl: publicAsset('assets/aistudio/001___THUMBNAIL__DesignREELcoverDAY3_8f977efa.png'),
  summary:
    'Data Science researcher with hands-on work in lunar computer vision (ISRO-funded, IISER TVM), hypergraph neural networks (IIT ISM Dhanbad), and spatiotemporal diffusion models.',
  targetRoles: [
    'ML Engineer',
    'Generative AI Engineer',
    'Computer Vision Engineer',
    'Forward Deployed Engineer',
    'Data Scientist',
    'Research Intern / Assistant',
  ],
  adjacentRoles: [
    'Applied Scientist',
    'Scientific Computing Intern',
  ],
  seekingLine:
    'Seeking ML Engineer, Generative AI Engineer, Computer Vision Engineer, Forward Deployed Engineer, Data Scientist, and Research Intern / Assistant roles.',
  researchInterests:
    'Computer vision, generative modeling, and graph-based learning; spatiotemporal prediction, uncertainty estimation, and higher-order relational modeling on hypergraphs; building scalable, reproducible ML systems grounded in real data constraints.',
};

export const MAJOR_SKILLS: MajorSkill[] = [
  {
    id: 'deep-learning-gen',
    label: 'Deep Learning & Diffusion Models',
    tone: 'navy',
    categoryLabel: 'Generative AI & Architectures',
    summary:
      'Designing and training convolutional (U-Net), recurrent (ConvLSTM), and conditional residual diffusion models (DDIM, cosine schedule, v-prediction loss) for spatial uncertainty estimation.',
    skillsBreakdown: [
      'Conditional Residual Diffusion (DDIM Sampler)',
      'Cosine Noise Schedule & v-Prediction Loss',
      'Frozen U-Net Residual Refinement',
      'Multi-Candidate Uncertainty Estimation',
      'Mixed-Precision (float16) & EMA Weight Averaging',
    ],
    resumeBasis: 'Spatio-Temporal Traffic Forecasting on Traffic4Cast 2021 Berlin.',
    connectedProjectIds: ['traffic-forecasting'],
  },
  {
    id: 'computer-vision-segmentation',
    label: 'Computer Vision & Segmentation',
    tone: 'amber',
    categoryLabel: 'Remote Sensing & CV',
    summary:
      'Automated lunar orbital image preprocessing, overlapping patch tiling, Otsu shadow thresholding, morphological filtering, and spatial offset metadata propagation.',
    skillsBreakdown: [
      'OpenCV, GDAL & scikit-image',
      '256×256 Tiling with 50% Overlap',
      'Otsu Thresholding & Binary Shadow Masking',
      'Morphological Noise Filtering',
      'PDS3/PDS4 XML Metadata Propagation',
    ],
    resumeBasis: 'MoonKnightCV pipeline & ISRO-funded lunar data preprocessing at VGNET Lab, IISER TVM.',
    connectedProjectIds: ['moonknight-cv'],
  },
  {
    id: 'graph-learning',
    label: 'Hypergraph Neural Networks',
    tone: 'navy',
    categoryLabel: 'Graph Representation Learning',
    summary:
      'In-depth comparative analysis of 8 hypergraph neural network architectures (HGNN, HyperGCN, HCHA, HyperSAGE, HNHN, UniGNN, AllSet, HyperGT) from spectral convolution to global attention.',
    skillsBreakdown: [
      '8 Hypergraph Models Studied & Benchmarked',
      'Spectral Hypergraph Convolutions vs. Global Attention',
      'Hypergraph Transformer (HyperGT) Extensions',
      'Higher-Order Relational Learning',
      'PyTorch Hypergraph Algorithm Implementations',
    ],
    resumeBasis: 'Research Internship at IIT (ISM) Dhanbad under Prof. Anjan Chowdhury.',
    connectedProjectIds: ['hypergraph-survey'],
  },
  {
    id: 'ml-frameworks-training',
    label: 'PyTorch, TensorFlow & Scikit-learn',
    tone: 'navy',
    categoryLabel: 'ML Frameworks & Colab Infrastructure',
    summary:
      'Developing production deep learning models in PyTorch and TensorFlow/Keras, alongside Scikit-learn baselines and crash-resilient Colab training infrastructure.',
    skillsBreakdown: [
      'PyTorch (Algorithm Validation)',
      'TensorFlow / Keras (U-Net, ConvLSTM, DDIM)',
      'Scikit-learn & Classical ML',
      'Atomic Dual-Drive Checkpointing & Crash Recovery',
      'Road-Biased Crop Sampling under Session Budgets',
    ],
    resumeBasis: 'Traffic4Cast training infrastructure and HyperGNN PyTorch implementation.',
    connectedProjectIds: ['traffic-forecasting', 'hypergraph-survey'],
  },
  {
    id: 'spectral-graph-theory',
    label: 'Spectral Graph Theory & Modularity',
    tone: 'amber',
    categoryLabel: 'Spectral Algorithms & Graph Theory',
    summary:
      'Modularity matrix calculations and recursive spectral bipartition using leading eigenvectors to identify community structure in complex network graphs.',
    skillsBreakdown: [
      'Modularity Matrix Calculation (B = A - d·dᵀ / 2m)',
      'Leading Eigenvector Spectral Bipartition',
      'Recursive Graph Clustering & Community Detection',
      'Zachary’s Karate Club Network Benchmark',
      'NetworkX, SciPy & Linear Algebra',
    ],
    resumeBasis: 'Spectral Modularity Bipartition community detection repository.',
    connectedProjectIds: ['hypergraph-survey'],
  },
  {
    id: 'data-computing-hpc',
    label: 'Data Science & Scientific Computing',
    tone: 'amber',
    categoryLabel: 'Numerical Computing & HDF5',
    summary:
      'High-dimensional dataset engineering with NumPy, SciPy, Pandas, reproducible HDF5 storage pipelines, feature engineering, and data visualization.',
    skillsBreakdown: [
      'NumPy, SciPy & Pandas',
      'Reproducible HDF5 Pipeline Design',
      'Spatial Offset & Shadow Statistics Tracking',
      'Feature Engineering & Data Visualization',
      'MySQL & Relational Queries',
    ],
    resumeBasis: 'ISRO remote sensing dataset structuring and Traffic4Cast tensor pipelines.',
    connectedProjectIds: ['moonknight-cv', 'traffic-forecasting'],
  },
  {
    id: 'programming-languages',
    label: 'Python, C, C++, R & Git',
    tone: 'navy',
    categoryLabel: 'Core Programming & Tooling',
    summary:
      'Solid systems and scientific programming fluency in Python, low-level C and C++, statistical computing in R, Git version control, and Linux/Jupyter environments.',
    skillsBreakdown: [
      'Python (Scientific & ML Stack)',
      'C & C++ (Systems Foundations)',
      'R (Statistical Computing)',
      'Git, Jupyter & VS Code',
      'Linux Terminal & Shell Workflows',
    ],
    resumeBasis: 'Core curriculum and technical skills from resume.',
    connectedProjectIds: ['moonknight-cv', 'traffic-forecasting', 'hypergraph-survey'],
  },
  {
    id: 'mathematical-rigor',
    label: 'Mathematics for Machine Learning',
    tone: 'amber',
    categoryLabel: 'Rigorous Mathematical Foundations',
    summary:
      'Strong mathematical base from IISER Thiruvananthapuram’s I2 Data Science program across probability, statistics, graph theory, multivariable calculus, Fourier analysis, and optimization.',
    skillsBreakdown: [
      'Probability & Mathematical Statistics',
      'Graph Theory & Hypergraph Structures',
      'Multivariable Calculus & Vector Fields',
      'Fourier Analysis & Spectral Decomposition',
      'Constrained & Unconstrained Optimization',
    ],
    resumeBasis: 'BS-MS Dual Degree in I2 Data Science coursework (CGPA 9.81/10).',
    connectedProjectIds: ['traffic-forecasting', 'hypergraph-survey'],
  },
];

export const OUTCOME_HIGHLIGHTS: OutcomeHighlight[] = [
  {
    id: 'spec-to-pipeline',
    context: 'ISRO Lunar Remote Sensing · VGNET Lab',
    outcomeTitle: 'Automated Lunar Orbital Tiling & Shadow Masks',
    workflowSummary:
      'Automated 256×256 50% overlapping tiling, Otsu shadow ground-truth masks, and PDS3/PDS4 XML spatial offset propagation into reproducible HDF5.',
    accent: 'yellow',
  },
  {
    id: 'fair-benchmarking',
    context: 'Traffic4Cast 2021 Berlin · 495×436 Grid',
    outcomeTitle: 'Unified Road-Masked Architecture Benchmark',
    workflowSummary:
      'Fairly compared U-Net, ConvLSTM, and conditional generative diffusion under unified road-masked MAE/RMSE/R² protocols, isolating architectural differences.',
    accent: 'navy',
  },
  {
    id: 'uncertainty-refiner',
    context: 'Generative Uncertainty · DDIM Refiner',
    outcomeTitle: 'Frozen U-Net Residual Diffusion Refiner',
    workflowSummary:
      'Engineered a conditional residual diffusion model (DDIM, cosine schedule, v-prediction) producing multiple candidate spatial corrections for forecast uncertainty.',
    accent: 'red',
  },
  {
    id: 'hypergnn-survey',
    context: 'IIT (ISM) Dhanbad · Mentor: Prof. Anjan Chowdhury',
    outcomeTitle: '8-Model HyperGNN Survey & HyperGT Directions',
    workflowSummary:
      'Analyzed 8 hypergraph neural networks from spectral convolution to global attention; proposed 3 HyperGT future research directions; implemented hypergraph algorithms.',
    accent: 'ink',
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'traffic-forecasting',
    index: '01',
    category: 'generative-ml',
    categoryLabel: 'Deep Learning & Generative Modeling',
    statusLabel: 'GitHub · Traffic4Cast 2021 Berlin',
    title: 'Spatio-Temporal Traffic Forecasting: U-Net, ConvLSTM & Conditional Residual Diffusion',
    subtitle: 'Python, TensorFlow/Keras, NumPy, HDF5, DDIM',
    summary:
      'Designed and benchmarked three deep learning architectures — convolutional (U-Net), recurrent (ConvLSTM), and conditional generative (diffusion) — on Traffic4Cast 2021 Berlin (495×436 grid, 5-min resolution) under a unified road-masked MAE/RMSE/R² protocol, with a frozen U-Net conditional residual diffusion refiner for forecast uncertainty.',
    accentTheme: 'navy',
    timeframe: '2026',
    institutionContext: 'Independent Deep Learning Research · Evaluated on Berlin & Istanbul',
    coreContribution:
      'Unified benchmark isolating architectural gains + frozen U-Net conditional diffusion refiner generating multi-candidate corrections as forecast uncertainty estimates.',
    workflowSteps: [
      'Road-Masked Evaluation Protocol',
      'Conv U-Net & Recurrent ConvLSTM Benchmarking',
      'Conditional Residual DDIM Refiner',
      'Crash-Resilient Colab Infrastructure',
      'Zero-Shot Istanbul City Transfer',
    ],
    deliverables: [
      'Unified Benchmark Framework',
      'Frozen U-Net + DDIM Diffusion Refiner',
      'Resumable Mixed-Precision (float16) Pipeline',
      'Zero-Shot Cross-City Evaluation Report',
    ],
    techStack: [
      'Python',
      'TensorFlow/Keras',
      'NumPy',
      'HDF5',
      'DDIM',
      'Cosine Schedule',
      'EMA',
    ],
    resumeBullets: [
      'Designed and benchmarked three deep learning architectures — convolutional (U-Net), recurrent (ConvLSTM), and conditional generative (diffusion) — on Traffic4Cast 2021 Berlin (495×436 grid, 5-min resolution) under a unified road-masked MAE/RMSE/R² protocol, isolating architectural differences from setup variation.',
      'Engineered a conditional residual diffusion model (DDIM, cosine noise schedule, v-prediction loss) as a frozen U-Net refiner: the denoiser learns the distribution of the baseline’s spatial residual errors conditioned on recent traffic frames, producing multiple candidate corrections as forecast uncertainty estimates.',
      'Built resumable Colab training infrastructure: mixed-precision (float16), EMA weight averaging, atomic dual-Drive checkpointing with crash recovery, and road-biased crop sampling — sustaining stable 14-epoch runs within a 4.5-hour session budget.',
      'Evaluated zero-shot cross-city transfer on Istanbul validation data, quantifying geographic generalisation without retraining.',
    ],
    technicalDetail: {
      narrative: [
        'Spatiotemporal traffic forecasting on high-resolution grid data presents two distinct challenges: evaluating competing model families fairly without confounded training setups, and providing meaningful uncertainty estimates rather than single blurry deterministic predictions.',
        'In this project, I established a rigorous, unified evaluation framework across convolutional (U-Net), recurrent (ConvLSTM), and generative paradigms on the Traffic4Cast 2021 Berlin benchmark (495×436 grid, 5-minute time steps). Crucially, metrics are computed strictly over valid road-masked pixels rather than allowing empty spatial background to artificially inflate error metrics.',
        'To overcome the blurriness of regression baselines, I engineered a conditional residual diffusion refiner. Rather than generating traffic frames from scratch (which is computationally prohibitive and prone to hallucination), the U-Net baseline is frozen, and a DDIM denoiser is trained to model the conditional distribution of spatial residual errors given recent history frames. By drawing multiple samples from the diffusion model, the system generates diverse candidate corrections whose spatial variance directly quantifies forecast uncertainty.',
        'Training high-dimensional diffusion models on free-tier compute required building crash-resilient infrastructure: mixed precision (float16), Exponential Moving Average (EMA) weights, atomic dual-Google-Drive checkpointing, and road-biased patch crop sampling, sustaining clean 14-epoch training runs within strict 4.5-hour Colab session limits.',
      ],
      keyDecisions: [
        {
          title: 'Why a unified road-masked evaluation protocol?',
          reasoning:
            'A large proportion of the 495×436 city grid consists of rivers, parks, and non-road land. Evaluating over unmasked pixels allows models to score misleadingly low MAE by simply predicting zeroes outside the road network. Masking isolates performance strictly to navigable transit corridors.',
        },
        {
          title: 'Why a frozen U-Net + residual diffusion refiner?',
          reasoning:
            'Full image diffusion from random Gaussian noise is computationally heavy and risks hallucinating roads where none exist. Freezing the deterministic U-Net allows the diffusion model to focus all its capacity on modeling the high-frequency residual error distribution, while generating multiple candidate residual patches that serve as calibrated spatial uncertainty.',
        },
        {
          title: 'Why atomic dual-Drive checkpointing and road-biased crops?',
          reasoning:
            'Colab sessions disconnect unpredictably around the 4.5-hour mark. Single-checkpoint writes risk file corruption if terminated mid-write. Atomic dual-Drive writes prevent half-written checkpoints, while sampling crops biased toward road density prevents wasted compute on empty water and forest tiles.',
        },
      ],
      architecturePoints: [
        'Baseline 1: Convolutional U-Net with skip connections for multiscale spatial context extraction.',
        'Baseline 2: ConvLSTM recurrent layers capturing temporal sequence dynamics across sequential 5-min frames.',
        'Conditional Residual Diffusion: DDIM sampler with cosine noise schedule and v-prediction loss formulation.',
        'Uncertainty Quantification: Ensembling multi-sample stochastic diffusion rollouts to compute pixel-wise variance maps.',
      ],
      evaluationProtocol: [
        'Dataset: Traffic4Cast 2021 Berlin (495×436 spatial grid, 5-minute temporal intervals, HDF5 tensor format).',
        'Metrics: Road-masked MAE, road-masked RMSE, and road-masked R² coefficient of determination.',
        'Generalization Test: Zero-shot transfer directly evaluated on Istanbul validation data with zero fine-tuning.',
      ],
      reproducibilityNotes: [
        'Repository includes standalone training, evaluation scripts, and Colab notebooks.',
        'HDF5 data loaders support streaming slices without memory exhaustion.',
        'Mixed-precision float16 enabled for all tensor operations with gradient scaling.',
      ],
      todoAssetNotice:
        'TODO: Replace schematic illustrations with real model architecture diagram, predicted traffic heatmaps, and Berlin-to-Istanbul MAE transfer table.',
    },
    skillIds: [
      'deep-learning-gen',
      'ml-frameworks-training',
      'data-computing-hpc',
      'programming-languages',
      'mathematical-rigor',
    ],
    problemStatement:
      'Comparing convolutional, recurrent, and generative architectures fairly is difficult when hyperparameters and evaluation masks vary. Furthermore, single deterministic predictions fail to quantify forecast uncertainty during sudden traffic congestion spikes.',
    approachPoints: [
      'Standardized a unified road-masked MAE/RMSE/R² protocol across U-Net, ConvLSTM, and conditional diffusion.',
      'Engineered a conditional residual diffusion model (DDIM, cosine schedule, v-prediction) as a frozen U-Net refiner.',
      'Built Colab training infrastructure with atomic checkpointing, mixed precision, and road-biased crop sampling.',
      'Quantified geographic generalization via zero-shot cross-city transfer on Istanbul validation data.',
    ],
    tradeoffsAndDecisions: [
      'Evaluated strictly on road-masked grid cells so non-road background pixels cannot skew metrics.',
      'Chose residual error modeling over end-to-end frame generation to maintain spatial fidelity and lower compute cost.',
      'Used atomic checkpoint swapping across two Drive folders to guarantee crash recovery on preemptible compute.',
    ],
    evaluationMetrics: [
      {
        name: 'Road-Masked MAE & RMSE',
        specification: 'Calculated exclusively on active road cells',
        rationale: 'Prevents empty land/water tiles from artificially deflating error scores.',
      },
      {
        name: 'Forecast Uncertainty',
        specification: 'Spatial variance across multiple DDIM residual samples',
        rationale: 'Provides actionable uncertainty bounds around predicted speed and volume.',
      },
      {
        name: 'Geographic Generalization',
        specification: 'Zero-shot evaluation on Istanbul validation data',
        rationale: 'Quantifies whether learned spatiotemporal priors transfer without local retraining.',
      },
    ],
    sheets: [
      {
        id: 'refiner',
        label: '01 · DDIM Refiner Architecture',
        subtitle: 'Frozen U-Net + Residual Denoiser',
        highlights: [
          'DDIM sampler with cosine noise schedule and v-prediction loss formulation',
          'Learns the probability distribution of baseline spatial residual errors',
          'Generates multiple candidate corrections whose variance acts as uncertainty estimates',
        ],
        metricLabel: 'Resolution',
        metricValue: '495×436 · 5-min Frames',
      },
      {
        id: 'benchmarks',
        label: '02 · Architecture Benchmarking',
        subtitle: 'U-Net vs. ConvLSTM vs. Diffusion',
        highlights: [
          'Unified road-masked MAE, RMSE, and R² evaluation isolating architecture from training variance',
          'Evaluates convolution (spatial), recurrence (temporal), and generative refinement',
          'Zero-shot cross-city transfer tested on Istanbul validation data without retraining',
        ],
        metricLabel: 'Evaluation',
        metricValue: 'Road-Masked Metrics',
      },
      {
        id: 'training-infra',
        label: '03 · Training Infrastructure',
        subtitle: 'Crash-Resilient Colab Pipeline',
        highlights: [
          'Mixed precision (float16) and Exponential Moving Average (EMA) weight stabilization',
          'Atomic dual-Drive checkpointing with automatic crash recovery under 4.5h session budgets',
          'Road-biased crop sampling maximizing learning on active traffic corridors',
        ],
        metricLabel: 'Stability',
        metricValue: '14 Epochs / Session',
      },
    ],
    githubUrl: 'https://github.com/anandaASURE/Spatio-Temporal-Traffic-Forecasting',
    thumbnailUrl: publicAsset('assets/aistudio/image_1f458e36.png'),
    thumbnailAlt: 'Spatio-Temporal Traffic Forecasting: U-Net, ConvLSTM, and Conditional Residual Diffusion thumbnail',
  },
  {
    id: 'moonknight-cv',
    index: '02',
    category: 'computer-vision',
    categoryLabel: 'Computer Vision & Remote Sensing',
    statusLabel: 'GitHub · VGNET Lab, IISER TVM',
    title: 'MoonKnightCV: Lunar PDS Image Preprocessing Pipeline',
    subtitle: 'Python, OpenCV, scikit-image, GDAL, PDS3/PDS4 XML',
    summary:
      'Built an automated computer vision pipeline to tile NASA lunar orbital imagery (256×256, 50% overlap), generate shadow ground-truth masks via Otsu thresholding and morphological filtering, and propagate PDS3/PDS4 XML metadata across thousands of generated tiles for downstream deep learning.',
    accentTheme: 'yellow',
    timeframe: 'Dec 2025 – Mar 2026',
    institutionContext: 'VGNET Lab, IISER Thiruvananthapuram · ISRO-Funded Project',
    coreContribution:
      'Automated high-throughput lunar remote sensing tiling pipeline with Otsu shadow ground-truth mask generation and full XML geospatial provenance propagation.',
    workflowSteps: [
      'PDS3/PDS4 XML Spec Parsing',
      '256×256 Tiling with 50% Overlap',
      'Otsu Shadow Segmentation',
      'Morphological Noise Filtering',
      'Spatial Offset & Metadata Tracking',
    ],
    deliverables: [
      'Automated Preprocessing Script Pipeline',
      'Shadow Ground-Truth Binary Masks',
      'PDS3/PDS4 XML Spatial Metadata Propagator',
      'Structured HDF5 Format Dataset Exporter',
    ],
    techStack: [
      'Python',
      'OpenCV',
      'scikit-image',
      'GDAL',
      'PDS3/PDS4 XML',
      'HDF5',
      'NumPy',
    ],
    resumeBullets: [
      'Built an automated CV pipeline to tile NASA lunar orbital imagery (256×256, 50% overlap) and generate shadow ground-truth masks via Otsu thresholding and morphological filtering.',
      'Engineered PDS3/PDS4 XML metadata parsing and propagation, tracking spatial offsets and shadow statistics across 1000s of generated tiles.',
      'Developed under an ISRO-funded project at VGNET Lab, IISER TVM, processing and structuring high-dimensional remote sensing datasets into reproducible HDF5 format.',
    ],
    technicalDetail: {
      narrative: [
        'Planetary Data System (PDS) products from lunar orbital missions—such as NASA LRO or Chandrayaan datasets—are distributed as gigabyte-scale, high-dynamic-range image strips with complex XML headers. Deep neural networks for crater identification, boulder detection, or landing site hazard assessment cannot process these monolithic strips directly due to memory constraints and varying illuminations.',
        'At VGNET Lab (IISER TVM) under an ISRO-funded project with Dr. Mainak Adhikari, I engineered MoonKnightCV: a modular, automated computer vision preprocessing pipeline that converts raw PDS orbital strips into ML-ready image and mask datasets.',
        'The pipeline slices raw strips into 256×256 tiles with 50% spatial overlap. A critical engineering decision was maintaining this 50% stride: while it quadruples tile volume, it guarantees that crater rims and long permanent shadow boundaries falling near the edge of one tile are centered and preserved intact in the adjacent tile.',
        'For ground-truth supervision, MoonKnightCV computes shadow masks using Otsu adaptive thresholding combined with morphological filtering (opening and closing operations) to eliminate sensor speckle noise without destroying legitimate geological shadow contours. Concurrently, it parses PDS3/PDS4 XML headers, calculating exact pixel offsets, latitude/longitude bounds, and shadow area ratios for each tile, preserving complete scientific provenance.',
      ],
      keyDecisions: [
        {
          title: 'Why 256×256 tiles with 50% overlap?',
          reasoning:
            'Lunar surface craters and boulders vary in scale. A non-overlapping grid inevitably cuts critical geological features across tile boundaries, causing edge artifacts during downstream segmentation training. 50% overlap ensures every feature appears fully contained within at least one tile.',
        },
        {
          title: 'Why Otsu thresholding paired with morphological filtering?',
          reasoning:
            'Manual annotation of thousands of orbital lunar tiles is impossible. Lunar topography features stark bimodal illumination (sunlit regolith vs. deep shadowed craters). Otsu thresholding automatically identifies the optimal threshold per strip, while morphological opening removes detector salt-and-pepper noise.',
        },
        {
          title: 'Why propagate PDS3/PDS4 XML metadata down to individual tiles?',
          reasoning:
            'Downstream spatial models need to map predictions back to global lunar coordinates (latitude, longitude, solar incidence angle). Slicing an image without updating spatial bounding boxes breaks coordinate fidelity. MoonKnightCV recalculates exact bounding coordinates per sub-tile.',
        },
      ],
      architecturePoints: [
        'Ingestion: GDAL-based reading of high-bit-depth scientific image formats (IMG, GeoTIFF, PDS).',
        'Tiling Engine: Sliding window generator extracting 256×256 patches at stride 128 (50% overlap).',
        'Mask Generator: Dynamic Otsu binarization with morphological structuring elements.',
        'Provenance Tracker: XML parser converting global orbital headers into local sub-tile coordinates.',
      ],
      evaluationProtocol: [
        'Input Data: NASA Lunar Reconnaissance Orbiter (LRO) PDS3 and PDS4 orbital strip products.',
        'Validation: Verification of tile boundary continuity and shadow mask quality across thousands of generated patches.',
        'Output: Export to standardized HDF5 datasets with paired image, mask, and metadata tables.',
      ],
      reproducibilityNotes: [
        'Clean command-line interface supporting batch directory processing.',
        'Modular architecture separating I/O, segmentation, and metadata propagation.',
        'Docker-free reproducible environment using standard Conda scientific packages.',
      ],
      todoAssetNotice:
        'TODO: Replace schematic illustrations with actual lunar orbital patch samples, Otsu shadow ground-truth masks, and PDS tiling workflow diagram.',
    },
    skillIds: [
      'computer-vision-segmentation',
      'data-computing-hpc',
      'programming-languages',
      'mathematical-rigor',
    ],
    problemStatement:
      'Raw NASA/ISRO lunar orbital strips are gigapixel-sized, noisy, and bound to global metadata, making them unsuitable for direct training in segmentation or object detection models without standardized tiling, shadow ground-truth masks, and spatial provenance.',
    approachPoints: [
      'Engineered an automated tiling pipeline extracting 256×256 patches with 50% stride.',
      'Formulated automated shadow ground-truth generation via Otsu thresholding and morphological filtering.',
      'Parsed PDS3/PDS4 XML metadata, calculating local bounding coordinates and shadow coverage stats.',
      'Structured processed tiles and masks into reproducible HDF5 datasets for deep learning.',
    ],
    tradeoffsAndDecisions: [
      'Chose 50% spatial overlap (accepting 4× tile count) so crater rims along tile borders remain intact.',
      'Employed morphological filtering after Otsu thresholding to remove sensor speckle noise without eroding real crater shadow boundaries.',
      'Engineered sub-tile coordinate recalculation to guarantee full geospatial provenance for every tile.',
    ],
    evaluationMetrics: [
      {
        name: 'Tiling Completeness',
        specification: '100% strip coverage with 50% overlap',
        rationale: 'Guarantees boundary features are captured centered in neighboring tiles.',
      },
      {
        name: 'Shadow Mask Quality',
        specification: 'Otsu binarization + morphological opening/closing',
        rationale: 'Filters sensor noise while cleanly demarcating geological shadows.',
      },
      {
        name: 'Metadata Provenance',
        specification: 'Per-tile recalculated geospatial offsets & shadow area ratio',
        rationale: 'Preserves scientific lineage back to the original PDS3/PDS4 orbital track.',
      },
    ],
    sheets: [
      {
        id: 'pipeline',
        label: '01 · Overlapping Tiling & Stride',
        subtitle: '256×256 Patches · 50% Overlap',
        highlights: [
          'Tiling engine extracts 256×256 patches with stride 128 to preserve crater rims across boundaries',
          'Compatible with massive multi-gigabyte orbital strips without memory overflow',
          'Calculates per-tile bounding boxes and local pixel offset coordinates',
        ],
        metricLabel: 'Tile Geometry',
        metricValue: '256×256 · 50% Stride',
      },
      {
        id: 'shadow-masking',
        label: '02 · Otsu Shadow Ground Truth',
        subtitle: 'Thresholding & Morphology',
        highlights: [
          'Automatic bimodal threshold calculation tailored to lunar contrast conditions',
          'Morphological filtering eliminates sensor speckle noise while preserving sharp crater shadows',
          'Computes shadow fraction statistics for each patch for filtered dataset curation',
        ],
        metricLabel: 'Supervision',
        metricValue: 'Otsu + Morphology',
      },
      {
        id: 'metadata-hdf5',
        label: '03 · XML Provenance & HDF5',
        subtitle: 'PDS3/PDS4 Header Parsing',
        highlights: [
          'Parses complex orbital XML structures and computes localized geospatial coordinates',
          'Exports paired image, mask, and metadata tables into reproducible HDF5 format',
          'Built under ISRO-funded project at VGNET Lab, IISER Thiruvananthapuram',
        ],
        metricLabel: 'Format',
        metricValue: 'PDS XML → HDF5',
      },
    ],
    githubUrl: 'https://github.com/anandaASURE/MoonKnightCV-Lunar-pds',
    thumbnailUrl: publicAsset('assets/aistudio/image_f8985af7.png'),
    thumbnailAlt: 'MoonKnightCV lunar orbital computer vision pipeline thumbnail',
  },
  {
    id: 'hypergraph-survey',
    index: '03',
    category: 'graph-learning',
    categoryLabel: 'Graph Learning & Algorithmic Survey',
    statusLabel: 'IIT (ISM) Dhanbad · Research Internship',
    title: 'A Survey of Hypergraph Neural Networks: Evolution from Spectral Convolution to Attention',
    subtitle: 'PyTorch, HyperGNN Analysis, Spectral Modularity Bipartition',
    summary:
      'Comprehensive study and analysis of 8 hypergraph neural network models (HGNN, HyperGCN, HCHA, HyperSAGE, HNHN, UniGNN, AllSet, HyperGT) under mentor Prof. Anjan Chowdhury, tracing structural evolution from spectral hypergraph convolution to global attention mechanisms, proposing 3 future research directions extending HyperGT, and implementing hypergraph algorithms in PyTorch.',
    accentTheme: 'red',
    timeframe: 'May – Aug 2026',
    institutionContext: 'IIT (ISM) Dhanbad · Mentor: Prof. Anjan Chowdhury',
    coreContribution:
      'Rigorous comparative analysis of 8 HyperGNN models across expressiveness, computational complexity, and message-passing trade-offs; proposed 3 HyperGT future research directions; implemented hypergraph algorithms.',
    workflowSteps: [
      'Hypergraph Mathematical Formulation',
      'Analysis of 8 HyperGNN Models',
      'Spectral vs. Attention Evolution Mapping',
      'PyTorch Algorithm Implementation',
      '3 Future HyperGT Research Directions',
    ],
    deliverables: [
      'Comprehensive Survey & Comparative Analysis',
      'Structural Evolution Taxonomies (Convolution to Attention)',
      'PyTorch Implementations of Hypergraph Algorithms',
      '3 Proposed Research Directions Extending HyperGT',
      'Spectral Modularity Bipartition Implementation',
    ],
    techStack: [
      'Python',
      'PyTorch',
      'Graph Theory',
      'Linear Algebra',
      'NetworkX',
      'SciPy',
      'NumPy',
    ],
    resumeBullets: [
      'Studied and analyzed 8 hypergraph neural network models (HGNN, HyperGCN, HCHA, HyperSAGE, HNHN, UniGNN, AllSet, and HyperGT).',
      'Traced the structural evolution of hypergraph architectures from spectral convolution to global attention mechanisms.',
      'Proposed 3 future research directions to extend the Hypergraph Transformer (HyperGT) model for project applications.',
      'Implemented complex hypergraph algorithms in PyTorch, earning an outstanding overall performance evaluation.',
      'Implemented Spectral Modularity Bipartition algorithm using modularity matrix calculations and recursive spectral graph clustering.',
    ],
    technicalDetail: {
      narrative: [
        'Standard Graph Neural Networks (GNNs) operate on pairwise edges, inherently limiting their capacity to model group-level relationships, multi-body interactions, and high-order relations without introducing artificial clique expansions that distort graph spectra.',
        'During my research internship at IIT (ISM) Dhanbad under the mentorship of Prof. Anjan Chowdhury, I conducted a deep comparative survey of Hypergraph Neural Networks (HGNNs), systematically analyzing 8 key architectures: HGNN, HyperGCN, HCHA, HyperSAGE, HNHN, UniGNN, AllSet, and HyperGT.',
        'I traced the structural evolution of hypergraph learning along two axes: how node-to-hyperedge and hyperedge-to-node message passing is formalized, and how architectures evolved from rigid spectral Laplacian approximations (HGNN, HyperGCN) to spatial neighborhood aggregation (HyperSAGE, UniGNN), polynomial multiset functions (AllSet), and finally global transformer-style attention mechanisms (HyperGT).',
        'Based on this analysis, I formulated 3 concrete future research directions extending HyperGT: mitigating over-smoothing in deep hypergraph transformers via structural residual connections, incorporating edge-dependent scale inductive biases, and optimizing attention complexity over large, sparse hypergraphs.',
        'In addition to the literature synthesis, I implemented hypergraph algorithms in PyTorch to evaluate execution dynamics, alongside complementary work on Spectral Modularity Bipartition (calculating the modularity matrix B = A - d·dᵀ / 2m and using the leading eigenvector for recursive graph clustering). The internship earned an outstanding overall performance evaluation.',
      ],
      keyDecisions: [
        {
          title: 'Why study hypergraphs over standard pairwise graphs?',
          reasoning:
            'Many scientific and relational domains—such as biological protein complexes, co-authorship networks, and remote sensing pixel groupings—contain genuine multi-node interactions. Decomposing a 5-node group into 10 pairwise edges artificially inflates density and conceals higher-order group properties.',
        },
        {
          title: 'Why trace the evolution from spectral convolution to global attention?',
          reasoning:
            'Early hypergraph models relied on the hypergraph Laplacian, which assumes a fixed, isotropic relation structure and struggles with dynamic or heterogeneous relations. Tracing this shift clarifies where attention solves expressiveness bottlenecks and where it introduces quadratic complexity.',
        },
        {
          title: 'Why connect HyperGNNs with spectral modularity bipartition?',
          reasoning:
            'Spectral graph methods provide the theoretical foundation for both spectral convolutions and community detection. Computing the modularity matrix and its leading eigenvector reinforces the link between discrete graph partitions and continuous embedding spaces.',
        },
      ],
      architecturePoints: [
        'Spectral Convolutions: HGNN (Laplacian-based filtering) and HyperGCN (mediator-based expansion).',
        'Spatial Aggregators: HCHA (hypergraph attention), HyperSAGE (neighborhood sampling), and HNHN (dual node-edge normalization).',
        'Multiset & Transformer Models: UniGNN (unified message passing), AllSet (universal multiset functions), and HyperGT (hypergraph transformer).',
        'Spectral Modularity: Leading eigenvector bipartition on modularity matrix B = A - (d·dᵀ)/2m.',
      ],
      evaluationProtocol: [
        'Comparative Evaluation: Qualitative and mathematical comparison of 8 architectures across message-passing expressiveness, computational complexity, and over-smoothing vulnerability.',
        'Algorithm Validation: PyTorch script verification for hypergraph incidence matrix conversion and message aggregation.',
        'Performance Evaluation: Earned an outstanding overall performance evaluation from faculty mentors.',
      ],
      reproducibilityNotes: [
        'Analysis is grounded in published architectural specifications.',
        'PyTorch code implements incidence matrix representations and hyperedge propagation.',
        'Full survey report and signed IIT (ISM) Dhanbad internship certificate are attached as PDFs.',
      ],
      todoAssetNotice:
        'TODO: Replace schematic illustrations with formal HyperGNN architectural taxonomy chart, message-passing diagrams, and modularity spectral split plots.',
    },
    skillIds: [
      'graph-learning',
      'spectral-graph-theory',
      'ml-frameworks-training',
      'programming-languages',
      'mathematical-rigor',
    ],
    problemStatement:
      'Pairwise graph representations distort multi-body relationships in real-world complex systems. Understanding how 8 distinct hypergraph neural networks balance expressiveness, spectral properties, and scalability is critical for selecting and extending architectures for higher-order relational data.',
    approachPoints: [
      'Studied and evaluated 8 models spanning spectral, spatial, and transformer-based hypergraph learning.',
      'Traced mathematical transitions from hypergraph Laplacian convolutions to global attention.',
      'Formulated 3 future research directions extending HyperGT for real-world project applications.',
      'Implemented complex hypergraph algorithms and spectral modularity bipartition in PyTorch/Python.',
    ],
    tradeoffsAndDecisions: [
      'Focused on mathematical expressiveness vs. quadratic attention complexity in hypergraph transformers.',
      'Compared clique expansion vs. incidence matrix bipartite graph formulations for hyperedge message passing.',
      'Evaluated spectral modularity partitioning as a principled baseline for graph community structure.',
    ],
    evaluationMetrics: [
      {
        name: 'Architectural Analysis Breadth',
        specification: '8 models: HGNN, HyperGCN, HCHA, HyperSAGE, HNHN, UniGNN, AllSet, HyperGT',
        rationale: 'Covers the full progression of hypergraph deep learning literature.',
      },
      {
        name: 'Research Roadmap Synthesis',
        specification: '3 concrete HyperGT extensions targeting over-smoothing and scale bias',
        rationale: 'Provides actionable, prioritized research bets for subsequent experimental projects.',
      },
      {
        name: 'Mentorship Evaluation',
        specification: 'Outstanding overall performance evaluation at IIT (ISM) Dhanbad',
        rationale: 'External validation of research rigor and algorithmic implementation quality.',
      },
    ],
    sheets: [
      {
        id: 'survey-evolution',
        label: '01 · 8-Model Survey & Evolution',
        subtitle: 'From Spectral Convolutions to Global Attention',
        highlights: [
          'Analyzed HGNN, HyperGCN, HCHA, HyperSAGE, HNHN, UniGNN, AllSet, and HyperGT',
          'Traced the paradigm shift from hypergraph Laplacian filtering to attention-based transformers',
          'Examined trade-offs between expressive multiset aggregation and computational scaling',
        ],
        metricLabel: 'Coverage',
        metricValue: '8 HyperGNN Models',
      },
      {
        id: 'hypergt-extensions',
        label: '02 · 3 HyperGT Research Directions',
        subtitle: 'Extending Hypergraph Transformers',
        highlights: [
          'Proposed structural residual connections to counteract over-smoothing in deep hypergraph layers',
          'Formulated edge-dependent scale inductive biases for non-uniform hyperedge sizes',
          'Explored sparse attention mechanisms to overcome quadratic complexity on large hypergraphs',
        ],
        metricLabel: 'Proposals',
        metricValue: '3 Research Bets',
      },
      {
        id: 'spectral-modularity',
        label: '03 · Spectral Modularity Bipartition',
        subtitle: 'Leading Eigenvector Graph Partitioning',
        highlights: [
          'Calculates modularity matrix B = A - (d·dᵀ) / (2m) from graph adjacency and degree vectors',
          'Uses leading eigenvector sign partitioning for recursive community identification',
          'Validated on classic Zachary’s Karate Club benchmark',
        ],
        metricLabel: 'Benchmark',
        metricValue: 'Karate Club Bipartition',
      },
    ],
    paperOrReportUrl: publicAsset('assets/aistudio/Internship_hypergraph_survey_report__1__3d90bc41.pdf'),
    certificateUrl: publicAsset('assets/aistudio/Ananda_Jana_intern_certificate_annotated_4af4136e.pdf'),
    thumbnailUrl: publicAsset('assets/aistudio/image_ba19d8c4.png'),
    thumbnailAlt: 'HyperGraph Deep Learning literature survey and graph visualization thumbnail',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'vgnet-iiser',
    role: 'Student Research Intern',
    organization: 'VGNET Lab, IISER Thiruvananthapuram',
    period: 'Dec 2025 – Mar 2026',
    mentor: 'Dr. Mainak Adhikari',
    projectTitle: 'Moon Data Preprocessing (ISRO-Funded)',
    fundingNotice: 'Supported under an ISRO-Funded Research Grant',
    impactSummary:
      'Engineered an automated preprocessing pipeline for large-scale lunar PDS orbital imagery: 256×256 overlapping tiling, shadow ground-truth mask generation, and XML metadata propagation into reproducible HDF5.',
    bullets: [
      'Developed an automated preprocessing pipeline for large-scale lunar PDS imagery under an ISRO-funded project — tiling, shadow mask generation, and metadata propagation across thousands of tiles (see MoonKnightCV).',
      'Processed and structured high-dimensional remote sensing datasets for downstream deep learning, including normalization, noise reduction, and reproducible HDF5-format pipeline design.',
    ],
    outcomeTag: 'ISRO-Funded Project · Automated Remote Sensing Pipeline',
    skillIds: [
      'computer-vision-segmentation',
      'data-computing-hpc',
      'programming-languages',
      'mathematical-rigor',
    ],
  },
  {
    id: 'iit-dhanbad',
    role: 'Research Intern',
    organization: 'IIT (ISM) Dhanbad',
    period: 'May – Aug 2026',
    mentor: 'Prof. Anjan Chowdhury',
    projectTitle: 'A Survey of Hypergraph Neural Networks',
    impactSummary:
      'Conducted a comprehensive survey and comparative analysis across 8 hypergraph neural network models, traced the evolution from spectral convolution to global attention, proposed 3 HyperGT extensions, and earned an outstanding overall performance evaluation.',
    bullets: [
      'Studied and analyzed 8 hypergraph neural network models (HGNN, HyperGCN, HCHA, HyperSAGE, HNHN, UniGNN, AllSet, and HyperGT).',
      'Traced the structural evolution of hypergraph architectures from spectral convolution to global attention mechanisms.',
      'Proposed 3 future research directions to extend the Hypergraph Transformer (HyperGT) model for project applications.',
      'Implemented complex hypergraph algorithms in PyTorch, earning an outstanding overall performance evaluation.',
    ],
    outcomeTag: '8-Model Survey · 3 HyperGT Directions · Outstanding Evaluation',
    skillIds: [
      'graph-learning',
      'spectral-graph-theory',
      'ml-frameworks-training',
      'programming-languages',
      'mathematical-rigor',
    ],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'ml-generative',
    index: '01',
    title: 'Machine Learning & Generative Modeling',
    description:
      'Deep generative models, spatial residual diffusion, convolutional and recurrent networks, and fair benchmarking.',
    items: [
      'Conditional Residual Diffusion (DDIM Sampler)',
      'Cosine Noise Schedules & v-Prediction Loss',
      'Spatial Residual Uncertainty Quantification',
      'Convolutional (U-Net) & Recurrent (ConvLSTM) Models',
      'Mixed-Precision (float16) & EMA Weight Averaging',
      'Road-Masked Evaluation Protocols (MAE/RMSE/R²)',
    ],
  },
  {
    id: 'cv-remote-sensing',
    index: '02',
    title: 'Computer Vision & Remote Sensing',
    description:
      'High-throughput orbital image preprocessing, ground-truth shadow segmentation, and scientific metadata propagation.',
    items: [
      'Automated Overlapping Tiling (256×256, 50% Overlap)',
      'Otsu Adaptive Thresholding & Shadow Binarization',
      'Morphological Noise Filtering (Opening / Closing)',
      'PDS3/PDS4 XML Header Parsing & Geospatial Offsets',
      'OpenCV, GDAL & scikit-image Processing',
      'High-Dimensional Dataset Structuring into HDF5',
    ],
  },
  {
    id: 'graph-learning-theory',
    index: '03',
    title: 'Graph Learning & Mathematical Foundations',
    description:
      'Higher-order relational learning, hypergraph architectures, spectral graph theory, and mathematical statistics.',
    items: [
      'Hypergraph Neural Networks (HGNN, HyperGCN, HyperGT)',
      'Spectral Convolutions vs. Global Attention Mechanisms',
      'Spectral Modularity Bipartition (Modularity Matrix B)',
      'Probability, Mathematical Statistics & Optimization',
      'Multivariable Calculus, Vector Fields & Fourier Analysis',
      'High-Order Relational & Multiset Modeling (AllSet, UniGNN)',
    ],
  },
  {
    id: 'computing-tools-extra',
    index: '04',
    title: 'Scientific Computing & Extracurriculars',
    description:
      'Languages, numerical computing, storage backends, and extracurricular design & systems engineering interests.',
    items: [
      'Python, C, C++, R Programming',
      'PyTorch, TensorFlow / Keras, Scikit-learn',
      'NumPy, SciPy, Pandas & MySQL Relational DBMS',
      'Git Version Control, Jupyter & Linux Workflows',
      'Colab Crash Recovery & Atomic Dual-Drive Checkpointing',
      'Extracurricular: Systems design, developer tools & product management enthusiast',
    ],
  },
];
