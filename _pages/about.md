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

<h1 id="travel-gallery" data-i18n="travelTitle">Travel Gallery</h1>

<p data-i18n="travelIntro">I love traveling and capturing landscapes and city moments along the way.</p>

<div class="travel-gallery" role="region" aria-roledescription="carousel" aria-label="Travel Gallery">
  <div class="travel-gallery__stage">
    <figure class="travel-gallery__slide travel-gallery__slide--portrait is-active" data-caption-en="Wuxi, Jiangsu" data-caption-zh="江苏 · 无锡" aria-hidden="false">
      <img src="/images/travel/01-wuxi.jpg" width="1200" height="1600" alt="Night view of an illuminated stone arch bridge over a canal in Wuxi, Jiangsu" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Chongqing" data-caption-zh="重庆" aria-hidden="true">
      <img src="/images/travel/02-chongqing.jpg" width="1600" height="1200" alt="Night skyline of Chongqing waterfront and illuminated towers" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Lingyin Temple, Hangzhou" data-caption-zh="杭州 · 灵隐寺" aria-hidden="true">
      <img src="/images/travel/03-hangzhou-lingyin.jpg" width="1600" height="1200" alt="Entrance archway plaque of Lingyin Temple framed by trees in Hangzhou" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="West Lake, Hangzhou" data-caption-zh="杭州 · 西湖" aria-hidden="true">
      <img src="/images/travel/04-hangzhou-west-lake.jpg" width="1600" height="1200" alt="Jixian Pavilion over West Lake at dusk in Hangzhou" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Kyoto, Japan" data-caption-zh="日本 · 京都" aria-hidden="true">
      <img src="/images/travel/05-kyoto-yasaka.jpg" width="1600" height="900" alt="Rows of glowing traditional lanterns at night in Kyoto, Japan" decoding="async">
    </figure>
    <figure class="travel-gallery__slide travel-gallery__slide--portrait" data-caption-en="Fushimi, Kyoto, Japan" data-caption-zh="日本 · 京都（伏见）" aria-hidden="true">
      <img src="/images/travel/06-kyoto-fushimi.jpg" width="1200" height="1600" alt="Storefront in Fushimi, Kyoto, Japan" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Nagoya, Japan" data-caption-zh="日本 · 名古屋" aria-hidden="true">
      <img src="/images/travel/07-nagoya.jpg" width="1600" height="900" alt="Illuminated tower at night in Nagoya, Japan" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Blueways, Weihai" data-caption-zh="威海 · 布鲁威斯号" aria-hidden="true">
      <img src="/images/travel/08-weihai-blueways.jpg" width="1600" height="900" alt="Blueways ship off the coast of Weihai under clear sky" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Sayram Lake, Xinjiang" data-caption-zh="新疆 · 赛里木湖" aria-hidden="true">
      <img src="/images/travel/09-xinjiang-sayram.jpg" width="1600" height="1200" alt="Frozen Sayram Lake and distant snow-capped mountains at twilight in Xinjiang" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Tianchi, Xinjiang" data-caption-zh="新疆 · 天池" aria-hidden="true">
      <img src="/images/travel/10-xinjiang-tianchi.jpg" width="1600" height="900" alt="Aerial view of snow-covered mountains and Heavenly Lake (Tianchi) in Xinjiang" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Mangshi, Yunnan" data-caption-zh="云南 · 芒市" aria-hidden="true">
      <img src="/images/travel/11-yunnan-mangshi.jpg" width="1600" height="1200" alt="Illuminated golden pagoda at sunset in Mangshi, Yunnan" decoding="async">
    </figure>
    <figure class="travel-gallery__slide" data-caption-en="Tengchong, Yunnan" data-caption-zh="云南 · 腾冲" aria-hidden="true">
      <img src="/images/travel/12-yunnan-tengchong.jpg" width="1600" height="1200" alt="Aerial view of volcanic crater and hot air balloons in Tengchong, Yunnan" decoding="async">
    </figure>
    <button type="button" class="travel-gallery__nav travel-gallery__nav--prev" aria-label="Previous photo">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
    </button>
    <button type="button" class="travel-gallery__nav travel-gallery__nav--next" aria-label="Next photo">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
    </button>
  </div>
  <div class="travel-gallery__bar">
    <div class="travel-gallery__meta">
      <strong class="travel-gallery__caption">Wuxi, Jiangsu</strong>
      <span class="travel-gallery__counter" aria-live="polite">01 / 12</span>
    </div>
    <div class="travel-gallery__controls">
      <button type="button" class="travel-gallery__btn travel-gallery__toggle" aria-pressed="false" aria-label="Pause slideshow">
        <span class="travel-gallery__toggle-text">Pause</span>
      </button>
    </div>
  </div>
  <div class="travel-gallery__thumbs" role="tablist" aria-label="Select travel photo">
    <button type="button" class="travel-gallery__thumb travel-gallery__thumb--portrait is-active" role="tab" aria-selected="true" aria-label="Wuxi, Jiangsu" data-index="0">
      <img src="/images/travel/01-wuxi.jpg" width="1200" height="1600" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Chongqing" data-index="1">
      <img src="/images/travel/02-chongqing.jpg" width="1600" height="1200" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Lingyin Temple, Hangzhou" data-index="2">
      <img src="/images/travel/03-hangzhou-lingyin.jpg" width="1600" height="1200" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="West Lake, Hangzhou" data-index="3">
      <img src="/images/travel/04-hangzhou-west-lake.jpg" width="1600" height="1200" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Kyoto, Japan" data-index="4">
      <img src="/images/travel/05-kyoto-yasaka.jpg" width="1600" height="900" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb travel-gallery__thumb--portrait" role="tab" aria-selected="false" aria-label="Fushimi, Kyoto, Japan" data-index="5">
      <img src="/images/travel/06-kyoto-fushimi.jpg" width="1200" height="1600" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Nagoya, Japan" data-index="6">
      <img src="/images/travel/07-nagoya.jpg" width="1600" height="900" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Blueways, Weihai" data-index="7">
      <img src="/images/travel/08-weihai-blueways.jpg" width="1600" height="900" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Sayram Lake, Xinjiang" data-index="8">
      <img src="/images/travel/09-xinjiang-sayram.jpg" width="1600" height="1200" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Tianchi, Xinjiang" data-index="9">
      <img src="/images/travel/10-xinjiang-tianchi.jpg" width="1600" height="900" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Mangshi, Yunnan" data-index="10">
      <img src="/images/travel/11-yunnan-mangshi.jpg" width="1600" height="1200" alt="" loading="lazy" decoding="async">
    </button>
    <button type="button" class="travel-gallery__thumb" role="tab" aria-selected="false" aria-label="Tengchong, Yunnan" data-index="11">
      <img src="/images/travel/12-yunnan-tengchong.jpg" width="1600" height="1200" alt="" loading="lazy" decoding="async">
    </button>
  </div>
</div>
</section>
