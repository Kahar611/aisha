(() => {
  const PRODUCTS = [
    {
      id: "silk-top",
      category: "trends",
      categoryLabel: "Тренды",
      title: "Шелковистый базовый топ",
      subtitle: "Молочный шёлк-сатин с деликатным вырезом — идеальная основа под жакет, кардиган или юбку.",
      price: "5 000 ₸",
      fabric: "Вискозный шёлк-сатин 95%, эластан 5%. Дышащая ткань с мягким жемчужным переливом.",
      image: "assets/item-top.svg"
    },
    {
      id: "pleated-skirt",
      category: "trends",
      categoryLabel: "Тренды",
      title: "Плиссированная юбка миди",
      subtitle: "Лёгкая струящаяся посадка в пудровом оттенке, подчёркивает талию и красиво движется при ходьбе.",
      price: "8 900 ₸",
      fabric: "Невесомый шифон на мягком подкладе. Комфортная эластичная талия.",
      image: "assets/item-skirt.svg"
    },
    {
      id: "knit-cardigan",
      category: "trends",
      categoryLabel: "Тренды",
      title: "Мягкий вязаный кардиган",
      subtitle: "Уютная вязка и жемчужные пуговицы — согревает в прохладную погоду и дополняет платья.",
      price: "11 500 ₸",
      fabric: "Хлопок 60%, кашемир и вискоза 40%. Не колется и сохраняет форму.",
      image: "assets/item-cardigan.svg"
    },
    {
      id: "rose-dress",
      category: "dresses",
      categoryLabel: "Платья",
      title: "Силуэтное платье «Роза»",
      subtitle: "Акцент на талии и летящий силуэт миди для свиданий, праздников и особенных вечеров.",
      price: "14 900 ₸",
      fabric: "Матовый креп-сатин с деликатным блеском, тонкие регулируемые бретели.",
      image: "assets/item-dress.svg"
    },
    {
      id: "morning-look",
      category: "looks",
      categoryLabel: "Готовые образы",
      title: "Готовый образ «Утро в городе»",
      subtitle: "свитер + юбка + мини-сумка — продуманный повседневный комплект в светлых оттенках.",
      price: "21 900 ₸",
      fabric: "Комплект из 3 вещей: белый вязаный свитер, пудровая юбка миди и мини-сумка с золотой фурнитурой.",
      image: "assets/elora-poster.jpg"
    },
    {
      id: "evening-look",
      category: "looks",
      categoryLabel: "Готовые образы",
      title: "Готовый образ «Вечерний шёлк»",
      subtitle: "платье + кардиган + фирменная коробка ELORA — элегантный набор для выхода и подарка.",
      price: "26 500 ₸",
      fabric: "Силуэтное платье «Роза», нежный вязаный кардиган и подарочная коробка ELORA с атласной лентой.",
      image: "assets/elora-poster.jpg",
      video: "assets/elora-lookbook.mp4"
    }
  ];

  const scenes = Array.from(document.querySelectorAll(".scene"));
  const dots = Array.from(document.querySelectorAll(".dot-nav__item"));
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");
  const counterEl = document.getElementById("slide-counter");

  const catalogGrid = document.getElementById("catalog-grid");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));

  const qvModal = document.getElementById("quick-view-modal");
  const qvImage = document.getElementById("qv-image");
  const qvVideo = document.getElementById("qv-video");
  const qvCategory = document.getElementById("qv-category");
  const qvTitle = document.getElementById("qv-title");
  const qvPrice = document.getElementById("qv-price");
  const qvDesc = document.getElementById("qv-desc");
  const qvFabric = document.getElementById("qv-fabric");
  const sizePills = Array.from(document.querySelectorAll("#qv-sizes .size-pill"));

  const subModal = document.getElementById("subscribe-modal");
  const openSubBtn = document.getElementById("open-subscribe-modal");
  const confirmSubBtn = document.getElementById("confirm-subscribe");
  const subInitial = document.getElementById("sub-initial");
  const subSuccess = document.getElementById("sub-success");

  let activeSceneIndex = 0;

  function updateSlideUI(index) {
    activeSceneIndex = Math.max(0, Math.min(index, scenes.length - 1));
    const current = String(activeSceneIndex + 1).padStart(2, "0");
    const total = String(scenes.length).padStart(2, "0");
    counterEl.textContent = `${current} / ${total}`;

    prevBtn.disabled = activeSceneIndex === 0;
    nextBtn.disabled = activeSceneIndex === scenes.length - 1;

    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeSceneIndex);
    });
  }

  function goToScene(index) {
    const clamped = Math.max(0, Math.min(index, scenes.length - 1));
    scenes[clamped].scrollIntoView({ behavior: "smooth", block: "start" });
    updateSlideUI(clamped);
  }

  prevBtn.addEventListener("click", () => goToScene(activeSceneIndex - 1));
  nextBtn.addEventListener("click", () => goToScene(activeSceneIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => goToScene(index));
  });

  // Track visible scene on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.sceneIndex);
          if (!Number.isNaN(idx)) {
            updateSlideUI(idx);
          }
        }
      });
    },
    { threshold: 0.55 }
  );

  scenes.forEach((scene) => observer.observe(scene));

  // Keyboard navigation for school presentation
  function isAnyModalOpen() {
    return !qvModal.hidden || !subModal.hidden;
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isAnyModalOpen()) {
      closeModal(qvModal);
      closeModal(subModal);
      return;
    }

    if (isAnyModalOpen()) return;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      goToScene(activeSceneIndex + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      goToScene(activeSceneIndex - 1);
    }
  });

  // Render Catalog Cards
  function renderCatalog(filter) {
    const filtered =
      filter === "all"
        ? PRODUCTS
        : PRODUCTS.filter((item) => item.category === filter);

    catalogGrid.innerHTML = "";

    filtered.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "product-card";
      card.setAttribute("aria-label", `${item.title} — ${item.price}`);

      const mediaHtml = item.video
        ? `<video src="${item.video}" poster="${item.image}" autoplay muted loop playsinline preload="metadata" aria-label="${item.title}"></video>`
        : `<img src="${item.image}" alt="${item.title}" />`;

      card.innerHTML = `
        <div class="product-card__media">
          ${mediaHtml}
        </div>
        <span class="product-card__cat">${item.categoryLabel}</span>
        <h3 class="product-card__title">${item.title}</h3>
        <p class="product-card__sub">${item.subtitle}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${item.price}</span>
          <span class="product-card__more">Подробнее &rarr;</span>
        </div>
      `;

      card.addEventListener("click", () => openQuickView(item));
      catalogGrid.appendChild(card);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderCatalog(tab.dataset.filter);
    });
  });

  // Quick View Modal
  function openQuickView(item) {
    if (item.video) {
      qvImage.hidden = true;
      qvVideo.hidden = false;
      qvVideo.src = item.video;
      qvVideo.poster = item.image;
      qvVideo.play().catch(() => {});
    } else {
      qvVideo.pause();
      qvVideo.hidden = true;
      qvVideo.removeAttribute("src");
      qvImage.hidden = false;
      qvImage.src = item.image;
      qvImage.alt = item.title;
    }

    qvCategory.textContent = item.categoryLabel;
    qvTitle.textContent = item.title;
    qvPrice.textContent = item.price;
    qvDesc.textContent = item.subtitle;
    qvFabric.textContent = item.fabric;

    qvModal.hidden = false;
    document.body.style.overflow = "hidden";
    qvModal.querySelector(".modal-close").focus();
  }

  sizePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      sizePills.forEach((p) => p.classList.remove("is-selected"));
      pill.classList.add("is-selected");
    });
  });

  // Subscribe Modal
  openSubBtn.addEventListener("click", () => {
    subInitial.hidden = false;
    subSuccess.hidden = true;
    subModal.hidden = false;
    document.body.style.overflow = "hidden";
    subModal.querySelector(".modal-close").focus();
  });

  confirmSubBtn.addEventListener("click", () => {
    subInitial.hidden = true;
    subSuccess.hidden = false;
  });

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    if (modal === qvModal && qvVideo) {
      qvVideo.pause();
    }
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close-modal");
      closeModal(document.getElementById(targetId));
    });
  });

  [qvModal, subModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  // Initial render
  renderCatalog("all");
  updateSlideUI(0);
})();
