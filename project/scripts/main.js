const studioSections = {
  home: {
    title: "Luxe Studios Emporium — Overview",
    description:
      "Welcome to Luxe Studios Emporium. Explore studio photography sessions, signature gown rentals, and curated event management across our Harare and Gweru branches.",
    details:
      "Branches: Avondale (5 Kenny Road, Pinnacle Park Mall) & Gweru (Dawn House, 7th Street) • Contact: +263 786 231 725"
  },
  photography: {
    title: "Photography Studio Sessions",
    description:
      "Book studio portraits, maternity shoots, couple sessions, and editorial campaigns with guided posing and studio lighting.",
    details:
      "Available at Pinnacle Park Mall (Avondale) and Dawn House (7th Street, Gweru)."
  },
  rentals: {
    title: "Couture & Maternity Rentals",
    description:
      "Reserve statement pieces including tulle robes, flying dresses, mermaid gowns, and boho lace ensembles for shoots and events.",
    details:
      "Fitting appointments available prior to session or event dates at both branches."
  },
  events: {
    title: "Event Management & Bookings",
    description:
      "Coordinate styling, venue setup, and shoot/event bookings for celebrations, brand launches, and private milestones.",
    details:
      "Direct booking desk: +263 786 231 725 • Avondale, Harare & Gweru."
  }
};

const corePillars = [
  {
    id: "photography",
    view: "photography",
    heading: "Photography",
    imageSrc: "images/birthday-shoot.avif",
    imageAlt: "Studio portrait photograph showing studio lighting and backdrop setup for Photography",
    summary:
      "Portrait, maternity, couple, and editorial studio sessions at Pinnacle Park Mall (Avondale) and Dawn House (Gweru).",
    ctaLabel: "Load Photography Details",
    pageHref: "photography.html"
  },
  {
    id: "couture-rentals",
    view: "rentals",
    heading: "Couture Rentals",
    imageSrc: "images/couture-gown.webp",
    imageAlt: "Couture rental gown studio photograph displaying flowing fabric and editorial styling",
    summary:
      "Statement tulle robes, flying dresses, mermaid gowns, and boho lace ensembles curated for studio shoots and special occasions.",
    ctaLabel: "Load Rentals Details",
    pageHref: "rentals.html"
  },
  {
    id: "events",
    view: "events",
    heading: "Event Management",
    imageSrc: "images/event-styling.webp",
    imageAlt: "Event management setup photograph showing curated decor and styling arrangement",
    summary:
      "Complete styling, decor coordination, and event execution tailored to celebrations, launches, and private gatherings.",
    ctaLabel: "Load Booking Details",
    pageHref: "book.html?service=Event%20Management"
  }
];

const photographySessions = [
  {
    title: "Maternity & Bump Portraits",
    imageSrc: "images/maternity-shoot.avif",
    imageAlt: "Maternity studio portrait photograph with soft directional lighting and backdrop setup",
    summary:
      "Guided posing, studio backdrop options, and styling support for expectant parents.",
    linkHref: "book.html?service=Maternity%20Photography"
  },
  {
    title: "Editorial & Studio Portraits",
    imageSrc: "images/birthday-shoot.avif",
    imageAlt: "Editorial studio portrait photograph featuring studio lighting and clean framing",
    summary:
      "Clean studio lighting and creative framing for individual, brand, and milestone portraits.",
    linkHref: "book.html?service=Editorial%20Photography"
  },
  {
    title: "Couples & Celebrations",
    imageSrc: "images/couples-shoot.webp",
    imageAlt: "Couple portrait photograph captured in a studio setting with soft lighting",
    summary:
      "Intimate studio sessions for anniversaries, engagements, and special celebrations.",
    linkHref: "book.html?service=Couples%20Photography"
  }
];

const rentalPieces = [
  {
    title: 'The "Cloud" Tulle Robe',
    imageSrc: "images/couture-gown.webp",
    imageAlt: "Couture rental gown studio photograph of a voluminous tulle robe with flowing fabric",
    summary:
      "Dramatic layered tulle robe for maternity and editorial studio portraits.",
    linkHref: "book.html?service=Couture%20Rentals&piece=The%20%22Cloud%22%20Tulle%20Robe"
  },
  {
    title: 'The "Gossamer" Flying Dress',
    imageSrc: "images/gossamer-gown.webp",
    imageAlt: "Couture rental gown studio photograph of a flowing flying dress in motion",
    summary:
      "Lightweight flowing fabric designed for dynamic movement shots and statement entrances.",
    linkHref: "book.html?service=Couture%20Rentals&piece=The%20%22Gossamer%22%20Flying%20Dress"
  },
  {
    title: 'The "Siren" Mermaid Gown',
    imageSrc: "images/mermaid-gown.webp",
    imageAlt: "Couture rental gown studio photograph of a fitted mermaid silhouette gown",
    summary:
      "Sculpted silhouette ideal for studio portraits, milestones, and evening occasions.",
    linkHref: "book.html?service=Couture%20Rentals&piece=The%20%22Siren%22%20Mermaid%20Gown"
  }
];

function renderPillarsIntoDOM(container) {
  container.innerHTML = "";

  corePillars.forEach((pillar) => {
    const article = document.createElement("article");
    article.className = "pillar-card";
    article.id = pillar.id;

    const frame = document.createElement("figure");
    frame.className = "card-photo-frame";

    const img = document.createElement("img");
    img.src = pillar.imageSrc;
    img.alt = pillar.imageAlt;

    frame.appendChild(img);

    const h2 = document.createElement("h2");
    h2.textContent = pillar.heading;

    const p = document.createElement("p");
    p.textContent = pillar.summary;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "card-action-btn";
    button.textContent = pillar.ctaLabel;
    button.addEventListener("click", () => {
      loadViewInDOM(pillar.view, true);
    });

    const pageLink = document.createElement("a");
    pageLink.href = pillar.pageHref;
    pageLink.className = "card-action-btn";
    pageLink.textContent = `Open ${pillar.heading} Page`;

    article.append(frame, h2, p, button, pageLink);
    container.appendChild(article);
  });
}

function renderSubpageCards(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = "pillar-card";

    const frame = document.createElement("figure");
    frame.className = "card-photo-frame";

    const img = document.createElement("img");
    img.src = item.imageSrc;
    img.alt = item.imageAlt;
    frame.appendChild(img);

    const h2 = document.createElement("h2");
    h2.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.summary;

    const link = document.createElement("a");
    link.href = item.linkHref;
    link.className = "card-action-btn";
    link.textContent = "Select & Book";

    article.append(frame, h2, p, link);
    container.appendChild(article);
  });
}

function renderBookingForm(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const preselectedService = params.get("service") || "Photography Studio";
  const preselectedPiece = params.get("piece") || "";

  container.innerHTML = `
    <h3>Booking &amp; Inquiry Form</h3>
    <p>Complete your details below or call +263 786 231 725 to confirm availability at Avondale or Gweru.</p>
    <form id="luxeBookingForm" class="booking-form">
      <div class="form-row">
        <label for="clientName">Full Name</label>
        <input type="text" id="clientName" name="clientName" required placeholder="Your full name" />
      </div>
      <div class="form-row">
        <label for="clientPhone">Phone / WhatsApp</label>
        <input type="tel" id="clientPhone" name="clientPhone" required placeholder="e.g. +263 786 231 725" />
      </div>
      <div class="form-row">
        <label for="branchSelect">Preferred Branch</label>
        <select id="branchSelect" name="branchSelect">
          <option value="Avondale — 5 Kenny Road, Pinnacle Park Mall">Avondale — 5 Kenny Road, Pinnacle Park Mall</option>
          <option value="Gweru — Dawn House, 7th Street">Gweru — Dawn House, 7th Street</option>
        </select>
      </div>
      <div class="form-row">
        <label for="serviceSelect">Service</label>
        <input type="text" id="serviceSelect" name="serviceSelect" value="${preselectedService}" />
      </div>
      <div class="form-row">
        <label for="pieceInput">Gown / Package / Notes</label>
        <input type="text" id="pieceInput" name="pieceInput" value="${preselectedPiece}" placeholder="Optional gown name, date, or event details" />
      </div>
      <button type="submit" class="btn-explore">Submit Booking Request</button>
    </form>
    <div id="bookingConfirmation" class="dynamic-meta" aria-live="polite"></div>
  `;

  const form = document.getElementById("luxeBookingForm");
  const confirmation = document.getElementById("bookingConfirmation");

  if (form && confirmation) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("clientName").value.trim();
      const branch = document.getElementById("branchSelect").value;
      const service = document.getElementById("serviceSelect").value.trim();
      const notes = document.getElementById("pieceInput").value.trim();

      confirmation.innerHTML = `
        <p style="margin-top: 1rem;">
          <strong>Booking request prepared:</strong> ${name} requested <strong>${service}</strong>
          at <strong>${branch}</strong>${notes ? ` (${notes})` : ""}. Contact <strong>+263 786 231 725</strong> to finalize.
        </p>
      `;
    });
  }
}

function loadViewInDOM(viewKey, shouldScroll = false) {
  const panel = document.getElementById("dynamicViewContainer");
  const navLinks = document.querySelectorAll("#primaryNav a");
  const data = studioSections[viewKey] || studioSections.home;

  if (panel) {
    panel.innerHTML = `
      <h3>${data.title}</h3>
      <p>${data.description}</p>
      <p class="dynamic-meta">${data.details}</p>
    `;
  }

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.view === viewKey);
  });

  if (shouldScroll && panel) {
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const pillarsContainer = document.getElementById("pillarsContainer");
  const dynamicPanel = document.getElementById("dynamicViewContainer");

  if (pillarsContainer) {
    renderPillarsIntoDOM(pillarsContainer);
  }

  renderSubpageCards("photographyContainer", photographySessions);
  renderSubpageCards("rentalsContainer", rentalPieces);
  renderBookingForm("bookingContainer");

  if (dynamicPanel) {
    const initialView = window.location.hash.replace("#", "") || "home";
    loadViewInDOM(studioSections[initialView] ? initialView : "home", false);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("open");
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetView = link.dataset.view;
        if (targetView && dynamicPanel) {
          event.preventDefault();
          loadViewInDOM(targetView, true);
          window.history.replaceState(null, "", `#${targetView}`);
        }
        menuToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("open");
      });
    });
  }
});
// ```[cite: 3]

// ### How It Works Across All Pages
// * **Home (`index.html`):** Renders `#pillarsContainer` with your `.avif` and `.webp` images, lets visitors either preview details in `#dynamicViewContainer` or jump straight to `photography.html`, `rentals.html`, and `book.html`[cite: 3].
// * **Sub-pages (`photography.html`, `rentals.html`, `book.html`):** Automatically populates whichever target container exists on that page (`#photographyContainer`, `#rentalsContainer`, or `#bookingContainer`) and pre-fills `service` and `piece` query parameters on `book.html`.
// * **Navigation links:** If a nav link has `data-view` and `#dynamicViewContainer` exists on the page, it switches the DOM panel in place; if a nav link points to another `.html` file without `data-view`, it navigates normally to that page[cite: 3].

// Would you like to test this in your browser next, or add form styling in `styles.css` for `book.html`?