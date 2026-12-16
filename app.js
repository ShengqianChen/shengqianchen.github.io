(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const FALLBACK_AVATAR =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#eff6ff"/>
            <stop offset="100%" stop-color="#dbeafe"/>
          </linearGradient>
        </defs>
        <rect width="160" height="160" fill="url(#bg)"/>
        <circle cx="80" cy="60" r="24" fill="#1e3a8a" fill-opacity="0.22"/>
        <path d="M36 144 C36 108, 124 108, 124 144" fill="#1e3a8a" fill-opacity="0.22"/>
        <text x="80" y="88" text-anchor="middle" fill="#1e3a8a" font-size="30" font-weight="600" font-family="-apple-system, sans-serif">SC</text>
      </svg>`
    );

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function linkAdvisors(text) {
    let html = escapeHtml(text);
    for (const [name, url] of Object.entries(data.advisorPages || {})) {
      const label = escapeHtml("Prof. " + name);
      html = html.replaceAll(label, () =>
        `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`
      );
    }
    return html;
  }

  // Profile
  const p = data.profile;
  document.getElementById("nav-name").textContent = p.name;
  document.getElementById("profile-name").textContent = p.name;
  document.getElementById("profile-affiliation").textContent = p.affiliation;
  document.getElementById("profile-location").textContent = p.location;
  document.getElementById("profile-motto").textContent = p.motto ? `“${p.motto}”` : "";

  const avatarEl = document.getElementById("profile-avatar");
  avatarEl.src = p.avatar || FALLBACK_AVATAR;
  avatarEl.onerror = function () {
    this.onerror = null;
    this.src = FALLBACK_AVATAR;
  };

  document.getElementById("profile-bio").innerHTML = p.bio
    .map(
      (para) =>
        `<p class="${para.placeholder ? "placeholder-text" : ""}">${para.boldLead ? `<strong>${escapeHtml(para.boldLead)}</strong> ` : ""}${linkAdvisors(para.text)}</p>`
    )
    .join("");

  document.getElementById("profile-links").innerHTML = p.links
    .map((item, index) => {
      const label = escapeHtml(item.label);
      const contact = item.value
        ? `<span class="contact-label">${label}:</span> <span class="contact-value">${escapeHtml(item.value)}</span>`
        : label;
      const icon = item.icon
        ? `<img src="${escapeHtml(item.icon)}" width="16" height="16" alt="">`
        : "";
      if (item.qrImage) {
        const id = `contact-qr-${index}`;
        return `<button type="button" class="hero-link-chip qr-trigger" popovertarget="${id}">${icon}${contact}</button>
          <div popover id="${id}" class="qr-panel" role="dialog" aria-label="${label} QR code">
            <button type="button" class="qr-close" popovertarget="${id}" popovertargetaction="hide" aria-label="Close">×</button>
            <img src="${escapeHtml(item.qrImage)}" alt="Scan this QR code to add me on ${label}">
          </div>`;
      }
      if (item.url) {
        const isExternal = /^https?:\/\//i.test(item.url);
        const target = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a class="hero-link-chip" href="${escapeHtml(item.url)}"${target}>${icon}${contact}</a>`;
      }
      return `<span class="hero-link-tbd">${escapeHtml(item.placeholderLabel || item.label)}</span>`;
    })
    .join("");

  // News
  document.getElementById("news-list").innerHTML = data.news
    .map((n) => {
      const tag = n.tag ? `<span class="news-tag">${escapeHtml(n.tag)}</span>` : "";
      const cls = n.placeholder ? "is-placeholder" : "";
      return `
        <li class="news-item">
          <span class="news-date">${escapeHtml(n.date)}</span>
          <span class="news-content ${cls}">${tag}${n.boldLead ? `<strong>${escapeHtml(n.boldLead)}</strong> ` : ""}${linkAdvisors(n.text)}</span>
        </li>`;
    })
    .join("");

  // Publications and projects share the same resource links.
  const resourceLabels = { paper: "Paper", project: "Project Page", demos: "Robot Demos", code: "Code" };

  function resourceButtons(links, placeholder = false) {
    const buttons = [];
    for (const [key, label] of Object.entries(resourceLabels)) {
      const href = links?.[key];
      if (href) {
        buttons.push(
          `<a class="pub-btn" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`
        );
      } else if (placeholder && key !== "demos") {
        buttons.push(`<span class="pub-btn is-disabled">${label}</span>`);
      }
    }
    return buttons;
  }

  document.getElementById("pub-note").textContent = data.publicationsNote || "";
  const pubListEl = document.getElementById("pub-list");
  const selfName = (p.selfAuthorName || p.name || "").trim();

  pubListEl.innerHTML = data.publications
    .map((pub, idx) => {
      const authorsHtml = pub.authors
        .map((a) => {
          const markers = /([*†‡]+)$/;
          const safe = escapeHtml(a).replace(markers, "<sup>$1</sup>");
          const isSelf = selfName && a.replace(markers, "").trim() === selfName;
          return `<span${isSelf ? ' class="me"' : ""}>${safe}</span>`;
        })
        .join(", ");

      const badge = pub.badgeLabel || [pub.badge, pub.status].filter(Boolean).join(" · ");
      const badgeHtml = badge
        ? `<span class="pub-venue-pill">${escapeHtml(badge)}</span>`
        : "";

      const actionButtons = resourceButtons(pub.links, pub.placeholder);

      if (pub.bibtex) {
        actionButtons.push(
          `<button type="button" class="pub-btn" data-bib-toggle="${idx}">BibTeX</button>`
        );
      }

      const bibBoxHtml = pub.bibtex
        ? `
          <div class="bibtex-box" id="bib-box-${idx}">
            <div class="bibtex-head">
              <span>BibTeX</span>
              <button type="button" class="bibtex-copy" data-bib-copy="${idx}">Copy</button>
            </div>
            <pre id="bib-code-${idx}">${escapeHtml(pub.bibtex)}</pre>
          </div>`
        : "";

      const venueFullHtml = pub.venue
        ? `<p class="pub-venue-full">${escapeHtml(pub.venue)}</p>`
        : "";

      const tldrHtml = pub.tldr
        ? `<p id="paper-details-${idx}" class="pub-tldr" hidden>${escapeHtml(pub.tldr).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")}</p>`
        : "";

      const title = escapeHtml(pub.title);
      let titleHtml = title;
      if (pub.tldr) {
        titleHtml = `<button type="button" aria-expanded="false" aria-controls="paper-details-${idx}" data-paper-details title="Show paper details">${title}</button>`;
      } else if (pub.links?.paper) {
        titleHtml = `<a href="${escapeHtml(pub.links.paper)}" target="_blank" rel="noopener noreferrer">${title}</a>`;
      }

      return `
        <article class="pub-card">
          ${pub.thumbnail ? `<button
            type="button"
            class="pub-thumb-btn"
            data-lightbox-src="${escapeHtml(pub.thumbnail)}"
            data-lightbox-caption="${escapeHtml(pub.title)}"
            aria-label="Enlarge figure for ${escapeHtml(pub.title)}"
          >
            ${badgeHtml}
            <img src="${escapeHtml(pub.thumbnail)}" alt="${title}" loading="lazy" />
          </button>` : `<div class="pub-cover">${badgeHtml}<span>${escapeHtml(pub.title.split(":")[0])}</span></div>`}

          <div class="pub-body">
            <h3 class="pub-title">${titleHtml}</h3>
            <p class="pub-authors">${pub.authorRole ? escapeHtml(pub.authorRole) + ": " : ""}${authorsHtml}</p>
            ${venueFullHtml}
            ${tldrHtml}
            ${actionButtons.length ? `<div class="pub-actions">${actionButtons.join("")}</div>` : ""}
            ${bibBoxHtml}
          </div>
        </article>`;
    })
    .join("");

  pubListEl.addEventListener("click", (e) => {
    const detailsButton = e.target.closest("[data-paper-details]");
    if (detailsButton) {
      const panel = document.getElementById(detailsButton.getAttribute("aria-controls"));
      panel.hidden = !panel.hidden;
      detailsButton.setAttribute("aria-expanded", String(!panel.hidden));
      detailsButton.title = panel.hidden ? "Show paper details" : "Hide paper details";
      return;
    }
    const toggleBtn = e.target.closest("[data-bib-toggle]");
    if (toggleBtn) {
      const idx = toggleBtn.getAttribute("data-bib-toggle");
      const box = document.getElementById(`bib-box-${idx}`);
      if (box) box.classList.toggle("is-open");
      return;
    }

    const copyBtn = e.target.closest("[data-bib-copy]");
    if (copyBtn) {
      const idx = copyBtn.getAttribute("data-bib-copy");
      const codeEl = document.getElementById(`bib-code-${idx}`);
      if (codeEl && navigator.clipboard) {
        navigator.clipboard.writeText(codeEl.textContent).then(() => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1500);
        });
      }
      return;
    }

    const thumbBtn = e.target.closest("[data-lightbox-src]");
    if (thumbBtn) {
      openLightbox(
        thumbBtn.getAttribute("data-lightbox-src"),
        thumbBtn.getAttribute("data-lightbox-caption")
      );
    }
  });

  // Awards & Honors
  document.getElementById("awards-note").textContent = data.awardsNote || "";
  document.getElementById("awards-list").innerHTML = (data.awards || [])
    .map((aw) => {
      const badgeHtml = aw.badge ? `<span class="award-badge" data-medal="${escapeHtml(aw.medal || "")}">${escapeHtml(aw.badge)}</span>` : "";
      const orgHtml = aw.org ? `<span class="award-org">${escapeHtml(aw.org)}</span>` : "";
      return `
        <li class="award-item ${aw.placeholder ? "is-placeholder" : ""}">
          <span class="award-year">${escapeHtml(aw.year)}</span>
          <div class="award-body">
            ${badgeHtml}
            <span class="award-title">${escapeHtml(aw.title)}</span>
            ${orgHtml}
          </div>
        </li>`;
    })
    .join("");

  // Projects (2-Column Cards)
  document.getElementById("proj-note").textContent = data.projectsNote || "";
  document.getElementById("proj-list").innerHTML = data.projects
    .filter((proj) => !proj.hidden)
    .map((proj) => {
      const paper = proj.publicationId && data.publications.find((pub) => pub.id === proj.publicationId);
      const links = proj.links || paper?.links;
      const url = proj.url || links?.project || links?.code;
      const titleHtml = url
        ? `<a class="proj-name" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.name)}</a>`
        : `<span class="proj-name">${escapeHtml(proj.name)}</span>`;
      const tagHtml = proj.tag ? `<span class="proj-tag">${escapeHtml(proj.tag)}</span>` : "";
      return `
        <article class="proj-card ${proj.placeholder ? "is-dashed" : ""}">
          <div class="proj-head">${titleHtml}${tagHtml}</div>
          <p class="proj-desc">${escapeHtml(proj.description)}</p>
          ${links ? `<div class="pub-actions">${resourceButtons(links).join("")}</div>` : ""}
        </article>`;
    })
    .join("");

  // Education and experience
  document.getElementById("misc-list").innerHTML = data.misc
    .map(
      (item) =>
        `<li class="${item.placeholder ? "is-placeholder" : ""}">
          ${item.logo ? `<img class="institution-logo" src="${escapeHtml(item.logo)}" alt="" width="44" height="44">` : ""}
          <div class="experience-info">
            ${item.institution ? `<h3>${escapeHtml(item.institution)}</h3>` : ""}
            <div class="experience-role">
              <span>${linkAdvisors(item.text)}</span>
              ${item.advisor ? `<span class="experience-advisor">Advised by ${linkAdvisors(item.advisor)}</span>` : ""}
            </div>
          </div>
          ${item.dates ? `<span class="experience-dates">${escapeHtml(item.dates)}</span>` : ""}
        </li>`
    )
    .join("");

  // Footer
  document.getElementById("footer-left").textContent = data.footer.left || "";
  document.getElementById("footer-right").textContent = data.footer.right || "";

  // Lightbox Logic
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCap.textContent = caption || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.removeAttribute("src");
  }

  document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
})();
