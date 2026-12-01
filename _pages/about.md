---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<section class="profile-intro" markdown="1">
<h1 id="about-me" data-i18n="aboutTitle">About Me</h1>

<div class="profile-intro__eyebrow" data-i18n="profileEyebrow">LLM Agents · Agent Safety · Generative Vision</div>

<p data-i18n-html="profileIntroOne">I am a <strong>fourth-year undergraduate student majoring in Software Engineering</strong> at the <strong>School of Computer and Information Science, Southwest University</strong>. My research focuses on <strong>LLM agents</strong>, <strong>agent safety</strong>, and <strong>generative vision</strong>. I am interested in how agents reason, collaborate, and interact, and how to evaluate and improve the safety and reliability of these systems. I explore generative models for visual content creation.</p>

<p data-i18n-html="profileIntroTwo">I am currently supervised by <strong>Prof. Xianfeng Han</strong> (<a href="https://scholar.google.com/citations?user=4FaCTFgAAAAJ&amp;hl=en" target="_blank">Google Scholar</a>). I am also a <strong>research intern at The Chinese University of Hong Kong, Shenzhen</strong>, in the group led by <strong>Prof. Haizhou Li (IEEE Fellow)</strong> (<a href="https://scholar.google.com/citations?user=z8_x7C8AAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Google Scholar</a>). My internship research is guided by <strong>Dr. Xueyi Zhang</strong> (<a href="https://scholar.google.com/citations?user=-hFq7VAAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Google Scholar</a>), a <strong>Postdoctoral Research Fellow at the National University of Singapore (NUS)</strong>. I am actively seeking opportunities for <strong>MPhil programs starting in Fall 2027</strong>. Please feel free to contact me directly via email.</p>

<div class="profile-intro__tags">
  <span data-i18n="tagIntern">Research Intern @ CUHK-Shenzhen</span>
  <span data-i18n="tagMphil">MPhil Fall 2027</span>
  <span data-i18n="tagSwu">Southwest University</span>
</div>
</section>

<h1 id="publications" data-i18n="publicationsTitle">Publications</h1>

<div class="paper-box">
  <div class="paper-box-image paper-box-image--diagram">
    <div class="badge">AAAI 2027</div>
    <a href="https://openreview.net/forum?id=lL46BAsdui">
      <img src="images/geopano.png" width="1526" height="850" alt="GeoPano framework: spherical latent geometry alignment, cube-view supervision, and preference refinement for panorama generation" loading="lazy">
    </a>
  </div>
  <div class="paper-box-text" markdown="1">

### [GeoPano: Geometry-Aware Diffusion for Text to 360-degree Panoramas](https://openreview.net/forum?id=lL46BAsdui)

**Ziwen Li**, Xian-Feng Han, Chengwei Zhang, Sihan Gao, Siqi Cai.

<p data-i18n="aaai2027Venue">AAAI Conference on Artificial Intelligence · 2027 · Accepted</p>

<div class="paper-links">
  <a href="https://openreview.net/forum?id=lL46BAsdui">OpenReview</a>
  <a href="https://openreview.net/pdf?id=lL46BAsdui">PDF</a>
</div>

<p data-i18n="geopanoSummary">We introduce GeoPano, a geometry-aware diffusion framework for text-to-panorama generation. Spherical latent alignment, cube-view supervision, and preference refinement improve geometric consistency, boundary continuity, and visual quality.</p>

  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image paper-box-image--diagram">
    <div class="badge">AAAI 2027</div>
    <a href="https://openreview.net/forum?id=ypRKD4IGpX">
      <img src="images/recast.png" width="1596" height="716" alt="RECAST framework: evidence support tracking, memory-view reconstruction, and versioned write checks for source-level unlearning" loading="lazy">
    </a>
  </div>
  <div class="paper-box-text" markdown="1">

### [One Source, Many Traces: Source-Level Unlearning for Evolving LLM Agent Memory](https://openreview.net/forum?id=ypRKD4IGpX)

**Ziwen Li**\*, Guo Chen\*, Xueyi Zhang, Yibo Liu, HouZe Zhou, Xian-Feng Han, Jinlin Guo, Chen Feng, Jincai Huang.

<p data-i18n="equalContribution">* Equal contribution.</p>
<p data-i18n="aaai2027Venue">AAAI Conference on Artificial Intelligence · 2027 · Accepted</p>

<div class="paper-links">
  <a href="https://openreview.net/forum?id=ypRKD4IGpX">OpenReview</a>
  <a href="https://openreview.net/pdf?id=ypRKD4IGpX">PDF</a>
</div>

<p data-i18n="recastSummary">We introduce RECAST for source-level unlearning in evolving LLM agent memory. It tracks evidence dependencies, repairs derived memory views, and blocks stale writes to remove a revoked source's influence while preserving knowledge supported by independent sources.</p>

  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image paper-box-image--diagram">
    <div class="badge">Under ARR</div>
    <a href="https://arxiv.org/abs/2610.19863">
      <img src="images/exam.png" alt="EXAM framework: extremist agent modeling, injection strategies, and four social simulation scenarios" width="2012" height="898" loading="lazy">
    </a>
  </div>
  <div class="paper-box-text" markdown="1">

### [When Extremists Enter LLM Societies: Investigating Extreme Behavior in Multi-Agent Systems](https://arxiv.org/abs/2610.19863)

Guo Chen, Huaijin Xie, **Ziwen Li**, Reed Li, Yu Lu, Haibo Shi, Bingbing Xu, Junjie Huang.

<p data-i18n="preprintVenue">arXiv preprint · 2026</p>

<div class="paper-links">
  <a href="https://arxiv.org/abs/2610.19863">arXiv</a>
  <a href="https://arxiv.org/pdf/2610.19863">PDF</a>
</div>

<p data-i18n="examSummary">We introduce EXAM, a configurable framework for modeling and injecting extremist agents into LLM-based societies, and study their effects across four social simulation scenarios.</p>

  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image paper-box-image--diagram">
    <div class="badge">Under WWW</div>
    <a href="https://arxiv.org/abs/2608.08605">
      <img src="images/forestbench.png" alt="ForestBench framework: task selection, collaboration graph construction, and reference-forest evaluation" width="2196" height="1118" loading="lazy">
    </a>
  </div>
  <div class="paper-box-text" markdown="1">

### [ForestBench: A Unified Graph Framework for Evaluating Multi-Agent Collaboration](https://arxiv.org/abs/2608.08605)

Guo Chen, **Ziwen Li**, Reed Li, Yu Lu, Haibo Shi, Bingbing Xu, Junjie Huang.

<p data-i18n="preprintVenue">arXiv preprint · 2026</p>

<div class="paper-links">
  <a href="https://arxiv.org/abs/2608.08605">arXiv</a>
  <a href="https://arxiv.org/pdf/2608.08605">PDF</a>
</div>

<p data-i18n="forestbenchSummary">We introduce ForestBench, a unified collaboration-graph benchmark with 844 queries from seven public datasets. It evaluates multi-agent collaboration against verified reference forests without additional LLM inference.</p>

  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div class="badge">WISA</div>
    <img src="images/ACL.png" alt="NGM-RAG paper thumbnail">
  </div>
  <div class="paper-box-text" markdown="1">

### [NGM-RAG: Neural Graph Matching based Retrieval-Augmented Generation](https://github.com/Ziwen-Lii)

Guo Chen, **Ziwen Li**, Maolin Zheng, Qi Cao, Junjie Huang, Tao Jia.

<div class="paper-links">
  <a href="/pdf/ACL.pdf" data-i18n="projectLink">Project</a>
  <strong><span class="show_paper_citations" data="YOUR_GOOGLE_SCHOLAR_CITATION_KEY"></span></strong>
</div>

<p data-i18n="paperSummary">We propose NGM-RAG, a unified graph-based RAG framework that adaptively identifies key nodes and relations. It outperforms existing RAG methods on multi-hop QA and long-context summarization with lower retrieval and inference costs.</p>

  </div>
</div>

<section class="home-section manuscripts" markdown="1">
<div class="section-label" data-i18n="manuscriptLabel">In Progress</div>

<h1 id="manuscripts" data-i18n="manuscriptsTitle">Manuscripts Under Review</h1>

<div class="manuscript-list">
  <div class="manuscript-item">
    <div>
      <strong>OpenClaw Safety</strong>
      <span data-i18n="reviewAaaiTwo">WWW 2027 · Under Review</span>
    </div>
  </div>
</div>
</section>

<span class='anchor' id='honors'></span>

<h1 data-i18n="honorsTitle">Honors and Awards</h1>

<ul class="timeline-list">
  <li data-i18n-html="honorEmnlpReviewer"><span>2026</span> EMNLP 2027 Great Reviewer.</li>
  <li data-i18n-html="honorOne"><span>2026</span> National First Prize, Chinese Collegiate Computing Design Competition, China.</li>
  <li data-i18n-html="honorTwo"><span>2026</span> Provincial-Level Project, Chongqing Municipal Undergraduate Innovation and Entrepreneurship Training Program, China.</li>
  <li data-i18n-html="honorThree"><span>2025</span> Provincial First Prize, National Undergraduate Mathematical Contest in Modeling, China.</li>
  <li data-i18n-html="honorFour"><span>2025</span> Honorable Mention, Mathematical Contest in Modeling / Interdisciplinary Contest in Modeling, International.</li>
  <li data-i18n-html="honorFive"><span>2025</span> Finalist, Certified Cup International Mathematical Modeling Competition, China.</li>
  <li data-i18n-html="honorSix"><span>2025</span> Second-Class Scholarship, Southwest University.</li>
  <li data-i18n-html="honorSeven"><span>2024</span> Third-Class Scholarship, Southwest University.</li>
</ul>

<span class='anchor' id='experience'></span>

<h1 data-i18n="experienceTitle">Education and Experience</h1>

<div class="experience-list">
  <div class="experience-item">
    <img class="experience-item__logo" src="/icon/SWU.png" alt="Southwest University logo" width="44" height="44" loading="lazy">
    <div class="experience-item__content">
      <strong data-i18n="experienceDegree">B.Eng. in Software Engineering</strong>
      <span data-i18n="experienceSwu">Southwest University, Chongqing, China · GPA: 3.67 / 5.0</span>
    </div>
    <time data-i18n="experienceSwuDate">Sep. 2023 - Present</time>
  </div>
  <div class="experience-item">
    <img class="experience-item__logo" src="/icon/CUHKSZ.png" alt="The Chinese University of Hong Kong, Shenzhen logo" width="44" height="44" loading="lazy">
    <div class="experience-item__content">
      <strong data-i18n="experienceIntern">Research Intern</strong>
      <span data-i18n="experienceCuhksz">The Chinese University of Hong Kong, Shenzhen, Shenzhen, China</span>
    </div>
    <time data-i18n="experienceCuhkszDate">Mar. 2026 - Present</time>
  </div>
  <div class="experience-item">
    <img class="experience-item__logo" src="/icon/LONG.png" alt="LongRangeOrder logo" width="44" height="44" loading="lazy">
    <div class="experience-item__content">
      <strong data-i18n="experienceLongRangeOrder">Industrial Agent Designer</strong>
      <span data-i18n="experienceLongRangeOrderOrg">LongRangeOrder</span>
    </div>
    <time data-i18n="experienceLongRangeOrderDate">Aug. 2026 - Present</time>
  </div>
  <div class="experience-item">
    <img class="experience-item__logo" src="/icon/ASIC.png" alt="Chongqing CAS Automotive Software Innovation Center logo" width="44" height="44" loading="lazy">
    <div class="experience-item__content">
      <strong data-i18n="experienceLeader">Project Leader</strong>
      <span data-i18n="experienceAsic">Chongqing CAS Automotive Software Innovation Center · Indoor autonomous navigation modeling with IsaacSim & ROS; Gazebo simulation and 2D SLAM with Gmapping.</span>
    </div>
    <time data-i18n="experienceAsicDate">Jun. 2024 - Sep. 2024</time>
  </div>
</div>

<section class="home-section community-contributions" markdown="1">
<h1 id="community-contributions" data-i18n="communityTitle">Community Contributions</h1>

<p data-i18n="communityIntro">I actively contribute to the open-source community, including:</p>

<ul class="community-contributions__list">
  <li>
    <a class="community-contributions__project" href="https://github.com/marimo-team/marimo" target="_blank" rel="noopener noreferrer">marimo</a>
    <img class="community-contributions__stars" src="https://img.shields.io/github/stars/marimo-team/marimo?style=flat&amp;label=stars&amp;color=8a3045" alt="marimo GitHub stars" width="68" height="20" loading="lazy">
    <a class="community-contributions__proof" href="https://github.com/marimo-team/marimo/pull/11101" target="_blank" rel="noopener noreferrer" data-i18n="communityMergedContribution">Merged contribution</a>
  </li>
  <li>
    <a class="community-contributions__project" href="https://github.com/Fei-Away/Codex-Dream-Skin" target="_blank" rel="noopener noreferrer">Codex-Dream-Skin</a>
    <img class="community-contributions__stars" src="https://img.shields.io/github/stars/Fei-Away/Codex-Dream-Skin?style=flat&amp;label=stars&amp;color=8a3045" alt="Codex-Dream-Skin GitHub stars" width="68" height="20" loading="lazy">
    <a class="community-contributions__proof" href="https://github.com/Fei-Away/Codex-Dream-Skin/pull/27" target="_blank" rel="noopener noreferrer" data-i18n="communityMergedContribution">Merged contribution</a>
  </li>
</ul>
</section>
