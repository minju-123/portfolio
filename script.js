(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  var yearEl = document.getElementById("year");
  var form = document.getElementById("contactForm");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setNavOpen(open) {
    if (!header || !navToggle || !siteNav) return;
    header.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  if (navToggle && header) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!header.classList.contains("is-open"));
    });
  }

  if (siteNav) {
    siteNav.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.tagName === "A" && window.innerWidth <= 768) {
        setNavOpen(false);
      }
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) setNavOpen(false);
  });

  /* Scroll reveal for project cards */
  var revealNodes = document.querySelectorAll("[data-reveal]");
  if (revealNodes.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.1 }
    );
    revealNodes.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealNodes.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Contact form */
  if (form) {
    var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var messageInput = document.getElementById("message");
    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");
    var messageError = document.getElementById("messageError");
    var formStatus = document.getElementById("formStatus");

    function showError(el, msg) {
      if (!el) return;
      el.textContent = msg;
      el.hidden = false;
    }

    function clearError(el) {
      if (!el) return;
      el.textContent = "";
      el.hidden = true;
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (formStatus) {
        formStatus.textContent = "";
        formStatus.classList.remove("is-error");
      }

      clearError(nameError);
      clearError(emailError);
      clearError(messageError);

      var name = nameInput ? nameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var message = messageInput ? messageInput.value.trim() : "";
      var ok = true;

      if (!name) {
        showError(nameError, "이름을 입력해 주세요.");
        ok = false;
      }
      if (!email) {
        showError(emailError, "이메일을 입력해 주세요.");
        ok = false;
      } else if (!isValidEmail(email)) {
        showError(emailError, "올바른 이메일 형식인지 확인해 주세요.");
        ok = false;
      }
      if (!message) {
        showError(messageError, "메시지를 입력해 주세요.");
        ok = false;
      }

      if (!ok) return;

      if (formStatus) {
        formStatus.textContent =
          "전송되었습니다. (데모: 실제 서버 연동 시 백엔드나 폼 서비스에 연결하세요.)";
        formStatus.classList.remove("is-error");
      }
      form.reset();
    });
  }
})();
