// Поведінка головної: мобільне меню, липка панель дзвінка, «стіна» етапів, розкриття «Підготовка».
// Усе працює поверх уже видимого контенту; без JS сторінка повна.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobile = window.matchMedia("(max-width: 63.99rem)");
const root = document.documentElement;

// 1. Мобільне меню
const burger = document.querySelector<HTMLButtonElement>(".site-header__burger");
const nav = document.getElementById("site-nav");
if (burger && nav) {
  const setOpen = (open: boolean) => {
    burger.setAttribute("aria-expanded", String(open));
    root.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      burger.focus();
    }
  });
  mobile.addEventListener("change", () => setOpen(false));
}

// 2. Липка панель дзвінка: з'являється, коли перший екран пішов з виду
const hero = document.getElementById("hero");
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const contactsBlock = document.getElementById("contacts");
if (hero && bar && "IntersectionObserver" in window) {
  root.classList.add("has-callbar");
  let heroVisible = true;
  let contactsVisible = false;
  const update = () => bar.classList.toggle("is-shown", !heroVisible && !contactsVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  if (contactsBlock) {
    new IntersectionObserver(([e]) => { contactsVisible = e.isIntersecting; update(); }, { threshold: 0.25 }).observe(contactsBlock);
  }
}

// 3. Стіна етапів росте ряд за рядом (один раз)
const wall = document.querySelector<HTMLElement>("[data-wall]");
if (wall) {
  if (reduce.matches || !("IntersectionObserver" in window)) {
    wall.classList.add("is-built");
  } else {
    wall.classList.add("is-waiting");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          wall.classList.add("is-built");
          io.disconnect();
        }
      }
    }, { threshold: 0.3 });
    io.observe(wall);
  }
}

// 4. «Підготовка»: на телефоні закрито за замовчуванням, на десктопі відкрито
const prep = document.querySelector<HTMLDetailsElement>("[data-prep]");
if (prep && mobile.matches) prep.open = false;
