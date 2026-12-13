---
layout: home
title: Home
---

<div id="intro-wrapper" class="l-text">
	<div id="intro-title-wrapper">
		<div id="intro-image-wrapper">
			<img id="intro-image" src="/images/portrait.webp" alt="Mathis Derenne"></div>
		<div id="intro-title-text-wrapper">
			<h1 id="intro-title">Hi, I'm Mathis Derenne</h1>
			<div id="intro-subtitle">Forward Deployed Engineer at Taktile</div>
			<div id="intro-title-socials">
				{% for link in site.data.social-links %}
					{% if link.on-homepage == true %}
						{% include social-link.html link=link %}
					{% endif %}
				{% endfor %}
			</div>
		</div>
	</div>
	<!-- <hr class="l-middle home-hr"> -->
	<div id="everything-else" class="l-middle">
		<a href="{{ site.baseurl }}/cv-mathis-derenne.pdf"><div><i class="fa fa-portrait icon icon-right-space"></i>CV</div></a>
		<a href="{{ site.baseurl }}/projects"><div><i class="fa fa-shapes icon icon-right-space"></i>Projects</div></a>
		<a href="{{ site.baseurl }}/about-me"><div><i class="fa fa-user icon icon-right-space"></i>About me</div></a>
	</div>

	<div>
		I build data pipelines, create data visualizations, and train machine learning models to <b>transform data</b> into <b>actionable business value</b>.
	</div>
	<div style="height: 1.5rem"></div>
	<div>
		Forward Deployed Engineer at Taktile, helping organizations make <b>better decisions at scale</b> using Taktile's decision engine and AI agents.
	</div>

</div>

{% assign featured_projects = site.data.articles | where: "starred", true %}
<section id="featured-projects" class="l-text">
	<div class="featured-projects__header">
		<h2 class="featured-projects__heading">Featured projects</h2>
		<a class="featured-projects__view-all" href="{{ site.baseurl }}/projects">View all &rarr;</a>
	</div>
	<div class="featured-projects__list">
		{% for article in featured_projects %}
			{% assign primary_link = article.primary_link %}
			{% unless primary_link %}
				{% if article.url %}
					{% assign primary_link = article.url %}
				{% elsif article.demo and article.demo contains "mathisdrn.github.io" %}
					{% assign primary_link = article.demo %}
				{% elsif article.code %}
					{% assign primary_link = article.code %}
				{% elsif article.demo %}
					{% assign primary_link = article.demo %}
				{% endif %}
			{% endunless %}
			<div class="featured-project">
				<div class="featured-project__top">
					<div class="featured-project__title">
						{% if primary_link %}
							<a href="{{ primary_link }}">{{ article.title }} <span class="featured-project__arrow" aria-hidden="true">&#8599;</span></a>
						{% else %}
							{{ article.title }}
						{% endif %}
					</div>
					{% if article.subtitle %}
						<span class="featured-project__subtitle">{{ article.subtitle }}</span>
					{% endif %}
				</div>
				<div class="featured-project__description">
					{{ article.description | markdownify }}
				</div>
				{% if article.technologies.size > 0 %}
				<div class="featured-project__technologies">
					{% for tech in article.technologies %}
						<span class="project-card__tech-chip">{{ tech }}</span>
					{% endfor %}
				</div>
				{% endif %}
			</div>
		{% endfor %}
	</div>
</section>
