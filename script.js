// ===== Mobile menu dropdown =====
function initMenu() {
  const btn = document.querySelector(".menu-icon");
  const menu = document.querySelector("nav .right");
  if (!btn || !menu) return;

  function setOpen(open) {
    menu.classList.toggle("active", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.innerHTML = open ? "&#10005;" : "&#9776;";
  }

  btn.addEventListener("click", function () {
    setOpen(!menu.classList.contains("active"));
  });

  // close after tapping a link
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      setOpen(false);
    });
  });

  // close when tapping outside
  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });

  // reset when going back to desktop width
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) setOpen(false);
  });
}

// ===== Typed.js: hero text animation =====
function initTyped() {
  if (typeof Typed === "undefined" || !document.getElementById("element"))
    return;

  new Typed("#element", {
    strings: [
      "Web Developer",
      "Data Scientist",
      "Web Designer",
      "Video Editor",
    ],
    typeSpeed: 50,
  });
}

// ===== Certificates: click to bring a certificate to the front =====
function initCertificates() {
  const items = document.querySelectorAll(".cert-item");
  const box = document.getElementById("cert-lightbox");
  if (!items.length || !box) return;

  document.body.appendChild(box); // keep it outside any animated section
  const img = document.getElementById("lb-img");
  const caption = document.getElementById("lb-caption");
  let current = 0;

  function show(i) {
    current = (i + items.length) % items.length;
    const src = items[current].querySelector("img");
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    caption.textContent =
      src.alt + "  (" + (current + 1) + "/" + items.length + ")";
  }
  function open(i) {
    show(i);
    box.classList.add("open");
    box.setAttribute("aria-hidden", "false");
    document.body.classList.add("lb-open");
  }
  function close() {
    box.classList.remove("open");
    box.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lb-open");
  }

  items.forEach(function (el, i) {
    el.addEventListener("click", function () {
      open(i);
    });
  });
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-next").addEventListener("click", function () {
    show(current + 1);
  });
  box.querySelector(".lb-prev").addEventListener("click", function () {
    show(current - 1);
  });
  box.addEventListener("click", function (e) {
    if (e.target === box) close();
  });
  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
  });
}

// ===== Contact form: EmailJS =====
function initContactForm() {
  // Paste your own values from the EmailJS dashboard
  const PUBLIC_KEY = "BJZbwoe2t-qrYCXjV";
  const SERVICE_ID = "service_zhvwxvg";
  const TEMPLATE_ID = "template_rmoapxo";

  const form = document.getElementById("contact-form");
  const btn = document.getElementById("contact-btn");
  const status = document.getElementById("form-status");
  if (!form || typeof emailjs === "undefined") return;

  emailjs.init({ publicKey: PUBLIC_KEY });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = "Sending...";
    status.textContent = "";

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form)
      .then(function () {
        status.textContent =
          "Thank you! Your message has been sent. I will reply soon.";
        status.className = "text-center form-success";
        form.reset();
      })
      .catch(function (err) {
        console.error("EmailJS error:", err);
        status.textContent =
          "Could not send: " + (err.text || err.message || "unknown error");
        status.className = "text-center form-error";
      })
      .finally(function () {
        btn.disabled = false;
        btn.innerHTML = "Send Mail to <b>Umar</b>";
      });
  });
}

// ===== Visual effects: reveal on scroll, progress bar, active link, back-to-top =====
function initEffects() {
  document.documentElement.classList.add("js");

  // reveal sections as they scroll into view
  const targets = document.querySelectorAll("main > section, footer");
  targets.forEach(function (el) {
    el.classList.add("reveal");
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    targets.forEach(function (el) {
      io.observe(el);
    });
  } else {
    targets.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // progress bar + back-to-top button
  const bar = document.createElement("div");
  bar.id = "scroll-progress";
  document.body.appendChild(bar);

  const topBtn = document.createElement("button");
  topBtn.id = "back-to-top";
  topBtn.type = "button";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.innerHTML = "&#8593;";
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(topBtn);

  const nav = document.querySelector("nav");
  const links = document.querySelectorAll('nav .right a[href^="#"]');
  const anchors = Array.from(links).map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  });
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    topBtn.classList.toggle("show", y > 400);
    if (nav) nav.classList.toggle("scrolled", y > 10);

    let current = 0;
    anchors.forEach(function (el, i) {
      if (el && el.getBoundingClientRect().top <= 140) current = i;
    });
    links.forEach(function (a, i) {
      a.classList.toggle("active", i === current);
    });
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );
  onScroll();
}

// ===== Motion layer: preloader, cursor glow, staggered reveal, card tilt =====
function initPreloader() {
  const el = document.createElement("div");
  el.id = "preloader";
  el.innerHTML =
    '<div class="loader-ring"></div><div class="loader-text">UMAR</div>';
  document.body.appendChild(el);

  let done = false;
  function hide() {
    if (done) return;
    done = true;
    el.classList.add("hide");
    setTimeout(function () {
      el.remove();
    }, 700);
  }
  if (document.readyState === "complete") setTimeout(hide, 500);
  else
    window.addEventListener("load", function () {
      setTimeout(hide, 400);
    });
  setTimeout(hide, 2500); // safety net
}

function initMotion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // staggered reveal for cards, footer columns and social icons
  const items = document.querySelectorAll(
    "main .row > .col-12.col-md-6, .footer > div, .social-links a",
  );
  items.forEach(function (el, i) {
    el.classList.add("reveal-item");
    el.style.transitionDelay = (i % 4) * 120 + "ms";
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  if (reduce || !mouse) return;

  // cursor spotlight
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);
  window.addEventListener(
    "mousemove",
    function (e) {
      glow.style.transform =
        "translate(" + e.clientX + "px," + e.clientY + "px)";
      glow.classList.add("on");
    },
    { passive: true },
  );
  document.addEventListener("mouseleave", function () {
    glow.classList.remove("on");
  });

  // 3D tilt on project cards
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        "perspective(800px) rotateX(" +
        -y * 8 +
        "deg) rotateY(" +
        x * 8 +
        "deg) translateY(-8px)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });
}

// ===== Motion layer: loader, particles, cursor glow, card tilt, staggered reveal =====
function initMotion() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // preloader
  const loader = document.getElementById("loader");
  if (loader) {
    const hide = function () {
      setTimeout(function () {
        loader.classList.add("hide");
      }, 500);
    };
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide);
  }

  // staggered reveal for project cards
  const items = document.querySelectorAll("#projects ~ section .col-md-6");
  items.forEach(function (el, i) {
    el.classList.add("reveal-item");
    el.style.transitionDelay = (i % 2) * 0.15 + "s";
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // 3D tilt on project cards
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const r = card.getBoundingClientRect();
      card.style.setProperty(
        "--ry",
        ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg",
      );
      card.style.setProperty(
        "--rx",
        (0.5 - (e.clientY - r.top) / r.height) * 8 + "deg",
      );
    });
    card.addEventListener("mouseleave", function () {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });

  if (reduce) return;

  // cursor glow (mouse devices)
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const glow = document.createElement("div");
    glow.id = "cursor-glow";
    document.body.appendChild(glow);
    let gx = 0,
      gy = 0,
      tx = 0,
      ty = 0;
    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      glow.style.opacity = 1;
    });
    (function follow() {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      glow.style.transform = "translate(" + gx + "px," + gy + "px)";
      requestAnimationFrame(follow);
    })();
  }

  // particle network background
  const cv = document.createElement("canvas");
  cv.id = "bg-canvas";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  let w,
    h,
    pts = [],
    mouse = { x: -999, y: -999 };

  function resize() {
    w = cv.width = window.innerWidth;
    h = cv.height = window.innerHeight;
    const n = Math.min(70, Math.floor(w / 22));
    pts = Array.from({ length: n }, function () {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      };
    });
  }
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  resize();

  (function draw() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillStyle = "rgba(170,107,228,0.7)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j],
            d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 130) {
            ctx.strokeStyle = "rgba(156,151,241," + 0.22 * (1 - d / 130) + ")";
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 160) {
          ctx.strokeStyle = "rgba(170,107,228," + 0.4 * (1 - dm / 160) + ")";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  })();
}

// ===== Run everything once the page is ready =====
// Each feature is wrapped so an error in one can never stop the others.
document.addEventListener("DOMContentLoaded", function () {
  [
    initPreloader,
    initMenu,
    initTyped,
    initCertificates,
    initContactForm,
    initEffects,
    initMotion,
  ].forEach(function (fn) {
    try {
      fn();
    } catch (err) {
      console.error(fn.name + " failed:", err);
    }
  });
});
