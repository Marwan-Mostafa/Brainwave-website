const $ = (selector) => document.querySelector(selector);

/* Phone menu */
const menu = $("#menu");
const menuToggle = $("#menu-toggle");

const setMenu = (open) => {
    menu.toggleAttribute("data-open", open);
    menuToggle.setAttribute("aria-expanded", open);
};

menuToggle.addEventListener("click", () => setMenu(!menu.hasAttribute("data-open")));
menu.addEventListener("click", (event) => event.target.closest("a, button") && setMenu(false));
document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.hasAttribute("data-open")) return;
    setMenu(false);
    menuToggle.focus();
});

/* Project dialog. A service card opens it with its own service chosen. */
const dialog = $("#project-dialog");
const form = $("#project-form");
const status = $("#form-status");

document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
        if (button.dataset.project) form.service.value = button.dataset.project;
        status.textContent = "";
        dialog.showModal();
    });
});

$("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => event.target === dialog && dialog.close());

/* The browser checks the fields. There is no server, so say so. */
form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    status.textContent = "Thank you! This is a demo site, so your message was not sent anywhere.";
    status.scrollIntoView({ block: "nearest" });
});
