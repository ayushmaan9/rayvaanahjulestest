/* /js/form.js (V6 - Final with Bug Fix) */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lead-form").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitButton = form.querySelector('button[type="submit"]');
      if (!submitButton) return;

      const originalButtonText = submitButton.textContent || "Submit";
      submitButton.textContent = "Sending...";
      submitButton.disabled = true;

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      data.formSource = form.id || "Unknown Form";

      try {
        if (typeof CONFIG === 'undefined' || !CONFIG.API_ENDPOINT || CONFIG.API_ENDPOINT === "https://your-render-backend-url.onrender.com/api/lead") {
          throw new Error("CONFIG.API_ENDPOINT is not set. Please update js/config.js");
        }
        
        const response = await fetch(CONFIG.API_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error(`Server Error: ${response.statusText}`);
        }

        await response.json();
        
        alert("Thank you! Your query has been received. We will contact you shortly.");
        form.reset();
        
        // BUG FIX: Look for .modal-card and use global closeModal
        if (form.closest(".modal-card")) {
          if (typeof window.closeModal === 'function') {
            window.closeModal();
          } else {
            console.error("closeModal() function not found. Make sure main.js is loaded.");
            form.closest(".modal-overlay").classList.remove("active");
          }
        }

      } catch (error) {
        console.error("Form submission error:", error);
        alert("There was an error submitting your request. Please try again or contact us via WhatsApp.\n\nError: " + error.message);
      } finally {
        submitButton.textContent = originalButtonText;
        submitButton.disabled = false;
      }
    });
  });
});