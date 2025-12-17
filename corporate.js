/* /js/pages/corporate.js (V6 - NEW) */
/* This script controls the animated number counters */

document.addEventListener("DOMContentLoaded", () => {
    
    // --- Number Counter Animation ---
    const achNumbers = document.querySelectorAll(".ach-number");
    const achSection = document.querySelector(".achievements-section");
    let hasAnimatedCounters = false;

    const startCount = (entry) => {
        if (entry.isIntersecting && !hasAnimatedCounters) {
            hasAnimatedCounters = true;
            achNumbers.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const stepTime = 50; // update every 50ms
                const steps = duration / stepTime;
                let increment = target / steps;
                
                // Ensure increment is at least 1
                if (increment < 1) increment = 1;

                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        clearInterval(timer);
                        counter.textContent = target.toLocaleString('en-IN') + (counter.textContent.includes('%') ? '%' : '+');
                    } else {
                        counter.textContent = Math.ceil(current).toLocaleString('en-IN') + (counter.textContent.includes('%') ? '%' : '+');
                    }
                }, stepTime);
            });
        }
    };

    if (achSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => startCount(entry));
        }, { threshold: 0.5 }); // Start when 50% of the section is visible
        observer.observe(achSection);
    }
    
    // --- FAQ Accordion (Copied from main.js) ---
    // This page has its own footer, so it also needs its own FAQ logic
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        
        if (question && answer) {
            question.addEventListener("click", () => {
                const isActive = item.classList.contains("active");
                
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains("active")) {
                        otherItem.classList.remove("active");
                        otherItem.querySelector(".faq-answer").style.maxHeight = 0;
                    }
                });
                
                // Toggle current item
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