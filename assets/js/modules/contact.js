export function initContact() {
  const form = document.getElementById("contact-form");
  const btn = document.getElementById("submit-btn");

  if (!form) return;

  form.addEventListener("submit", () => {
    btn.disabled = true;
    btn.innerHTML = "<span>Sending...</span>";
  });
}