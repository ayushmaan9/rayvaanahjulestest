/*
/js/main.js (V6.1 - FINAL SCRIPT with Welcome-Popup)
This single file controls all site interactivity:
- Mobile Navigation
- Header Scroll Effect
- FAB System (Pill Toggle)
- Modal System (Query & Exit-Intent)
- Scroll Animations
- FAQ Accordion
- CTA Buttons
- NEW: Welcome Popup on Homepage
*/

document.addEventListener("DOMContentLoaded", () => {
  
  // --- 1. HEADER SCROLL EFFECT ---
  const header = document.querySelector(".header");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }

  // --- 2. MOBILE NAVIGATION ---
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const mobileNav = document.getElementById("mobile-nav");
  const navOverlay = document.getElementById("mobile-nav-overlay");

  function openNav() {
    if (mobileNav) mobileNav.classList.add("active");
    if (navOverlay) navOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeNav() {
    if (mobileNav) mobileNav.classList.remove("active");
    if (navOverlay) navOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (navToggle) navToggle.addEventListener("click", openNav);
  if (navClose) navClose.addEventListener("click", closeNav);
  if (navOverlay) navOverlay.addEventListener("click", closeNav);

  // --- 3. FAB (FLOATING ACTION BUTTON) SYSTEM ---
  const fabToggle = document.getElementById("fab-toggle");
  const fabWrapper = document.querySelector(".fab-wrapper");

  if (fabToggle && fabWrapper) {
    fabToggle.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent click from bubbling to document
      fabWrapper.classList.toggle("active");
    });
    document.addEventListener("click", (e) => {
      if (!fabWrapper.contains(e.target) && fabWrapper.classList.contains("active")) {
        fabWrapper.classList.remove("active");
      }
    });
  }

  // --- 4. MODAL (POPUP) SYSTEM ---
  const queryModal = document.getElementById("query-modal");
  const exitModal = document.getElementById("exit-intent-modal");
  
  const queryModalClose = document.getElementById("modal-close");
  const exitModalClose = document.getElementById("exit-modal-close");
  
  // Modal Triggers
  const heroQueryBtn = document.getElementById("hero-query-btn");
  const fabFormTrigger = document.getElementById("fab-form-trigger");
  const ctaQueryBtn = document.getElementById("cta-query-btn"); // For CTA section
  const emiLeadBtn = document.getElementById("emi-lead-btn"); // For EMI Calculator

  let activeModal = null;

  function openModal(modalEl) {
    if (!modalEl) return;
    if (activeModal) closeModal(); // Close any other modal
    
    modalEl.classList.add("active");
    activeModal = modalEl;
    document.body.style.overflow = "hidden";
    if (fabWrapper) fabWrapper.classList.remove("active");
  }

  // Make closeModal global so form.js can access it
  window.closeModal = function() {
    if (!activeModal) return;
    activeModal.classList.remove("active");
    activeModal = null;
    document.body.style.overflow = "";
  }

  // -- Triggers for "Quick Query" Modal --
  if (heroQueryBtn) heroQueryBtn.addEventListener("click", () => openModal(queryModal));
  if (fabFormTrigger) fabFormTrigger.addEventListener("click", () => openModal(queryModal));
  if (ctaQueryBtn) ctaQueryBtn.addEventListener("click", () => openModal(queryModal));
  if (emiLeadBtn) emiLeadBtn.addEventListener("click", () => openModal(queryModal));

  // -- Close Button Listeners --
  if (queryModalClose) queryModalClose.addEventListener("click", window.closeModal);
  if (exitModalClose) exitModalClose.addEventListener("click", window.closeModal);
  
  // -- Close on Overlay Click --
  if (queryModal) queryModal.addEventListener("click", (e) => { if (e.target === queryModal) window.closeModal(); });
  if (exitModal) exitModal.addEventListener("click", (e) => { if (e.target === exitModal) window.closeModal(); });

  // --- NEW: WELCOME POPUP (Homepage Only) ---
  // Check if we are on the homepage (index.html)
  if (document.body.classList.contains("homepage")) {
    // Don't show if already shown this session
    if (sessionStorage.getItem(CONFIG.POPUP_STORAGE_KEY) !== "true") {
      setTimeout(() => {
        // Only show if no other modal is already open
        if (!activeModal) {
          openModal(queryModal); // Open the *Quick Query* modal
          sessionStorage.setItem(CONFIG.POPUP_STORAGE_KEY, "true"); // Set flag
        }
      }, 3000); // 3-second delay
    }
  }

  // -- Exit-Intent Popup Logic (All pages EXCEPT homepage) --
  if (exitModal && !document.body.classList.contains("homepage")) {
    if (window.innerWidth > 768 && sessionStorage.getItem(CONFIG.POPUP_STORAGE_KEY) !== "true") {
      let mouseExitTriggered = false;
      document.addEventListener("mouseleave", (e) => {
        if (e.clientY < 10 && !mouseExitTriggered) {
          if (!activeModal) {
            openModal(exitModal);
            sessionStorage.setItem(CONFIG.POPUP_STORAGE_KEY, "true");
            mouseExitTriggered = true;
          }
        }
      });
    }
  }

  // --- 5. SCROLL ANIMATIONS (Fade Up) ---
  const animatedElements = document.querySelectorAll(".fade-up");
  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.dataset.delay) {
              entry.target.style.transitionDelay = entry.target.dataset.delay;
            }
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 }
    );
    animatedElements.forEach((el) => observer.observe(el));
  }
  
  // --- 6. FAQ Accordion ---
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    
    if (question && answer) {
      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        
        faqItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains("active")) {
            otherItem.classList.remove("active");
            otherItem.querySelector(".faq-answer").style.maxHeight = 0;
          }
        });
        
        if (!isActive) {
          item.classList.add("active");
          answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
          item.classList.remove("active");
          answer.style.maxHeight = 0;
        }
      });
    }
  });

});