(function () {
  "use strict";

  /**
   * Menü fiyatları bilgilendirme amaçlıdır.
   */
  const MENU_CATEGORIES = [
    {
      id: "balik",
      label: "Balık Çeşitleri",
      items: [
        { name: "Deniz Levrek", price: "400 ₺" },
        { name: "Deniz Çupra", price: "400 ₺" },
        { name: "Karadeniz Somon", price: "400 ₺ / 430 ₺" },
        { name: "Dil Balığı", price: "400 ₺" },
        { name: "Barbun", price: "400 ₺" },
        { name: "Palamut", price: "350 ₺" },
        { name: "Alabalık", price: "350 ₺" },
        { name: "Mezgit Fileto", price: "350 ₺" },
        { name: "Çinekop", price: "350 ₺" },
        { name: "Mercan", price: "350 ₺" },
        { name: "Gümüş", price: "350 ₺" },
        { name: "Hamsi", price: "280 ₺" },
        { name: "Ekmek Arası Palamut", price: "150 ₺" },
        { name: "Ekmek Arası Hamsi", price: "150 ₺" },
      ],
    },
    {
      id: "balik-kg",
      label: "Balık (Kg)",
      items: [
        { name: "Olta Levrek", price: "2.000 ₺ / kg" },
        { name: "Kaya Levrek", price: "2.000 ₺ / kg" },
        { name: "Lüfer", price: "2.000 ₺ / kg" },
        { name: "Logos", price: "2.000 ₺ / kg" },
      ],
    },
    {
      id: "guvec",
      label: "Güveçler",
      items: [
        { name: "Güveçte Kaşarlı Alabalık", price: "500 ₺" },
        { name: "Karides Güveç", price: "400 ₺" },
        { name: "Kalamar", price: "400 ₺" },
      ],
    },
    {
      id: "corba",
      label: "Çorbalar",
      items: [{ name: "Balık Çorbası", price: "150 ₺" }],
    },
    {
      id: "meze",
      label: "Mezeler",
      items: [
        { name: "Karışık Meze Tabağı", price: "350 ₺" },
        { name: "Acı Ezme", price: "150 ₺" },
        { name: "Atom", price: "150 ₺" },
        { name: "Havuç Tarator", price: "150 ₺" },
        { name: "Humus", price: "150 ₺" },
        { name: "Patates Cips", price: "150 ₺" },
        { name: "Şakşuka", price: "150 ₺" },
      ],
    },
    {
      id: "tatli",
      label: "Tatlı & İçecek",
      items: [
        { name: "Cevizli - Fıstıklı Sıcak Helva", price: "250 ₺" },
        { name: "Fırında Sütlaç", price: "200 ₺" },
        { name: "Tatlı", price: "200 ₺" },
        { name: "İçecekler", price: "50 ₺" },
      ],
    },
  ];

  const tabsEl = document.getElementById("menuTabs");
  const panelsEl = document.getElementById("menuPanels");

  function escapeHtml(str) {
    const d = document.createElement("div");
    d.textContent = str || "";
    return d.innerHTML;
  }

  function renderItem(item) {
    return `
      <li class="menu__item">
        <span class="menu__item-name">${escapeHtml(item.name)}</span>
        <span class="menu__item-dots" aria-hidden="true"></span>
        <span class="menu__item-price">${escapeHtml(item.price)}</span>
      </li>`;
  }

  function renderPanel(category, index, active) {
    return `
      <div
        class="menu__panel${active ? " menu__panel--active" : ""}"
        id="menu-panel-${category.id}"
        role="tabpanel"
        aria-labelledby="menu-tab-${category.id}"
        ${active ? "" : "hidden"}
      >
        <h3 class="menu__category-title">${escapeHtml(category.label)}</h3>
        <ul class="menu__list">
          ${category.items.map(renderItem).join("")}
        </ul>
      </div>`;
  }

  function renderTab(category, index, active) {
    return `
      <button
        type="button"
        class="menu__tab${active ? " menu__tab--active" : ""}"
        id="menu-tab-${category.id}"
        role="tab"
        aria-selected="${active}"
        aria-controls="menu-panel-${category.id}"
        data-index="${index}"
      >${escapeHtml(category.label)}</button>`;
  }

  function setActiveTab(index) {
    const tabs = tabsEl.querySelectorAll(".menu__tab");
    const panels = panelsEl.querySelectorAll(".menu__panel");

    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.classList.toggle("menu__tab--active", on);
      tab.setAttribute("aria-selected", String(on));
    });

    panels.forEach((panel, i) => {
      const on = i === index;
      panel.classList.toggle("menu__panel--active", on);
      panel.hidden = !on;
    });
  }

  function init() {
    if (!tabsEl || !panelsEl) return;

    tabsEl.innerHTML = MENU_CATEGORIES.map((cat, i) => renderTab(cat, i, i === 0)).join("");
    panelsEl.innerHTML = MENU_CATEGORIES.map((cat, i) => renderPanel(cat, i, i === 0)).join("");

    tabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest(".menu__tab");
      if (!tab) return;
      setActiveTab(Number(tab.dataset.index));
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
