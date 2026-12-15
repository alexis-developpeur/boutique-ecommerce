const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.classList.toggle("active", !isExpanded);
  mainNav.classList.toggle("open", !isExpanded);
});

mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.classList.remove("active");
  mainNav.classList.remove("open");
}));

document.querySelector("[data-current-year]").textContent = new Date().getFullYear();

const contactClockTime = document.querySelector("#contact-clock-time");
if (contactClockTime) {
  const hourHand = document.querySelector(".contact-clock-hour");
  const minuteHand = document.querySelector(".contact-clock-minute");
  const secondHand = document.querySelector(".contact-clock-second");

  function updateContactClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const pad = value => String(value).padStart(2, "0");
    const localTime = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

    hourHand.style.transform = `rotate(${((hours % 24) + minutes / 60 + seconds / 3600) * 15}deg)`;
    minuteHand.style.transform = `rotate(${(minutes + seconds / 60) * 6}deg)`;
    secondHand.style.transform = `rotate(${seconds * 6}deg)`;
    contactClockTime.dateTime = localTime;
    contactClockTime.textContent = localTime;
  }

  updateContactClock();
  window.setInterval(updateContactClock, 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateContactClock();
  });
}

const aboutStory = document.querySelector(".about-story");
if (aboutStory) {
  document.body.classList.add("reveal-enabled");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    aboutStory.classList.add("is-visible");
  } else {
    const storyObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          storyObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    storyObserver.observe(aboutStory);
  }
}

const faqPage = document.querySelector(".page-faq");
if (faqPage) {
  const search = document.querySelector("#faq-search");
  const filters = [...document.querySelectorAll("[data-faq-filter]")];
  const items = [...document.querySelectorAll(".faq-item")];
  const groups = [...document.querySelectorAll(".faq-group")];
  const resultCount = document.querySelector("#faq-result-count");
  const emptyState = document.querySelector("#faq-empty");
  let activeFaqCategory = "all";

  function filterFaq() {
    const query = search.value.trim().toLowerCase();
    let visibleCount = 0;

    items.forEach(item => {
      const categoryMatches = activeFaqCategory === "all" || item.dataset.category === activeFaqCategory;
      const textMatches = !query || item.textContent.toLowerCase().includes(query);
      item.hidden = !categoryMatches || !textMatches;
      if (!item.hidden) visibleCount += 1;
    });

    groups.forEach(group => {
      group.hidden = ![...group.querySelectorAll(".faq-item")].some(item => !item.hidden);
    });

    resultCount.textContent = `${visibleCount} question${visibleCount === 1 ? "" : "s"}`;
    emptyState.hidden = visibleCount > 0;
  }

  filterFaq();
  search.addEventListener("input", filterFaq);
  filters.forEach(button => button.addEventListener("click", () => {
    activeFaqCategory = button.dataset.faqFilter;
    filters.forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle("is-active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    filterFaq();
  }));

  document.addEventListener("keydown", event => {
    const target = event.target;
    const isTyping = target instanceof HTMLElement &&
      (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
    if (event.key === "/" && !isTyping) {
      event.preventDefault();
      search.focus();
    }
  });

  faqPage.classList.add("faq-animations-enabled");
  const reduceFaqMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceFaqMotion || !("IntersectionObserver" in window)) {
    groups.forEach(group => group.classList.add("is-visible"));
  } else {
    const faqObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          faqObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    groups.forEach(group => faqObserver.observe(group));
  }
}
