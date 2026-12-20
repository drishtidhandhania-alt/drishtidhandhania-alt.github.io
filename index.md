---
layout: default
title: Drishti Dhandhania
description: Five years at VidMob and Kargo, from managing enterprise brand accounts to Product Lead on Karlo, Kargo's self-serve AI ad platform. Finishing my MBA at Berkeley Haas, May 2027.
permalink: /
---

<section class="intro" aria-labelledby="home-title">
  <p class="intro__label">Ad tech strategist → AI product builder</p>
  <h1 class="intro__name" id="home-title">Drishti Dhandhania</h1>
  <p class="intro__line">Five years at VidMob and Kargo, from managing enterprise brand accounts to Product Lead on Karlo, Kargo's self-serve AI ad platform. Finishing my MBA at Berkeley Haas, May 2027.</p>
</section>

<section id="work" class="board-section" aria-labelledby="work-title">
  <div class="board-section__head">
    <h2 id="work-title">Creative board</h2>
    <p>Each project is a variant: what I expected, what I built, and what the test showed.</p>
  </div>
  {% include project-board.html card_heading="h3" %}
</section>

<script src="{{ '/assets/js/board.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>

<section id="experience" class="page-section" aria-labelledby="experience-title">
  <h2 id="experience-title">Flight plan</h2>
  <p class="section-lede">Five years in ad tech, one role per line.</p>
  {% include flight-plan.html role_heading="h3" %}
</section>

<section id="contact" class="page-section contact" aria-labelledby="contact-title">
  <h2 id="contact-title">Contact</h2>
  {% include contact-methods.html %}
</section>
