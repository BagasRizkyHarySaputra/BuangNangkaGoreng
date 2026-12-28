"use strict";
const query = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const search = query("#search");
const sidebar = query("#sidebar");
const menu = query("#menu");
const navLinks = all("#nav a[href^='#']");
const sections = all("[data-search-section]");
const items = all("[data-searchable]");
const normalize = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
const itemText = new Map(items.map(item => [item, normalize(item.textContent)]));
function setNav(open) {
  document.body.classList.toggle("nav-open", open);
  menu.setAttribute("aria-expanded", String(open));
}
function updateActive() {
  const hash = location.hash || "#overview";
  const target = document.getElementById(hash.slice(1));
  const section = target?.closest("section");
  const sectionHash = section ? "#" + section.id : hash;
  for (const link of navLinks) {
    const active = link.hash === sectionHash;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
function filter() {
  const tokens = normalize(search.value).split(/\s+/).filter(Boolean);
  const active = tokens.length > 0;
  let count = 0;
  for (const item of items) {
    const match = !active || tokens.every(token => itemText.get(item).includes(token));
    item.hidden = !match;
    if (match) count++;
  }
  for (const section of sections) {
    section.hidden = active && !Array.from(section.querySelectorAll("[data-searchable]")).some(item => !item.hidden);
  }
  for (const item of all(".no-search")) item.hidden = active;
  document.body.classList.toggle("searching", active);
  query("#search-state").hidden = !active;
  query("#no-results").hidden = !active || count !== 0;
  query("#search-result").textContent = count + " hasil untuk “" + search.value.trim() + "”";
}
function top() { window.scrollTo({top:0,behavior:"auto"}); }
function clearSearch() { search.value = ""; filter(); }
search.addEventListener("input", () => { filter(); top(); });
search.addEventListener("keydown", event => {
  if (event.key === "Enter") { event.preventDefault(); setNav(false); search.blur(); top(); }
  if (event.key === "Escape") { clearSearch(); }
});
query("#clear-search").addEventListener("click", () => { clearSearch(); top(); });
menu.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
query("#close-nav").addEventListener("click", () => { setNav(false); menu.focus(); });
query("#backdrop").addEventListener("click", () => setNav(false));
query("#show-results").addEventListener("click", () => { filter(); setNav(false); top(); });
sidebar.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;
  if (search.value) clearSearch();
  setNav(false);
  updateActive();
});
document.addEventListener("keydown", event => {
  const editing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if ((event.key === "/" && !editing) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
    event.preventDefault(); if (window.matchMedia("(max-width:760px)").matches) setNav(true); search.focus();
  }
  if (event.key === "Escape" && document.body.classList.contains("nav-open")) { setNav(false); menu.focus(); }
});
window.addEventListener("hashchange", updateActive);
const theme = query("#theme");
function effectiveTheme() { return document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"); }
function syncTheme() { const light = effectiveTheme() === "light"; theme.setAttribute("aria-pressed", String(light)); theme.setAttribute("aria-label", light ? "Gunakan tema gelap" : "Gunakan tema terang"); }
try { const saved = localStorage.getItem("cryptosheet-theme"); if (saved === "dark" || saved === "light") document.documentElement.dataset.theme = saved; } catch {}
syncTheme();
theme.addEventListener("click", () => {
  const next = effectiveTheme() === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("cryptosheet-theme", next); } catch {}
  syncTheme();
});
query("#print").addEventListener("click", () => window.print());
if (location.hash === "#home") { history.replaceState(null,"","#overview"); }
updateActive();
filter();
