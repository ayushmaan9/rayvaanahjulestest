/* /js/modals.js */

// Global modal control system
// SIMPLIFIED: Only handles opening/closing, no automatic triggers.

const modal = {
  activeModalId: null,
  overlay: null,

  init() {
    this.overlay = document.getElementById("modal-overlay");
    if (!this.overlay) return;

    // Close on overlay click
    this.overlay.addEventListener("click", (e) => {
      if (e.target === this.overlay) {
        this.close();
      }
    });

    // Close on 'Escape' key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.activeModalId) {
        this.close();
      }
    });

    // Attach close button listeners
    document.querySelectorAll(".modal-close").forEach((btn) => {
      btn.addEventListener("click", () => this.close());
    });
    
    // All automatic triggers (Welcome, Exit-Intent) have been REMOVED
    // as per your request.
  },

  open(modalId) {
    const modalContent = document.getElementById(modalId);
    if (!modalContent || !this.overlay) return;

    // Hide any other visible modals first (safety check)
    document.querySelectorAll('.modal-content').forEach(m => {
        m.style.display = "none";
    });

    this.activeModalId = modalId;
    modalContent.style.display = "block";
    this.overlay.classList.add("active");
  },

  close() {
    if (!this.activeModalId || !this.overlay) return;

    const modalContent = document.getElementById(this.activeModalId);
    if (modalContent) {
      modalContent.style.display = "none";
    }
    
    this.overlay.classList.remove("active");
    this.activeModalId = null;
  },
};

// Initialize the modal system when the DOM is ready
document.addEventListener("DOMContentLoaded", () => modal.init());