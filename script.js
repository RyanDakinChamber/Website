const heroStates = {
  "no-site": {
    title: "Start from zero without risk.",
    copy: "We design your first draft free, then only move forward if you love it."
  },
  "bad-site": {
    title: "Turn a tired site into a lead machine.",
    copy: "We rebuild your site around speed, mobile UX, and clear enquiry actions."
  },
  "more-leads": {
    title: "Plug the leaks in your funnel.",
    copy: "We combine better pages, SEO, and AI response tools to capture more demand."
  }
};

const problemSolutions = {
  invisible: {
    title: "Fix visibility first.",
    copy: "We structure your pages around local searches and service intent so ideal customers can find you fast.",
    bullets: [
      "Location-led SEO pages",
      "Google profile support",
      "Clear enquiry CTAs on every key section"
    ]
  },
  "old-site": {
    title: "Modern site, sharper trust.",
    copy: "We redesign your website with clear offers, stronger proof, and cleaner UI so people stay and enquire.",
    bullets: ["Mobile-first redesign", "Faster load speeds", "Conversion-focused page layout"]
  },
  "wasted-leads": {
    title: "Respond faster, close more.",
    copy: "We install chatbot and follow-up automations so hot leads don't cool off while you're busy.",
    bullets: ["AI lead qualification", "Instant response journeys", "Simple CRM handoff"]
  }
};

const caseData = {
  trade: {
    name: "Local Trade Co",
    summary: "Moved from a one-page brochure site to a local lead engine in 8 weeks.",
    stats: ["Enquiries: +172%", "Quote requests: +96%", "Ranking lift: Top 3 in 6 keywords"]
  },
  consult: {
    name: "Finance Consultant",
    summary: "Reframed messaging and funnel to turn website visitors into booked consult calls.",
    stats: ["Calls booked: +121%", "Bounce rate: -38%", "Lead-to-client rate: +44%"]
  },
  beauty: {
    name: "Beauty Studio",
    summary: "Launched booking-focused pages and local SEO content for consistent monthly appointments.",
    stats: ["Bookings: +87%", "Instagram click-through: +59%", "Top 5 rankings: 11 keywords"]
  }
};

const rangeData = {
  1: { enquiries: 11, revenue: "£1,700", visibility: "+31%" },
  2: { enquiries: 17, revenue: "£2,600", visibility: "+52%" },
  3: { enquiries: 23, revenue: "£3,900", visibility: "+68%" },
  4: { enquiries: 30, revenue: "£5,300", visibility: "+83%" },
  5: { enquiries: 39, revenue: "£7,100", visibility: "+104%" }
};

const heroButtons = document.querySelectorAll(".state-btn");
const heroOutput = document.getElementById("hero-state-output");

heroButtons.forEach((button) => {
  button.addEventListener("click", () => {
    heroButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    const state = heroStates[button.dataset.state];
    heroOutput.innerHTML = `<h3>${state.title}</h3><p>${state.copy}</p>`;
  });
});

const toolButtons = document.querySelectorAll(".tool-btn");
const toolResult = document.getElementById("tool-result");

toolButtons.forEach((button) => {
  button.addEventListener("click", () => {
    toolButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const entry = problemSolutions[button.dataset.problem];

    toolResult.innerHTML = `
      <h3>${entry.title}</h3>
      <p>${entry.copy}</p>
      <ul>${entry.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>
    `;
  });
});

const growthRange = document.getElementById("growth-range");
const metricEnquiries = document.getElementById("metric-enquiries");
const metricRevenue = document.getElementById("metric-revenue");
const metricVisibility = document.getElementById("metric-visibility");

growthRange.addEventListener("input", (event) => {
  const values = rangeData[event.target.value];
  metricEnquiries.textContent = values.enquiries;
  metricRevenue.textContent = values.revenue;
  metricVisibility.textContent = values.visibility;
});

const serviceCards = document.querySelectorAll(".service-card");
serviceCards.forEach((card) => {
  const trigger = card.querySelector(".link-btn");
  trigger.addEventListener("click", () => {
    card.classList.toggle("open");
    trigger.textContent = card.classList.contains("open") ? "Collapse" : "Expand";
  });
});

const proofButtons = document.querySelectorAll(".proof-btn");
const proofOutput = document.getElementById("proof-output");

proofButtons.forEach((button) => {
  button.addEventListener("click", () => {
    proofButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCase = caseData[button.dataset.case];
    proofOutput.innerHTML = `
      <h3>${selectedCase.name}</h3>
      <p>${selectedCase.summary}</p>
      <div class="proof-stats">
        ${selectedCase.stats.map((stat) => `<span><strong>${stat}</strong></span>`).join("")}
      </div>
    `;
  });
});

const form = document.querySelector(".contact-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button[type='submit']");
  button.textContent = "Sent ✓";
  button.disabled = true;
});
