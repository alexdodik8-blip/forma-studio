"use strict";

// 1. MENU — мобильная навигация.
const header = document.querySelector('[data-js="menu"]');
const menuButton = header?.querySelector(".menu-button");
if (header && menuButton) {
  menuButton.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Закрыть" : "Меню";
  });
  header.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", () => {
    header.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Меню";
  }));
}

// 2. TABS — фильтр проектов по категориям.
const tabs = document.querySelector('[data-js="tabs"]');
if (tabs) {
  const buttons = tabs.querySelectorAll("[data-filter]");
  const cards = tabs.querySelectorAll(".project-card");
  buttons.forEach((button) => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    buttons.forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    cards.forEach((card) => { card.hidden = filter !== "all" && card.dataset.category !== filter; });
  }));
}

// 3. ACCORDION — раскрывающиеся ответы FAQ.
const accordion = document.querySelector('[data-js="accordion"]');
if (accordion) {
  accordion.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      answer.hidden = isOpen;
      item.classList.toggle("is-open", !isOpen);
      button.querySelector("span").textContent = isOpen ? "＋" : "−";
    });
  });
}

// 4. MODAL — окно заявки открывается только после нажатия на «Давайте обсудим».
const modal = document.querySelector('[data-js="modal"]');
const openers = document.querySelectorAll("[data-modal-open]");
function openModal() {
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  modal.querySelector('input[name="name"]')?.focus();
}
function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}
openers.forEach((trigger) => {
  trigger.addEventListener("click", openModal);
});
modal?.querySelector("[data-modal-close]")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });

// Форма собирает заявку и открывает почтовое приложение пользователя.
document.querySelector("#request-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Заявка на создание дизайна — FORMA");
  const body = encodeURIComponent(`Имя: ${data.get("name")}\nКонтакт: ${data.get("contact")}\nЗадача: ${data.get("project") || "Не указана"}`);
  window.location.href = `mailto:hello@forma.studio?subject=${subject}&body=${body}`;
  const status = document.querySelector("[data-form-status]");
  if (status) status.textContent = "Открываем почтовое приложение для отправки заявки.";
});

// Согласие на cookies. Новая версия ключа сбрасывает старый выбор,
 // чтобы уведомление снова появилось после обновления проекта.
const cookieNotice = document.querySelector("#cookie-notice");
const cookieChoiceKey = "forma-cookie-choice-v2";

if (cookieNotice) {
  const savedChoice = localStorage.getItem(cookieChoiceKey);
  cookieNotice.hidden = Boolean(savedChoice);

  cookieNotice.querySelectorAll("[data-cookie-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      localStorage.setItem(cookieChoiceKey, button.dataset.cookieChoice);
      cookieNotice.hidden = true;
    });
  });

  document.querySelector("[data-cookie-open]")?.addEventListener("click", () => {
    cookieNotice.hidden = false;
  });
}

// Диагностика: в проекте подготовлены четыре основных компонента.
const preparedComponents = document.querySelectorAll("[data-js]");
const status = document.querySelector("[data-js-status]");
console.log(`Подготовлено компонентов: ${preparedComponents.length}`);
if (status) {
  status.textContent = `JavaScript подключен, найдено компонентов: ${preparedComponents.length}`;
  status.classList.add("status--ready");
}
