const navLinks = document.querySelectorAll(".nav-links a");
const navMenu = document.querySelector(".nav-links");
const menuToggle = document.querySelector(".menu-toggle");
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const backToTop = document.querySelector(".back-to-top");
const contactForm = document.querySelector(".contact-form");
const copyEmailButton = document.querySelector(".copy-email");
const modal = document.querySelector(".project-modal");
const modalClose = document.querySelector(".modal-close");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalList = document.querySelector("#modal-list");
const visibleProjectLimit = 6;

const projectDetails = {
  traveloop: {
    category: "Web",
    title: "TRAVELOOP Website",
    description:
      "TRAVELOOP is a smart travel and tour booking website that allows users to explore destinations, discover resorts and accommodations, book tours, and manage travel plans through a convenient and user-friendly platform.",
    points: [
      "Personalized travel recommendations",
      "Seamless reservation services",
      "Efficient booking experience for confident vacation planning",
    ],
  },
  onetagumvision: {
    category: "Design",
    title: "ONETAGUMVISION User Manual",
    description:
      "Onetagumvision user manual to help city government engineers in using the ONETAGUMVISION SYSTEM.",
    points: [
      "User guide for city government engineers",
      "System workflow reference",
      "Manual prototype prepared in Figma",
    ],
  },
  brand: {
    category: "Design",
    title: "Brand Identity System",
    description:
      "A modular brand foundation built around flexible visuals, practical documentation, and launch-ready files.",
    points: ["Moodboards and style direction", "Color and typography system", "Social launch templates"],
  },
  cms: {
    category: "Web",
    title: "Portfolio CMS Redesign",
    description:
      "A streamlined portfolio structure that makes it easier to publish case studies and keep media organized.",
    points: ["Responsive case-study pages", "Reusable project blocks", "Improved content workflow"],
  },
  interior: {
    category: "Design",
    title: "Interior Campaign Art",
    description:
      "A visual campaign concept for interiors, combining calm layouts with energetic accent artwork.",
    points: ["Campaign concept", "Large-format art direction", "Social content adaptations"],
  },
  booking: {
    category: "Web",
    title: "Studio Booking Flow",
    description:
      "A clear appointment path designed to reduce friction from first interest through confirmed booking.",
    points: ["Step-by-step form flow", "Validation and status messages", "Mobile-first interface"],
  },
  editorial: {
    category: "Writing",
    title: "Editorial Story Kit",
    description:
      "A content kit that turns a broad launch idea into useful copy blocks, story angles, and article outlines.",
    points: ["Messaging framework", "Article outlines", "Reusable landing-page copy"],
  },
  event: {
    category: "Web",
    title: "Event Landing Page",
    description:
      "A practical event page with fast scanning, visible calls to action, and space for sponsors or partners.",
    points: ["Agenda and speaker sections", "Ticket call to action", "Accessible page structure"],
  },
  certificateGis: {
    category: "Certificates",
    title: "Capstone Project Exhibit 2026",
    description:
      "Certificate of participation for presenting A GIS-Driven Platform for Project Monitoring and Visualization for the City Government of Tagum.",
    points: [
      "BSIT and BSIS Capstone Project Exhibit 2026",
      "Presented on June 1, 2026",
      "Guided by Engr. Jonilyn Dabalos",
    ],
  },
};

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const applyProjectFilter = (filter) => {
  projectCards.forEach((card, index) => {
    const shouldShow = filter === "all" ? index < visibleProjectLimit : card.dataset.category === filter;
    card.classList.toggle("hidden", !shouldShow);
  });
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    applyProjectFilter(filter);
  });
});

applyProjectFilter("all");

document.querySelectorAll(".project-details").forEach((button) => {
  button.addEventListener("click", () => {
    const details = projectDetails[button.dataset.project];
    if (!details) return;

    modalCategory.textContent = details.category;
    modalTitle.textContent = details.title;
    modalDescription.textContent = details.description;
    modalList.replaceChildren(
      ...details.points.map((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        return item;
      })
    );

    document.body.classList.add("modal-open");
    modal.showModal();
  });
});

modalClose.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

copyEmailButton.addEventListener("click", async () => {
  const email = copyEmailButton.dataset.email;

  try {
    await navigator.clipboard.writeText(email);
    copyEmailButton.textContent = "Email copied";
  } catch {
    copyEmailButton.textContent = email;
  }

  window.setTimeout(() => {
    copyEmailButton.textContent = "Copy email";
  }, 2200);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = [...contactForm.querySelectorAll("input, textarea")];
  const status = contactForm.querySelector(".form-status");
  let isValid = true;

  fields.forEach((field) => {
    const label = field.closest("label");
    const error = label.querySelector("small");
    const value = field.value.trim();
    let message = "";

    if (!value) {
      message = "This field is required.";
    } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = "Enter a valid email address.";
    }

    label.classList.toggle("invalid", Boolean(message));
    error.textContent = message;
    isValid = isValid && !message;
  });

  if (!isValid) {
    status.textContent = "";
    return;
  }

  status.textContent = "Thanks, your message is ready. Shirley will get back to you soon.";
  contactForm.reset();
});
