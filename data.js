// Academic homepage content. Paper thumbnails are stored in assets/papers/.
window.SITE_DATA = {
  "advisorPages": {
    "Dongbin Zhao": "https://people.ucas.ac.cn/~zhaodongbin?language=en",
    "Qiang Yu": "https://tns-yuq.github.io/",
    "Haitao Li": "https://come.tju.edu.cn/info/1624/7038.htm"
  },
  "profile": {
    "name": "Shengqian Chen",
    "selfAuthorName": "Shengqian Chen",
    "affiliation": "Institute of Automation, Chinese Academy of Sciences (CASIA)",
    "location": "Beijing, China",
    "avatar": "assets/shengqian-chen.jpg",
    "motto": "知者行之使，行者知之成。",
    "bio": [
      {
        "text": "I am a PhD student at CASIA, where I am fortunate to be advised by Prof. Dongbin Zhao. My recent work uses reinforcement learning to teach robots to move over uneven terrain and manipulate objects with dexterous hands."
      },
      {
        "text": "I earned my bachelor’s degree in Computer Science and Technology from Tianjin University in 2026. Prof. Qiang Yu and Prof. Haitao Li advised my undergraduate research."
      },
      {
        "boldLead": "My life’s goal is to achieve true intelligence.",
        "text": "I want to understand how humans and other living organisms learn, reason, and adapt so I can build AI systems that do the same."
      },
      {
        "boldLead": "If you share this goal, I’d love to work with you, whatever your field.",
        "text": "I have no preference about authorship order. What matters to me is what we can learn from each other and whether we can make a breakthrough together on a fundamental problem."
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "value": "ShengqianChen",
        "icon": "assets/icons/github.svg",
        "url": "https://github.com/ShengqianChen"
      },
      {
        "label": "WeChat",
        "value": "Lelucermaire",
        "icon": "assets/icons/wechat.svg",
        "qrImage": "assets/wechat-qr.png"
      },
      {
        "label": "Email",
        "value": "Chen_Sq8917@163.com",
        "icon": "assets/icons/envelope-fill.svg",
        "url": "mailto:Chen_Sq8917@163.com"
      },
      {
        "label": "Phone",
        "value": "+86 133 2977 0933",
        "icon": "assets/icons/telephone-fill.svg",
        "url": "tel:+8613329770933"
      }
    ]
  },
  "news": [
    {
      "date": "2026.12",
      "tag": "AAAI 2027",
      "boldLead": "TrustLoco was accepted to AAAI 2027.",
      "text": "I see TrustLoco as a step toward an artificial cerebellum for robots. Inspired by how people weigh sensory cues by reliability, we trained a single policy to use depth measurements it can trust and fall back on proprioception when vision fails. On the Unitree Go2-W, it achieved a state-of-the-art combination of agility and robustness in quadrupedal parkour."
    },
    {
      "date": "2026.09",
      "text": "I joined the direct-entry PhD program at CASIA under the supervision of Prof. Dongbin Zhao."
    }
  ],
  "publicationsNote": "* Equal contribution · † Corresponding author · ‡ Project leader",
  "publications": [
    {
      "id": "trustloco",
      "featured": true,
      "badge": "AAAI 2027",
      "venue": "AAAI Conference on Artificial Intelligence (AAAI), 2027.",
      "title": "TrustLoco: Robust Quadrupedal Parkour via Trust-Aware Vision-Proprioception Fusion",
      "authors": [
        "Shengqian Chen*‡",
        "Zijie Zhao*",
        "Jifan Liu*",
        "Xiaoxu Wang",
        "En Wang",
        "Zhonghong Ye",
        "Yuanheng Zhu†",
        "Dongbin Zhao†",
        "Guoxiong Wu",
        "Chenfei Wang",
        "Yifei Zhan"
      ],
      "tldr": "TrustLoco trains a single parkour policy to exploit reliable depth regions under partial visual corruption and fall back to proprioception when vision becomes unusable.",
      "thumbnail": "assets/papers/trustloco-framework.png",
      "links": {
        "paper": "https://arxiv.org/abs/2612.23745",
        "project": "https://shengqianchen.github.io/TrustLoco/",
        "code": "https://github.com/ShengqianChen/TrustLoco"
      },
      "bibtex": "@inproceedings{chen2027trustloco,\n  title     = {{TrustLoco}: Robust Quadrupedal Parkour via Trust-Aware Vision-Proprioception Fusion},\n  author    = {Chen, Shengqian and Zhao, Zijie and Liu, Jifan and Wang, Xiaoxu and Wang, En and Ye, Zhonghong and Zhu, Yuanheng and Zhao, Dongbin and Wu, Guoxiong and Wang, Chenfei and Zhan, Yifei},\n  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},\n  year      = {2027},\n  eprint    = {2612.23745},\n  archivePrefix = {arXiv},\n  primaryClass = {cs.RO},\n  url       = {https://arxiv.org/abs/2612.23745}\n}"
    },
    {
      "badge": "RA-L",
      "status": "Submitted",
      "title": "SuperDexGen: Generating Dexterous Manipulation Demonstrations from Egocentric Human Videos via Hand-Object Tracking and Contact-Guided Curriculum Learning",
      "venue": "Submitted to IEEE Robotics and Automation Letters (RA-L).",
      "tldr": "A π₀.₅ policy fine-tuned on SuperDexGen demonstrations achieved a **36.88% zero-shot success rate** across eight dexterous manipulation tasks on a real robot.",
      "authors": [
        "Yixuan Li",
        "Huangrui Li",
        "Yongxin Liang",
        "Yuhui Chen",
        "Shengqian Chen",
        "Ziheng Wang",
        "Jian Su",
        "Haoran Li†",
        "Dongbin Zhao†"
      ],
      "thumbnail": "assets/papers/superdexgen-arxiv.png",
      "links": {
        "paper": "https://arxiv.org/abs/2612.22349",
        "project": "https://superdexgen-project.pages.dev/"
      },
      "bibtex": "@misc{li2026superdexgen,\n  title = {{SuperDexGen}: Generating Dexterous Manipulation Demonstrations from Egocentric Human Videos via Hand-Object Tracking and Contact-Guided Curriculum Learning},\n  author = {Li, Yixuan and Li, Huangrui and Liang, Yongxin and Chen, Yuhui and Chen, Shengqian and Wang, Ziheng and Su, Jian and Li, Haoran and Zhao, Dongbin},\n  year = {2026},\n  eprint = {2612.22349},\n  archivePrefix = {arXiv},\n  primaryClass = {cs.RO},\n  url = {https://arxiv.org/abs/2612.22349}\n}"
    },
    {
      "featured": false,
      "badge": "ICLR 2026",
      "venue": "International Conference on Learning Representations (ICLR), 2026.",
      "status": "",
      "title": "Empowering Multi-Robot Cooperation via Sequential World Models",
      "authors": [
        "Zijie Zhao",
        "Honglei Guo",
        "Shengqian Chen",
        "Kaixuan Xu",
        "Bo Jiang",
        "Yuanheng Zhu",
        "Dongbin Zhao"
      ],
      "tldr": "SeqWM decomposes joint dynamics into sequential agent-wise models, enabling the emergence of advanced cooperative behaviors and achieving successful deployment on physical robot systems.",
      "thumbnail": "assets/papers/seqwm.png",
      "links": {
        "paper": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/16415eed5a0a121bfce79924db05d3fe-Abstract-Conference.html",
        "code": "https://github.com/zhaozijie2022/seqwm",
        "project": "https://zhaozijie2022.github.io/seqwm/"
      },
      "bibtex": "@inproceedings{zhao2026seqwm,\n  title = {Empowering Multi-Robot Cooperation via Sequential World Models},\n  author = {Zhao, Zijie and Guo, Honglei and Chen, Shengqian and Xu, Kaixuan and Jiang, Bo and Zhu, Yuanheng and Zhao, Dongbin},\n  booktitle = {International Conference on Learning Representations},\n  year = {2026}\n}"
    },
    {
      "featured": false,
      "badge": "ICLR 2027",
      "status": "Submitted",
      "venue": "Submitted to the International Conference on Learning Representations (ICLR), 2027.",
      "title": "LocoWM: High-Precision Locomotion through World-Model-Guided Residual Adaptation",
      "authors": [
        "Zijie Zhao*",
        "Shengqian Chen*",
        "Xiaoxu Wang",
        "Han Jiang",
        "Yuanheng Zhu",
        "Dongbin Zhao"
      ],
      "tldr": "We introduce LocoWM, which uses an action-conditioned world model to turn reactive residual control into preactive control for precise robot locomotion.",
      "thumbnail": "assets/papers/locowm.png",
      "links": {
        "paper": "https://arxiv.org/abs/2609.39179",
        "code": "https://github.com/zhaozijie2022/locowm",
        "project": "https://zhaozijie2022.github.io/locowm/"
      },
      "bibtex": ""
    }
  ],
  "awards": [
    {
      "year": "2026",
      "title": "Outstanding Graduate",
      "org": "Tianjin University"
    },
    {
      "year": "2022–26",
      "title": "Merit Student and Outstanding Student Leader",
      "org": "Tianjin University"
    },
    {
      "year": "2023",
      "badge": "Silver ×4",
      "medal": "silver",
      "title": "CCPC / ICPC contests",
      "org": "Harbin, Qinhuangdao, Hangzhou and Shenyang"
    },
    {
      "year": "2023",
      "badge": "Bronze",
      "medal": "bronze",
      "title": "ICPC Asia Regional Final"
    }
  ],
  "projects": [
    {
      "name": "TrustLoco",
      "publicationId": "trustloco",
      "tag": "AAAI 2027",
      "description": "During my internship at Li Auto, I developed and tested TrustLoco on the Unitree Go2-W. With partially degraded vision, the robot climbed a 0.8 m platform and cleared a 0.9 m gap. We also tested the policy on a continuous outdoor route of about 500 m."
    },
    {
      "name": "DreamWaQ for Unitree Go2-W",
      "tag": "★ 142 on GitHub",
      "links": {
        "code": "https://github.com/ShengqianChen/DreamWaQ_Go2W",
        "demos": "https://github.com/ShengqianChen/DreamWaQ_Go2W#-real-robot-demos"
      },
      "description": "From March to July 2025, I trained a locomotion policy in Isaac Gym, transferred it across simulators, and deployed it on the Go2-W. To my knowledge, this was among the first open-source projects on GitHub to demonstrate learned locomotion across varied terrain on a physical wheeled quadruped."
    },
    {
      "name": "Multimodal Whole-Body Control for Humanoids",
      "tag": "Li Auto",
      "description": "I helped lead the proposal for this Li Auto project and defined its technical scope, milestones, performance metrics, and acceptance criteria."
    },
    {
      "name": "Agile Locomotion and Multimodal Decision-Making",
      "tag": "NSFC",
      "description": "I helped lead the successful proposal to the National Natural Science Foundation of China. The project studies how autonomous robots combine sensory information to coordinate decisions and move through unstructured environments."
    }
  ],
  "misc": [
    {
      "logo": "assets/institutions/casia.png",
      "institution": "Institute of Automation, Chinese Academy of Sciences",
      "dates": "Sep 2026 – Present",
      "text": "PhD Student (Direct Entry)",
      "advisor": "Prof. Dongbin Zhao"
    },
    {
      "logo": "assets/institutions/li.png",
      "institution": "Li Auto",
      "dates": "Jun 2026 – Nov 2026",
      "text": "Algorithm Research Intern, Robotics Department"
    },
    {
      "logo": "assets/institutions/tju.png",
      "institution": "Tianjin University",
      "dates": "Sep 2022 – Jul 2026",
      "text": "Bachelor’s degree in Computer Science and Technology",
      "advisor": "Prof. Qiang Yu and Prof. Haitao Li"
    }
  ],
  "footer": {
    "left": "© 2026 Shengqian Chen · CASIA",
    "right": ""
  }
};
