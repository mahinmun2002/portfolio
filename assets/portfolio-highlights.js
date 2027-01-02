const highlightSources = {
  publications: '#publications [data-published-paper]',
  'under-review': '[data-under-review], .rp-card--review',
  attachments: '#experience .xp-list > li, #experience .timeline > li > article',
  projects: '#projects .pj-grid > article, #projects .project-grid > article',
};

for (const [highlight, selector] of Object.entries(highlightSources)) {
  const count = document.querySelector(`[data-highlight="${highlight}"]`);
  if (count) count.textContent = document.querySelectorAll(selector).length;
}
