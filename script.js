/* Basic interactivity and small helpers (module) */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Simple active link highlighting for static pages */
document.querySelectorAll('.nav-link').forEach(a=>{
  if (a.href === location.href || a.href === location.pathname.split('/').pop()) {
    a.classList.add('active');
  }
});
