"use strict";
document.querySelectorAll('[data-action="print"]').forEach(button => {
  button.addEventListener("click", () => window.print());
});
