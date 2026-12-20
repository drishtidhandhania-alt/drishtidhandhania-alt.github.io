---
layout: default
title: About
description: My work sits at the intersection of customer insight, data, and product, understanding where people get stuck and turning that insight into better experiences.
permalink: /about/
nav_order: 2
---

<article class="text-page">
  <header class="about-head">
    <span class="about-head__avatar">
      <img
        src="{{ '/assets/images/avatar.png' | relative_url }}"
        alt="Illustrated portrait of Drishti Dhandhania"
        width="144"
        height="144"
        decoding="async"
      >
    </span>
    <h1 class="about-head__title">About</h1>
    <p class="about-head__tag"><span>product · ai builder · ad tech</span><span class="about-head__cursor" aria-hidden="true"></span></p>
  </header>

  {% include about-content.html %}

  <a class="text-link" href="{{ '/experience/' | relative_url }}">See the flight plan</a>
</article>
