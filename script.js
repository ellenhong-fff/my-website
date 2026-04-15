console.log("網站載入完成");

const flowGrid = document.querySelector(".flow-grid");
if (flowGrid) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        flowGrid.classList.add("is-visible");
        observer.disconnect();
      }
    });
  }, { threshold: 0.25 });
  observer.observe(flowGrid);
}
