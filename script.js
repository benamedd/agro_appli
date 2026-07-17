(function () {
  const grid = document.getElementById("apps-grid");
  const countLabel = document.getElementById("app-count-label");
  const schemaTag = document.getElementById("apps-schema");

  if (!grid || typeof APPS === "undefined") return;

  // 1. Render each app card from the data array
  const cardsHtml = APPS.map((app) => `
    <div class="app-card ${app.featured ? "app-featured" : ""}">
      <div class="app-card-top">
        <div class="app-icon-wrap ${app.accent}-bg">
          <svg viewBox="0 0 48 48" fill="none" width="36" height="36">${app.icon}</svg>
        </div>
        ${app.badge ? `<div class="app-badge">${app.badge}</div>` : ""}
      </div>
      <h3>${app.name}</h3>
      <p>${app.description}</p>
      <ul class="app-features">
        ${app.features.map((f) => `<li>${f}</li>`).join("")}
      </ul>
      <div class="app-footer">
        <span class="tech-tag">${app.techTag}</span>
        <a href="${app.ctaUrl}" class="btn-app">${app.ctaLabel}</a>
      </div>
    </div>
  `).join("");

  grid.innerHTML = cardsHtml;

  // 2. Update the hero eyebrow count, e.g. "4 Field Applications"
  if (countLabel) {
    countLabel.textContent = `${APPS.length} Field Application${APPS.length === 1 ? "" : "s"}`;
  }

  // 3. Keep the schema.org ItemList in sync with the same data (SEO)
  if (schemaTag) {
    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Sci-Agro Digital Lab Field Applications",
      "itemListElement": APPS.map((app, i) => ({
        "@type": "SoftwareApplication",
        "position": i + 1,
        "name": app.name,
        "applicationCategory": "Agriculture",
        "operatingSystem": app.techTag.includes("PWA") ? "Web (PWA)" : "Android"
      }))
    };
    schemaTag.textContent = JSON.stringify(schema);
  }
})();
