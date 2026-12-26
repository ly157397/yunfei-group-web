(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var EMAIL = "founder@yunfeigroup.xyz";
  var CATEGORIES = {
    ai: "AI Workflows & Agent Automation",
    web: "Website / Landing Page",
    seo: "SEO Audit & Fixes",
    quant: "Quantitative & Fintech Tooling",
    advisory: "Custom System / Advisory"
  };

  var header = document.getElementById("site-header");
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("primary-nav");
  var form = document.getElementById("inquiry-form");
  var preview = document.getElementById("preview-subject");
  var copyBtn = document.getElementById("copy-email");
  var copyStatus = document.getElementById("copy-status");

  function selectedCategory() {
    var select = document.getElementById("inquiry-service");
    return select && CATEGORIES[select.value] ? select.value : "ai";
  }

  function fieldValue(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function buildInquiry() {
    var key = selectedCategory();
    var label = CATEGORIES[key] || CATEGORIES.ai;
    var subject = "Project inquiry: " + label;
    var name = fieldValue("inquiry-name");
    var email = fieldValue("inquiry-email");
    var company = fieldValue("inquiry-company");
    var budget = fieldValue("inquiry-budget");
    var brief = fieldValue("inquiry-brief");
    var lines = [
      "Hello Yunfei Group,",
      "",
      "I would like to discuss a project.",
      "",
      "Service: " + label
    ];

    if (name) lines.push("Name: " + name);
    if (email) lines.push("Email: " + email);
    if (company) lines.push("Company: " + company);
    if (budget) lines.push("Budget: " + budget);
    if (brief) {
      lines.push("");
      lines.push("Brief:");
      lines.push(brief);
    }

    lines.push("");
    lines.push("Sent from yunfeigroup.xyz");

    return { subject: subject };
  }

  function syncInquiry() {
    if (!preview) return;
    preview.textContent = buildInquiry().subject;
  }

  function setCategory(key) {
    if (!form || !CATEGORIES[key]) return;
    var select = document.getElementById("inquiry-service");
    if (select) {
      select.value = key;
      syncInquiry();
    }
  }

  function closeNav() {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  if (form) {
    form.addEventListener("change", syncInquiry);
    form.addEventListener("input", syncInquiry);

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function setFieldError(id, msg) {
      var el = document.getElementById(id);
      var err = document.getElementById("err-" + id);
      if (el) { if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); }
      if (err) err.textContent = msg || "";
      return !msg;
    }
    function validateInquiry() {
      var checks = [
        ["inquiry-name", fieldValue("inquiry-name") ? "" : "Please enter your name."],
        ["inquiry-email", EMAIL_RE.test(fieldValue("inquiry-email")) ? "" : "Please enter a valid email address."],
        ["inquiry-service", fieldValue("inquiry-service") ? "" : "Please choose a service."],
        ["inquiry-brief", fieldValue("inquiry-brief").length >= 10 ? "" : "Please add a few details (at least 10 characters)."]
      ];
      var firstBad = null;
      checks.forEach(function (c) { if (!setFieldError(c[0], c[1]) && !firstBad) firstBad = c[0]; });
      if (firstBad) { var el = document.getElementById(firstBad); if (el) el.focus(); }
      return !firstBad;
    }
    ["inquiry-name", "inquiry-email", "inquiry-service", "inquiry-brief"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", function () { setFieldError(id, ""); });
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      syncInquiry();
      if (!validateInquiry()) {
        var st = document.getElementById("form-status");
        if (st) { st.className = "form-status is-error"; st.textContent = "Please fix the highlighted fields and try again."; }
        return;
      }
      var status = document.getElementById("form-status");
      var submitBtn = document.getElementById("inquiry-submit");
      var inquiry = buildInquiry();
      var payload = {
        name: fieldValue("inquiry-name"),
        email: fieldValue("inquiry-email"),
        company: fieldValue("inquiry-company"),
        service: CATEGORIES[selectedCategory()],
        budget: fieldValue("inquiry-budget") || "Not sure yet",
        message: fieldValue("inquiry-brief"),
        _subject: inquiry.subject,
        _template: "table",
        _captcha: "false",
        _honey: fieldValue("inquiry-honey")
      };
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Sending…"; }
      if (status) { status.className = "form-status"; status.textContent = "Sending your inquiry…"; }
      fetch("https://formsubmit.co/ajax/" + EMAIL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }).then(function () {
        if (status) { status.className = "form-status is-ok"; status.textContent = "Inquiry sent. Scope reply within 1 business day."; }
        form.reset(); syncInquiry();
      }).catch(function () {
        if (status) { status.className = "form-status is-error"; status.textContent = "Sending failed. Please email " + EMAIL + " directly, or use the Copy founder email button below."; }
      }).finally(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Send inquiry"; }
      });
    });
    syncInquiry();
  }

  (function applyQueryPreselect() {
    var params = new URLSearchParams(window.location.search);
    var service = params.get("service");
    if (service && CATEGORIES[service]) setCategory(service);
    var pkg = params.get("package");
    var brief = document.getElementById("inquiry-brief");
    if (pkg && brief && !brief.value) {
      var labels = { pilot: "AI Workflow Pilot", pipeline: "AI Workflow Pipeline", "custom-system": "Custom Agent System" };
      if (labels[pkg]) brief.value = "Package: " + labels[pkg] + "\nWorkflow to automate: \nTools involved: \nTimeline: ";
    }
  })();

  document.querySelectorAll("[data-inquiry]").forEach(function (link) {
    link.addEventListener("click", function () {
      setCategory(link.getAttribute("data-inquiry"));
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var done = function () {
        if (copyStatus) copyStatus.textContent = "Copied " + EMAIL;
        copyBtn.textContent = "Email copied";
        window.setTimeout(function () {
          copyBtn.textContent = "Copy founder email";
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }

      function fallbackCopy() {
        var area = document.createElement("textarea");
        area.value = EMAIL;
        area.setAttribute("readonly", "");
        area.style.position = "absolute";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
          done();
        } catch (err) {
          if (copyStatus) copyStatus.textContent = EMAIL;
        }
        document.body.removeChild(area);
      }
    });
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  function openTechForHash() {
    var hash = window.location.hash;
    if (hash === "#engines" || hash === "#modules" || hash === "#tech-inventory") {
      var details = document.getElementById("tech-inventory");
      if (details && !details.open) {
        details.open = true;
        var target = document.querySelector(hash);
        if (target) target.scrollIntoView();
      }
    }
  }
  window.addEventListener("hashchange", openTechForHash);
  openTechForHash();

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");

  function markVisible(el) {
    el.classList.add("is-visible");
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(markVisible);
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );
    reveals.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        markVisible(el);
      } else {
        observer.observe(el);
      }
    });
  }
})();

