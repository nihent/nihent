(() => {
  const $ = (id) => document.getElementById(id);
  $("name").textContent = siteContent.name;
  $("intro").textContent = siteContent.intro;
  $("aboutText").textContent = siteContent.about;
  $("oneLine").textContent = `“${siteContent.oneLine}”`;

  const fill = (id, items, className) => {
    $(id).innerHTML = items.map(item => `<div class="${className}">${item}</div>`).join("");
  };
  fill("personalityList", siteContent.personality, "tag");
  fill("loveList", siteContent.love, "simple-item");
  fill("enjoyList", siteContent.enjoy, "simple-item");
  fill("valuesList", siteContent.values, "value");

  $("favouritesList").innerHTML = siteContent.favourites.map(([category, value]) =>
    `<div class="favourite-row"><span>${category}</span><span>${value}</span></div>`
  ).join("");

  const iconPaths = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><path d="M17.5 6.5h.01"></path>',
    x: '<path d="M4 4l16 16M20 4L4 20"></path>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19.9 5a4.8 4.8 0 0 0-.1-3S18.6 1.7 15 4a13 13 0 0 0-6 0C5.4 1.7 4.2 2 4.2 2A4.8 4.8 0 0 0 4.1 5 5.2 5.2 0 0 0 2.7 8.7c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18.1V22"></path>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path>'
  };
  $("socialLinks").innerHTML = siteContent.socials.map(s =>
    `<a class="social-link" href="${s.url}" ${s.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
      <svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[s.icon] || ""}</svg><span>${s.name}</span>
    </a>`
  ).join("");

  const nav = $("floatingNav");
  const hero = $("home");
  const navLinks = [...nav.querySelectorAll("a")];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href")));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const updateNav = () => nav.classList.toggle("visible", hero.getBoundingClientRect().bottom < 0);
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => section && activeObserver.observe(section));
})();
