---
layout: page
title: Projects
permalink: projects/
grid_class: l-middle
jsarr:
  - js/project-expand.js
---

<p class="projects-intro-filter l-middle">
    Various <button class="project-filter__btn" type="button" data-filter-tag="data visualization">data visualization</button>, <button class="project-filter__btn" type="button" data-filter-tag="data engineering">data engineering</button>, and <button class="project-filter__btn" type="button" data-filter-tag="machine learning">machine learning</button> projects.
</p>

<div class="project-spacer-small"></div>

<div class="project-grid l-middle">
    {% for article in site.data.articles %}
        {% include project-card.html article=article id=forloop.index %}
    {% endfor %}
</div>
