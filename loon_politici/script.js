document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const periodButtons = document.querySelectorAll(".period-btn");
  const tableRows = document.querySelectorAll("#salary-table tbody tr");
  const dynamicAmounts = document.querySelectorAll("[data-month][data-year]");

  // 1. Filteren op bestuursniveau (Alles, Europees, Federaal, Regionaal)
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedLevel = btn.getAttribute("data-filter");

      tableRows.forEach((row) => {
        const rowLevel = row.getAttribute("data-level");
        if (selectedLevel === "all" || rowLevel === selectedLevel) {
          row.classList.remove("hidden");
        } else {
          row.classList.add("hidden");
        }
      });
    });
  });

  // 2. Wisselen tussen maand- en jaarbedragen
  periodButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      periodButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const period = btn.getAttribute("data-period");

      dynamicAmounts.forEach((el) => {
        el.textContent = el.getAttribute(`data-${period}`);
      });
    });
  });
});

