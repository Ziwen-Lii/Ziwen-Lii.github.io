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

<p data-i18n-html="profileIntro">I am a fourth-year Software Engineering undergraduate at the School of Computer and Information Science, Southwest University, supervised by <a href="https://scholar.google.com/citations?user=4FaCTFgAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Prof. Xianfeng Han</a>. My research interests include LLM agents, agent safety, and generative vision. I am also a research intern in the group of <a href="https://scholar.google.com/citations?user=z8_x7C8AAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Prof. Haizhou Li</a> (IEEE Fellow) at The Chinese University of Hong Kong, Shenzhen, with guidance from <a href="https://scholar.google.com/citations?user=-hFq7VAAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer">Dr. Xueyi Zhang</a>, a postdoctoral research fellow at the National University of Singapore. I am seeking MPhil opportunities for Fall 2027; please feel free to contact me by email.</p>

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

<strong class="paper-author--self">Ziwen Li</strong>, Xian-Feng Han, Chengwei Zhang, Sihan Gao, Siqi Cai.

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

<strong class="paper-author--self">Ziwen Li</strong>\*, Guo Chen\*, Xueyi Zhang, Yibo Liu, HouZe Zhou, Xian-Feng Han, Jinlin Guo, Chen Feng, Jincai Huang.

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

Guo Chen, Huaijin Xie, <strong class="paper-author--self">Ziwen Li</strong>, Reed Li, Yu Lu, Haibo Shi, Bingbing Xu, Junjie Huang.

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

Guo Chen, <strong class="paper-author--self">Ziwen Li</strong>, Reed Li, Yu Lu, Haibo Shi, Bingbing Xu, Junjie Huang.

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

Guo Chen, <strong class="paper-author--self">Ziwen Li</strong>, Maolin Zheng, Qi Cao, Junjie Huang, Tao Jia.

<div class="paper-links">
  <a href="/pdf/ACL.pdf" data-i18n="projectLink">Project</a>
  <strong><span class="show_paper_citations" data="YOUR_GOOGLE_SCHOLAR_CITATION_KEY"></span></strong>
</div>

<p data-i18n="paperSummary">We propose NGM-RAG, a unified graph-based RAG framework that adaptively identifies key nodes and relations. It outperforms existing RAG methods on multi-hop QA and long-context summarization with lower retrieval and inference costs.</p>

  </div>
</div>

<!--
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
-->

<span class='anchor' id='honors'></span>

<h1 data-i18n="honorsTitle">Honors and Awards</h1>

<ul class="timeline-list">
  <li data-i18n-html="honorEmnlpReviewer"><span>2026</span> Great Review, ACL Rolling Review (May).</li>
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

<section class="home-section travel-gallery-section" markdown="1">
<div class="section-label" data-i18n="travelLabel">Beyond Research</div>

<div class="travel-marquee__header">
  <h1 id="travel-gallery" data-i18n="travelTitle">Travel Gallery</h1>
  <button type="button" class="travel-marquee__toggle" aria-pressed="false" aria-label="Pause gallery">
    <span class="travel-marquee__toggle-text">Pause</span>
  </button>
</div>

<p data-i18n="travelIntro">I love traveling and capturing landscapes and city moments along the way.</p>

<div class="travel-marquee" role="region" aria-roledescription="carousel" aria-label="Travel Gallery">
  <div class="travel-marquee__viewport">
    <div class="travel-marquee__track">
      <div class="travel-marquee__group">
        <button type="button" class="travel-marquee__card" data-index="0" data-caption-en="Wuxi, Jiangsu" data-caption-zh="江苏 · 无锡" aria-label="Wuxi, Jiangsu">
          <span class="travel-marquee__frame"><img src="/images/travel/01-wuxi.jpg" width="1200" height="1600" alt="Night view of an illuminated stone arch bridge over a canal in Wuxi, Jiangsu" decoding="async"></span>
          <span class="travel-marquee__caption">Wuxi, Jiangsu</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="1" data-caption-en="Chongqing" data-caption-zh="重庆" aria-label="Chongqing">
          <span class="travel-marquee__frame"><img src="/images/travel/02-chongqing.jpg" width="1600" height="1200" alt="Night skyline of Chongqing waterfront and illuminated towers" decoding="async"></span>
          <span class="travel-marquee__caption">Chongqing</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="2" data-caption-en="Lingyin Temple, Hangzhou" data-caption-zh="杭州 · 灵隐寺" aria-label="Lingyin Temple, Hangzhou">
          <span class="travel-marquee__frame"><img src="/images/travel/03-hangzhou-lingyin.jpg" width="1600" height="1200" alt="Entrance archway plaque of Lingyin Temple framed by trees in Hangzhou" decoding="async"></span>
          <span class="travel-marquee__caption">Lingyin Temple, Hangzhou</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="3" data-caption-en="West Lake, Hangzhou" data-caption-zh="杭州 · 西湖" aria-label="West Lake, Hangzhou">
          <span class="travel-marquee__frame"><img src="/images/travel/04-hangzhou-west-lake.jpg" width="1600" height="1200" alt="Jixian Pavilion over West Lake at dusk in Hangzhou" decoding="async"></span>
          <span class="travel-marquee__caption">West Lake, Hangzhou</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="4" data-caption-en="Kyoto, Japan" data-caption-zh="日本 · 京都" aria-label="Kyoto, Japan">
          <span class="travel-marquee__frame"><img src="/images/travel/05-kyoto-yasaka.jpg" width="1600" height="900" alt="Rows of glowing traditional lanterns at night in Kyoto, Japan" decoding="async"></span>
          <span class="travel-marquee__caption">Kyoto, Japan</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="5" data-caption-en="Fushimi, Kyoto, Japan" data-caption-zh="日本 · 京都（伏见）" aria-label="Fushimi, Kyoto, Japan">
          <span class="travel-marquee__frame"><img src="/images/travel/06-kyoto-fushimi.jpg" width="1200" height="1600" alt="Storefront in Fushimi, Kyoto, Japan" decoding="async"></span>
          <span class="travel-marquee__caption">Fushimi, Kyoto, Japan</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="6" data-caption-en="Nagoya, Japan" data-caption-zh="日本 · 名古屋" aria-label="Nagoya, Japan">
          <span class="travel-marquee__frame"><img src="/images/travel/07-nagoya.jpg" width="1600" height="900" alt="Illuminated tower at night in Nagoya, Japan" decoding="async"></span>
          <span class="travel-marquee__caption">Nagoya, Japan</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="7" data-caption-en="Blueways, Weihai" data-caption-zh="威海 · 布鲁威斯号" aria-label="Blueways, Weihai">
          <span class="travel-marquee__frame"><img src="/images/travel/08-weihai-blueways.jpg" width="1600" height="900" alt="Blueways ship off the coast of Weihai under clear sky" decoding="async"></span>
          <span class="travel-marquee__caption">Blueways, Weihai</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="8" data-caption-en="Sayram Lake, Xinjiang" data-caption-zh="新疆 · 赛里木湖" aria-label="Sayram Lake, Xinjiang">
          <span class="travel-marquee__frame"><img src="/images/travel/09-xinjiang-sayram.jpg" width="1600" height="1200" alt="Frozen Sayram Lake and distant snow-capped mountains at twilight in Xinjiang" decoding="async"></span>
          <span class="travel-marquee__caption">Sayram Lake, Xinjiang</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="9" data-caption-en="Tianchi, Xinjiang" data-caption-zh="新疆 · 天池" aria-label="Tianchi, Xinjiang">
          <span class="travel-marquee__frame"><img src="/images/travel/10-xinjiang-tianchi.jpg" width="1600" height="900" alt="Aerial view of snow-covered mountains and Heavenly Lake (Tianchi) in Xinjiang" decoding="async"></span>
          <span class="travel-marquee__caption">Tianchi, Xinjiang</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="10" data-caption-en="Mangshi, Yunnan" data-caption-zh="云南 · 芒市" aria-label="Mangshi, Yunnan">
          <span class="travel-marquee__frame"><img src="/images/travel/11-yunnan-mangshi.jpg" width="1600" height="1200" alt="Illuminated golden pagoda at sunset in Mangshi, Yunnan" decoding="async"></span>
          <span class="travel-marquee__caption">Mangshi, Yunnan</span>
        </button>
        <button type="button" class="travel-marquee__card" data-index="11" data-caption-en="Tengchong, Yunnan" data-caption-zh="云南 · 腾冲" aria-label="Tengchong, Yunnan">
          <span class="travel-marquee__frame"><img src="/images/travel/12-yunnan-tengchong.jpg" width="1600" height="1200" alt="Aerial view of volcanic crater and hot air balloons in Tengchong, Yunnan" decoding="async"></span>
          <span class="travel-marquee__caption">Tengchong, Yunnan</span>
        </button>
      </div>
    </div>
  </div>
</div>
<div class="travel-lightbox" hidden role="dialog" aria-modal="true" aria-label="Travel photo preview">
  <button type="button" class="travel-lightbox__close" aria-label="Close">×</button>
  <button type="button" class="travel-lightbox__nav travel-lightbox__nav--prev" aria-label="Previous photo">‹</button>
  <figure class="travel-lightbox__figure">
    <img class="travel-lightbox__img" src="" alt="">
    <figcaption class="travel-lightbox__caption"></figcaption>
  </figure>
  <button type="button" class="travel-lightbox__nav travel-lightbox__nav--next" aria-label="Next photo">›</button>
</div>
</section>
