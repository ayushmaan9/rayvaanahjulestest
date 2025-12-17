/* /js/pages/real-estate.js (V6 - Final) */

document.addEventListener("DOMContentLoaded", () => {
  
  // --- 1. HERO SEARCH FORM (on index.html) ---
  const heroSearchForm = document.getElementById("hero-search-form");
  if (heroSearchForm) {
      heroSearchForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const location = heroSearchForm.querySelector('select[name="location"]').value;
          const type = heroSearchForm.querySelector('select[name="type"]').value;
          const budget = heroSearchForm.querySelector('select[name="budget"]').value;
          
          // Build query string only with values that are not empty
          const params = new URLSearchParams();
          if (location) params.append('location', location);
          if (type) params.append('type', type);
          if (budget) params.append('budget', budget);
          
          window.location.href = `real-estate-lucknow.html?${params.toString()}`;
      });
  }

  // --- 2. FILTER BAR (on real-estate-lucknow.html) ---
  const filterForm = document.getElementById("filter-form");
  const propertyGrid = document.getElementById("property-grid");

  if (!filterForm || !propertyGrid) {
      return; // Exit if not on the main real-estate page
  }
  
  const allProperties = Array.from(propertyGrid.querySelectorAll(".prop-card"));

  function applyFilters() {
    const filters = {
      type: filterForm.querySelector("#filter-type").value,
      location: filterForm.querySelector("#filter-location").value,
      budget: filterForm.querySelector("#filter-budget").value,
    };

    let resultsFound = false;
    allProperties.forEach(property => {
      const propType = property.dataset.type || "";
      const propLocation = property.dataset.location || "";
      const propPrice = parseInt(property.dataset.price, 10) || 0;

      let show = true;

      if (filters.type && propType !== filters.type) show = false;
      if (filters.location && propLocation !== filters.location) show = false;
      if (filters.budget) {
        const [min, max] = filters.budget.split('-').map(Number);
        if (propPrice < min || propPrice > max) show = false;
      }

      property.style.display = show ? "block" : "none";
      if(show) resultsFound = true;
    });
    
    // TODO: You can add a "No results found" message here if !resultsFound
  }

  // Check for URL parameters on page load
  const urlParams = new URLSearchParams(window.location.search);
  const locationParam = urlParams.get('location');
  const typeParam = urlParams.get('type');
  const budgetParam = urlParams.get('budget');

  if(locationParam) filterForm.querySelector("#filter-location").value = locationParam;
  if(typeParam) filterForm.querySelector("#filter-type").value = typeParam;
  if(budgetParam) filterForm.querySelector("#filter-budget").value = budgetParam;
  
  // Apply filters immediately if any params exist
  if(locationParam || typeParam || budgetParam) {
      applyFilters();
  }

  // Add event listeners
  filterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyFilters();
  });
  
  filterForm.querySelectorAll("select").forEach(select => {
    select.addEventListener("change", applyFilters);
  });
});