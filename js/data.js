const DATA = {
  projects: [
    {
      title: "SpendSense",
      description: "SpendSense is an MLOps platform that extends Firefly III with automated transaction categorization and spending trend/anomaly detection, covering the full lifecycle from data ingestion through training, canary-gated serving, and continuous feedback-driven retraining on Kubernetes.",
      tags: ["MLOPs"],
      github: "https://github.com/more-piyush/SpendSense",
      featured: true
    },
    {
      title: "Audio Scene State Observer",
      description: "A real-time system that listens to the acoustic environment, classifies it into one of 10 urban scene categories using a trained GMM + HMM pipeline, and automatically applies a scene-appropriate IIR filter to suppress background noise and enhance speech intelligibility.",
      tags: ["ML", "Signal Processing"],
      github: "https://github.com/more-piyush/audio-scene-observer",
      featured: true
    },

    {
      title: "STAMP-RI",
      description: "A deep learning pipeline for Diabetic Retinopathy (DR) grading that addresses CNN texture bias through multi-stage texture manipulation, contrastive learning, and online negative mining. The system learns shape-invariant retinal image representations that generalize across clinical sites and imaging conditions.",
      tags: ["ML"],
      github: "https://github.com/more-piyush/STAMP-RI",
      featured: true
    },

    {
      title: "PGM State Observer",
      description: "A probabilistic state observer for web-automation AI agents, with a full reinforcement-learning benchmark that quantifies the value of belief-based state estimation over raw observation signals. The observer sits between a browser (Playwright) and a decision-making agent, maintaining a Dynamic Bayesian Network (DBN) belief over the latent state of a web page and gating actions until the page is confidently 'READY'.",
      tags: ["ML", "RL", "Agentic-AI"],
      github: "https://github.com/more-piyush/State-Observer",
      featured: true
    },

    {
      title: "Portfolio Website",
      description: "Personal Portfolio Website",
      tags: ["Web"],
      github: "https://github.com/more-piyush/more-piyush.github.io",
      live: "https://more-piyush.github.io",
      featured: true
    },

    
  ],

  blogPosts: [
    {
      slug: "why-intensity-doesnt-work",
      title: "Why Intensity Doesn't Work",
      date: "2026-12-31",
      excerpt: "Intensity driven or process driven: when intensity works, why it can't be sustained, and why intensity driven does not work, from relying on will power and drive to distractions that form their own open loops.",
      tags: ["Productivity", "Notes"],
      category: "Non-Technical"
    },
    {
      slug: "does-low-precision-regularize",
      title: "Does Low Precision Regularize?",
      date: "2026-12-30",
      excerpt: "An exact, multi-seed replication of a mixed-precision fine-tuning result for DistilBERT: the tutorial's 16-bit gain disappears over five seeds, pure bfloat16 rounding throws away small weight updates, and pure float16 fails because of Adam's state, not the weights.",
      tags: ["Deep Learning", "Mixed Precision", "Reproducibility"],
      category: "Technical"
    },
    {
      slug: "lora-grpo-arithmetic-reasoning",
      title: "A 0.96M-Parameter LoRA Adapter for Arithmetic Reasoning",
      date: "2026-12-15",
      excerpt: "Teaching Qwen2.5-0.5B-Instruct integer arithmetic with under a million LoRA parameters: an SFT warm start on the model's own filtered replies, step-by-step formats that fix two-digit products, and GRPO that makes correct replies reliable — 99.67% on validation and 99.29% on Kaggle's private leaderboard.",
      tags: ["LLMs", "Reinforcement Learning", "LoRA"],
      category: "Technical"
    },
    {
      slug: "digital-platforms-built-on-human-needs",
      title: "How Digital Platforms Are Built on Human Needs",
      date: "2026-12-15",
      excerpt: "Pleasure and instant gratification, curiosity, habits, social belonging, novelty, emotional escape, convenience and fear of missing out, and how digital platforms build on each of them.",
      tags: ["Psychology", "Notes"],
      category: "Non-Technical"
    },
    {
      slug: "gan-minimax-gradient-descent-ascent",
      title: "Why Is Training GANs So Difficult? Gradient Descent/Ascent on Two Minimax Games",
      date: "2026-12-04",
      excerpt: "Simultaneous gradient descent/ascent on f = 4x² − 4y² and g = xy: one converges only for step sizes below 1/4, the other spirals away from its saddle point for every step size — and why that rotation makes training two networks in opposition harder than training one.",
      tags: ["Deep Learning", "GANs", "Optimization"],
      category: "Technical"
    },
    {
      slug: "clip-flickr8k-vision-language",
      title: "Training Small CLIP Models on Flickr8k: Does Scale Help?",
      date: "2026-12-04",
      excerpt: "Three CLIP models, from ResNet-18 + DistilBERT to ResNet-50 + RoBERTa-base, trained with the same contrastive recipe on Flickr8k — retrieval improves with scale, zero-shot classification does not, and fine-attribute prompts stay hard.",
      tags: ["Deep Learning", "Vision-Language", "PyTorch"],
      category: "Technical"
    },
    {
      slug: "lora-sft-arithmetic-qwen",
      title: "Does Fine-Tuning Teach an LLM Arithmetic, or How to Express It?",
      date: "2026-12-04",
      excerpt: "LoRA supervised fine-tuning of Qwen2.5-0.5B on (a + b) · c problems with 0.109% of its parameters: accuracy goes from 0% to 99–100%, but a 3-shot prompt on the frozen model already reaches 98% — SFT mostly teaches the output format.",
      tags: ["LLMs", "LoRA", "Fine-Tuning"],
      category: "Technical"
    },
    {
      slug: "cifar10-resnet-under-5m",
      title: "A 4.84M-Parameter ResNet for CIFAR-10",
      date: "2026-11-12",
      excerpt: "Fitting a CIFAR-10 classifier under 5 million parameters: a pre-activation Wide ResNet distilled from larger teachers for 3,200 epochs reaches 98.22% on the CIFAR-10 test set — and what architecture, training length, teachers and careful measurement each contributed.",
      tags: ["Deep Learning", "Computer Vision", "PyTorch"],
      category: "Technical"
    },
    {
      slug: "cortisol-energy-state-estimation",
      title: "Estimating a Hidden Energy State from Cortisol Pulses",
      date: "2026-11-12",
      excerpt: "Tracking a hidden energy state from cortisol secretory pulses and continuous signals with Expectation-Maximization state-space filters — how the filter works, what pulse amplitudes and continuous features add, why it can fail to converge or overfit, and how to identify which filter produced a given state.",
      tags: ["Signal Processing", "Biomedical", "MATLAB"],
      category: "Technical"
    },
    {
      slug: "tinygpt-tinystories",
      title: "Training a TinyGPT on TinyStories",
      date: "2026-10-25",
      excerpt: "Training a 13.9M-parameter decoder-only transformer from scratch on 25 million TinyStories tokens — the model, a one-batch overfitting check, the training run, and how its generated stories change from random fragments to readable text.",
      tags: ["Deep Learning", "Transformers", "PyTorch"],
      category: "Technical"
    },
    {
      slug: "vision-transformers-fashionmnist",
      title: "Vision Transformers on FashionMNIST",
      date: "2026-10-25",
      excerpt: "Why self-attention can be computed in linear time, how a Vision Transformer turns an image into tokens, and what 18 ViTs varying patch size, depth and heads reveal on FashionMNIST.",
      tags: ["Deep Learning", "Transformers", "PyTorch"],
      category: "Technical"
    },
    {
      slug: "cortisol-deconvolution",
      title: "Deconvolution of Cortisol Measurements",
      date: "2026-10-21",
      excerpt: "Recovering hidden cortisol secretory pulses and the infusion and clearance rates from noisy 24-hour serum cortisol data — pre-processing, a two-compartment model solved with coordinate descent and FOCUSS+/GCV-FOCUSS+, results and validation across ten subjects, and the problems faced.",
      tags: ["Signal Processing", "Biomedical", "MATLAB"],
      category: "Technical"
    },
    {
      slug: "dsp-second-order-resonator",
      title: "Second-Order Resonators: Poles, Impulse Response, and Decay",
      date: "2026-10-15",
      excerpt: "From first-order difference equations to a second-order system whose pole radius and angle shape its impulse response — deriving the filter coefficients, setting the decay time, and implementing the resonator in Python.",
      tags: ["DSP", "Python", "Audio"],
      category: "Technical"
    },
    {
      slug: "dsp-gain-clipping-overflow",
      title: "Gain, Clipping, and Overflow in a Recursive Filter",
      date: "2026-10-15",
      excerpt: "What happens when a recursive filter's output gain is set too high for 16-bit audio, how clipping prevents the struct.pack overflow, and what clipping does to the sound.",
      tags: ["DSP", "Python", "Audio"],
      category: "Technical"
    },
    {
      slug: "neural-networks-expressivity-gradients-structure",
      title: "Expressivity, Gradients, and the Structure of Neural Networks",
      date: "2026-09-25",
      excerpt: "Working through the expressivity of neural networks, the softmax / cross-entropy gradient, and a FashionMNIST experiment on how nonlinearity and initialization shape what a network can learn.",
      tags: ["Deep Learning", "Neural Networks", "PyTorch"],
      category: "Technical"
    },
    {
      slug: "real-time-audio-playback-dsp",
      title: "Real-Time Audio Playback in Python",
      date: "2026-09-10",
      excerpt: "Two real-time audio programs built with Python, PyAudio and TkInter — adjusting playback speed via interpolation/sampling with anti-aliasing, and selecting a looping playback clip.",
      tags: ["DSP", "Python", "Audio"],
      category: "Technical"
    },
    {
      slug: "probability-and-stochastic-processes",
      title: "Probability and Stochastic Processes",
      date: "2026-09-04",
      excerpt: "Notes from ECE-GY 6303 — set theory, the axioms of probability, conditional probability and Bayes, random variables, distributions, and expectation, with snippets from the written notes.",
      tags: ["Probability", "Notes", "Math"],
      category: "Technical"
    },
    {
      slug: "factor-graphs-nonlinear-least-squares",
      title: "Factor Graphs and Nonlinear Least Squares",
      date: "2026-09-04",
      excerpt: "Notes on the mathematics behind factor graphs — MAP inference as a nonlinear least squares problem, whitening, direct linear solvers (Cholesky and QR), and nonlinear optimization with Gauss-Newton, Levenberg-Marquardt, and Powell's Dogleg.",
      tags: ["AI/ML", "Optimization", "Research"],
      category: "Technical"
    },
    {
      slug: "marginal-likelihood-and-model-selection",
      title: "Marginal Likelihood and Model Selection",
      date: "2026-09-04",
      excerpt: "Notes on the marginal likelihood, Occam's razor, and why the marginal likelihood is not always aligned with model selection and generalization — including hyperparameter learning, its pitfalls, and the conditional marginal likelihood.",
      tags: ["AI/ML", "Bayesian", "Research"],
      category: "Technical"
    },
    {
      slug: "contrastive-learning-medical-imaging",
      title: "Contrastive Learning for Medical Imaging",
      date: "2026-09-03",
      excerpt: "Notes on two papers using contrastive learning for medical visual representation — CL-based pretraining with neutral style transfer for diabetic retinopathy, and MLIP's divergence encoder with knowledge-guided contrastive learning.",
      tags: ["AI/ML", "Medical Imaging", "Research"],
      category: "Technical"
    },
    {
      slug: "zero-shot-task-transfer",
      title: "Zero-Shot Task Transfer",
      date: "2026-09-03",
      excerpt: "Notes on TTNet — a meta-learning algorithm that regresses model parameters for zero-shot tasks with no ground truth, by learning from the parameters of known tasks and the correlation between them.",
      tags: ["AI/ML", "Meta-Learning", "Research"],
      category: "Technical"
    },
    {
      slug: "deep-omni-supervised-learning-rib-fracture-detection",
      title: "Deep Omni-Supervised Learning for Rib Fracture Detection",
      date: "2026-09-03",
      excerpt: "Notes on ORF-Netv2 — an omni-supervised object detection network that unifies fully-labeled, weakly-labeled, and unlabeled data for rib fracture detection, using a co-training based dynamic label assignment strategy.",
      tags: ["AI/ML", "Medical Imaging", "Research"],
      category: "Technical"
    },
    {
      slug: "llms-for-asr-systems",
      title: "LLMs for ASR Systems",
      date: "2026-09-03",
      excerpt: "Notes on three papers exploring how Large Language Models can be integrated into Automatic Speech Recognition systems — from in-context error correction to prompting LLMs with audio embeddings and noise-robust generative error correction.",
      tags: ["AI/ML", "ASR", "Research"],
      category: "Technical"
    },
    {
      slug: "notes-on-evolutionary-psychology",
      title: "Notes on Evolutionary Psychology",
      date: "2026-08-28",
      excerpt: "Notes on the four key questions that organize evolutionary psychology — and how the field ties together findings from across the sciences of the mind.",
      tags: ["Psychology", "Notes"],
      category: "Non-Technical"
    },
    {
      slug: "knowledge-execution-loop",
      title: "The Knowledge–Execution Loop",
      date: "2026-08-27",
      excerpt: "Knowledge only becomes valuable when it turns into execution — on putting your work out, building ordinary habits over an extraordinary number of times, and engineering your luck.",
      tags: ["Growth", "Reflection"],
      category: "Non-Technical"
    },
    {
      slug: "explainable-ai-xai-what-why-how",
      title: "Explainable AI (XAI): What It Is, Why It Matters, and How It Works",
      date: "2026-05-29",
      excerpt: "A deep dive into Explainable AI — the concepts, taxonomy, and challenges behind making AI models transparent and trustworthy.",
      tags: ["AI/ML", "Research"],
      category: "Technical"
    },
    {
      slug: "true-leadership",
      title: "True Leadership",
      date: "2026-08-07",
      excerpt: "On trust and accountability — the four things real leaders do: share the credit and absorb the pressure.",
      tags: ["Leadership", "Reflection"],
      category: "Non-Technical"
    },
    {
      slug: "strategy-vs-tactics",
      title: "Strategy vs. Tactics",
      date: "2026-08-03",
      excerpt: "On the difference between strategy and tactics — and why you need both to actually reach your goals.",
      tags: ["Strategy", "Reflection"],
      category: "Non-Technical"
    },
    {
      slug: "silence-has-a-voice",
      title: "Silence Has a Voice",
      date: "2026-08-03",
      excerpt: "A poem on solitude, stillness, and the quiet peace of self-reflection.",
      tags: ["Poetry"],
      category: "Creative Writing"
    },
    {
      slug: "life-is-strange",
      title: "Life is Strange!",
      date: "2026-07-03",
      excerpt: "A poem on pursuit, presence, and the quiet marks that define us.",
      tags: ["Poetry"],
      category: "Creative Writing"
    }
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "Matlab"]
    },
    {
      category: "Frameworks",
      items: ["Data Warehousing", "PySpark", "OpenCV" , "Tensorflow" , "PyTorch" , "Keras" , "NLTK" ]
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "VS Code", "Linux", "Docker"]
    },
    {
      category: "Libraries",
      items: [" Numpy", "Pandas", "Matplotlib", "Seaborn" , "Scikit Learn"]
    }
  ],

  experience: [
    {
      title: "Research Intern",
      company: "New York University",
      date: "Jun 2026 - Present",
      description:
                    "<ul>" +
                    "<li>Conducted advanced research in Aerial LiDAR Point Clouds, under Prof. Debra Laefer, NYU CUSP and Prof. Kevin Mcilhany, USNA.</li>" +
                    "<li>Engineered an end-to-end LiDAR point-cloud processing pipeline, handling 1M+ points via multi-scale spacial partitioning, sparse block-adjacency graph, and reordering for efficient computation at scale.</li>" +
                    "<li>Designed an unsupervised geometric analysis layer applying graph signal processing for object segmentation, edge detection without labelled data.</li>" +
                    "</ul>"
    },
    {
      title: "Research Intern",
      company: "Monash University",
      date: "Jul 2024 - Sept 2025",
      description:
                    "<ul>" +
                    "<li>Leading research on incremental learning and continual learning under Prof. Arghya Pal, developing models for efficient compression and recurrence generation in time series and sequential data.</li>" +
                    "<li>Designing learning frameworks to improve local performance and mitigate forgetting in sequential data processing. </li>" +
                    "<li>Contributing to the development of codebook-based approaches for quick searches and efficient data compression, optimizing performance in input-dependent tasks.</li>" +
                    "</ul>"
    },
    {
      title: "Research Intern",
      company: "IIT Patna",
      date: "May 2024 - July 2025",
      description:
                    "<ul>" +
                    "<li>Collaborating on advanced research in Self-Supervised Contrastive Learning under Prof. Maheshkumar Kolekar to enhance representation learning for deep learning models.</li>" +
                    "<li>Designing models to address shape bias by manipulating low-level texture representation while preserving semantic content for improved generalization. </li>" +
                    "<li>Implemented and optimized these projects on Linux-based High-Performance Computing (HPC) clusters, leveraging parallelization and distributed training for large-scale experimentation. </li>" +
                    "</ul>"
    },
    {
      title: "Research Intern",
      company: "IIT Delhi",
      date: "Feb 2025 - May 2025",
      description:
                    "<ul>" +
                    "<li>Conducted advanced research in Computer Vision, focusing on Federated Semi-Supervised Learning, Multimodal Self Supervised Learning, and the integration of Robotics with Gaussian Splatting. </li>" +
                    "<li>Analyzed model generalization under out-of-distribution conditions (COCO-O, MAUD) and evaluated robotic manipulation performance with noisy, incomplete data.  </li>" +
                    "<li>Enhancing model performance for better transferability by focusing on semantic consistency and optimizing learning outcomes in complex deep learning systems. </li>" +
                    "</ul>"
    },
  ],

  education: [
    {
      title: "Masters in Electrical Engineering",
      company: "New York University",
      date: "2025 - 2027",
      description: "<ul>" +
                   "<li>Coursework:</li>" +
                   "<li>Fall 2025: Machine Learning, Real-Time Embedded System, Digital Signal Processing</li>"+
                   "<li>Spring 2026: Machine Learning Operations, Digital Signal Processing Laboratory, Probability and Stochastic Processes</li>" +
                   "</ul>"
    },

    {
      title: "Bachelor of Engineering, Electronics and Telecommunication" +
             "<br>Honors in Artificial Intelligence and Machine Learning</br>",
      company: "SCTR's Pune Institute of Compute Technology" + "</ul>",
      date: "2021 — 2025",
      description: ""
    }
  ]
};

