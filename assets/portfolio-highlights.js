const highlightSources = {
  publications: '#publications [data-published-paper]',
  'under-review': '[data-under-review]',
  attachments: '#experience .timeline > li > article',
  projects: '#projects .project-grid > article',
};

for (const [highlight, selector] of Object.entries(highlightSources)) {
  const count = document.querySelector(`[data-highlight="${highlight}"]`);
  if (count) count.textContent = document.querySelectorAll(selector).length;
}
