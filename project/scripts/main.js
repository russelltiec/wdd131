const STORAGE_KEY = "luxeStudioBookings";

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

function getSavedBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

function saveBookingToStorage(booking) {
  const existing = getSavedBookings();
  const updated = [booking, ...existing];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

function clearSavedBookings() {
  localStorage.removeItem(STORAGE_KEY);
}

function createCardElement(item, options = {}) {
  const article = document.createElement("article");
  article.className = "pillar-card";
  if (item.id) {
    article.id = `${item.id}`;
  }

  const frame = document.createElement("figure");
  frame.className = "card-photo-frame";

  const img = document.createElement("img");
  img.src = `${item.imageSrc}`;
  img.alt = `${item.imageAlt}`;
  img.loading = "lazy";
  frame.appendChild(img);

  const heading = document.createElement("h2");
  heading.textContent = `${item.heading || item.title}`;

  const summary = document.createElement("p");
  summary.textContent = `${item.summary}`;

  article.append(frame, heading, summary);

  if (options.includePreviewButton && item.view) {
    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "card-action-btn";
    previewBtn.textContent = `${item.ctaLabel}`;
    previewBtn.addEventListener("click", () => {
      loadViewInDOM(item.view, true);
    });
    article.appendChild(previewBtn);
  }

  const actionLink = document.createElement("a");
  actionLink.href = `${item.pageHref || item.linkHref}`;
  actionLink.className = "card-action-btn";
  actionLink.textContent = options.includePreviewButton
    ? `Open ${item.heading} Page`
    : "Select & Book";

  article.appendChild(actionLink);
  return article;
}

function renderPillarsIntoDOM(container) {
  container.innerHTML = "";

  const cards = corePillars.map((pillar) =>
    createCardElement(pillar, { includePreviewButton: true })
  );

  cards.forEach((card) => {
    container.appendChild(card);
  });
}

function renderSubpageCards(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  const cards = items.map((item) => createCardElement(item));
  cards.forEach((card) => {
    container.appendChild(card);
  });
}

function renderSavedBookingsList(listEl, bookings) {
  if (!listEl) return;

  if (!bookings.length) {
    listEl.innerHTML = `<li class="saved-booking-item">No saved booking requests yet. Submit the form above to save one locally.</li>`;
    return;
  }

  const markup = bookings
    .map((entry) => {
      const notesPart = entry.notes ? ` &bull; Notes: ${entry.notes}` : "";
      const datePart = entry.preferredDate ? ` &bull; Date: ${entry.preferredDate}` : "";
      return `
        <li class="saved-booking-item">
          <strong>${entry.name}</strong> (${entry.phone}) &mdash; <strong>${entry.service}</strong> at ${entry.branch}${datePart}${notesPart}
        </li>
      `;
    })
    .join("");

  listEl.innerHTML = markup;
}

function renderBookingForm(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const preselectedService = params.get("service") || "Photography Studio";
  const preselectedPiece = params.get("piece") || "";
  const serviceOptions = [
    "Photography Studio",
    "Maternity Photography",
    "Editorial Photography",
    "Couples Photography",
    "Couture Rentals",
    "Event Management"
  ];

  const hasMatchingService = serviceOptions.some(
    (option) => option.toLowerCase() === preselectedService.toLowerCase()
  );
  const normalizedServices = hasMatchingService
    ? serviceOptions
    : [preselectedService, ...serviceOptions];

  const serviceSelectMarkup = normalizedServices
    .map((option) => {
      const isSelected = option.toLowerCase() === preselectedService.toLowerCase();
      return `<option value="${option}" ${isSelected ? "selected" : ""}>${option}</option>`;
    })
    .join("");

  container.innerHTML = `
    <h3>Booking &amp; Inquiry Form</h3>
    <p>Complete your details below or call +263 786 231 725 to confirm availability at Avondale or Gweru.</p>
    <form id="luxeBookingForm" class="booking-form" novalidate>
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
        <select id="branchSelect" name="branchSelect" required>
          <option value="Avondale — 5 Kenny Road, Pinnacle Park Mall">Avondale — 5 Kenny Road, Pinnacle Park Mall</option>
          <option value="Gweru — Dawn House, 7th Street">Gweru — Dawn House, 7th Street</option>
        </select>
      </div>
      <div class="form-row">
        <label for="serviceSelect">Service</label>
        <select id="serviceSelect" name="serviceSelect" required>
          ${serviceSelectMarkup}
        </select>
      </div>
      <div class="form-row">
        <label for="preferredDate">Preferred Date</label>
        <input type="date" id="preferredDate" name="preferredDate" required />
      </div>
      <div class="form-row form-notes">
        <label for="pieceInput">Gown / Package / Notes</label>
        <input type="text" id="pieceInput" name="pieceInput" value="${preselectedPiece}" placeholder="Optional gown name, fitting request, or event details" />
      </div>
      <button type="submit" class="btn-explore">Submit Booking Request</button>
    </form>
    <div id="bookingConfirmation" class="dynamic-meta" aria-live="polite"></div>
    <div class="saved-bookings">
      <div class="saved-bookings-header">
        <h3>Saved Booking Requests</h3>
        <button type="button" id="clearBookingsBtn" class="btn-secondary">Clear Saved Requests</button>
      </div>
      <ul id="savedBookingsList" class="saved-bookings-list"></ul>
    </div>
  `;

  const form = document.getElementById("luxeBookingForm");
  const confirmation = document.getElementById("bookingConfirmation");
  const savedList = document.getElementById("savedBookingsList");
  const clearBtn = document.getElementById("clearBookingsBtn");

  renderSavedBookingsList(savedList, getSavedBookings());

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      clearSavedBookings();
      renderSavedBookingsList(savedList, []);
      if (confirmation) {
        confirmation.innerHTML = `<p class="booking-status">Saved booking requests cleared from local storage.</p>`;
      }
    });
  }

  if (form && confirmation) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("clientName").value.trim();
      const phone = document.getElementById("clientPhone").value.trim();
      const branch = document.getElementById("branchSelect").value;
      const service = document.getElementById("serviceSelect").value.trim();
      const preferredDate = document.getElementById("preferredDate").value;
      const notes = document.getElementById("pieceInput").value.trim();

      if (!name || !phone || !preferredDate) {
        confirmation.innerHTML = `
          <p class="booking-status">
            <strong>Please complete all required fields:</strong> Full name, phone/WhatsApp number, and preferred date are required.
          </p>
        `;
        return;
      }

      const newBooking = {
        name,
        phone,
        branch,
        service,
        preferredDate,
        notes
      };

      const updatedBookings = saveBookingToStorage(newBooking);
      renderSavedBookingsList(savedList, updatedBookings);

      const notesLabel = notes ? ` (${notes})` : "";
      confirmation.innerHTML = `
        <p class="booking-status">
          <strong>Booking request saved:</strong> ${name} (${phone}) requested <strong>${service}</strong>
          for <strong>${preferredDate}</strong> at <strong>${branch}</strong>${notesLabel}. Contact <strong>+263 786 231 725</strong> to finalize.
        </p>
      `;

      form.reset();
      document.getElementById("serviceSelect").value = service;
      document.getElementById("pieceInput").value = notes;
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
    const isMatch = link.dataset.view === viewKey;
    link.classList.toggle("active", isMatch);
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
    const validView = studioSections[initialView] ? initialView : "home";
    loadViewInDOM(validView, false);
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