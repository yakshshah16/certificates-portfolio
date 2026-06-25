const certificateGrid = document.getElementById("certificateGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyState = document.getElementById("emptyState");

const totalCertificates = document.getElementById("totalCertificates");
const totalCategories = document.getElementById("totalCategories");
const latestYear = document.getElementById("latestYear");

let certificates = [];

async function loadCertificates() {
  try {
    const response = await fetch("certificates.json");

    if (!response.ok) {
      throw new Error("Unable to load certificates.json");
    }

    certificates = await response.json();

    initializeStats();
    initializeCategories();
    renderCertificates(certificates);
  } catch (error) {
    certificateGrid.innerHTML = `
      <div class="empty-state" style="display: block;">
        Failed to load certificates. Check certificates.json.
      </div>
    `;

    console.error(error);
  }
}

function initializeStats() {
  const categories = new Set(
    certificates.map((certificate) => certificate.category)
  );

  const years = certificates
    .map((certificate) => Number(certificate.year))
    .filter((year) => !Number.isNaN(year));

  totalCertificates.textContent = certificates.length.toString();
  totalCategories.textContent = categories.size.toString();
  latestYear.textContent =
    years.length > 0 ? Math.max(...years).toString() : "-";
}

function initializeCategories() {
  const categories = Array.from(
    new Set(certificates.map((certificate) => certificate.category))
  ).sort();

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function renderCertificates(items) {
  certificateGrid.innerHTML = "";

  if (items.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  items.forEach((certificate) => {
    const card = document.createElement("article");
    card.className = "certificate-card";

    const skills = certificate.skills
      .map((skill) => `<span class="skill">${escapeHtml(skill)}</span>`)
      .join("");

    card.innerHTML = `
      <div class="card-top">
        <span class="category-pill">${escapeHtml(certificate.category)}</span>
        <span class="year">${escapeHtml(certificate.year)}</span>
      </div>

      <h3>${escapeHtml(certificate.title)}</h3>

      <p class="issuer">${escapeHtml(certificate.issuer)}</p>

      <p class="description">${escapeHtml(certificate.description)}</p>

      <div class="skills">
        ${skills}
      </div>

      <div class="card-actions">
        <a
          class="view-link"
          href="${escapeAttribute(certificate.file)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Certificate
        </a>
      </div>
    `;

    certificateGrid.appendChild(card);
  });
}

function filterCertificates() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filtered = certificates.filter((certificate) => {
    const searchableText = [
      certificate.title,
      certificate.issuer,
      certificate.category,
      certificate.year,
      certificate.description,
      ...(certificate.skills || []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    const matchesCategory =
      selectedCategory === "All" ||
      certificate.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderCertificates(filtered);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return String(value).replaceAll('"', "%22");
}

searchInput.addEventListener("input", filterCertificates);
categoryFilter.addEventListener("change", filterCertificates);

loadCertificates();