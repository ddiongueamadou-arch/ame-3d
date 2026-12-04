/**
 * AIDcons — Interactive Landing Page Scripts
 */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     0. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    const syncHeaderScroll = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", syncHeaderScroll, { passive: true });
    syncHeaderScroll();
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerState(isOpen) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileDrawer.classList.toggle("is-open", isOpen);
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () => {
      const currentlyOpen = mobileToggle.getAttribute("aria-expanded") === "true";
      setDrawerState(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => setDrawerState(false));
    });
  }

  /* ------------------------------------------------------------------------
     2. Hero Interactive 3D / 2D Blueprint Switcher
     ------------------------------------------------------------------------ */
  const viewButtons = document.querySelectorAll(".view-btn");
  const view3d = document.querySelector(".view-3d");
  const view2d = document.querySelector(".view-2d");
  const showcaseViewport = document.getElementById("showcaseViewport");

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetView = btn.dataset.view;
      viewButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      if (showcaseViewport) {
        showcaseViewport.dataset.activeView = targetView;
      }

      if (view3d && view2d) {
        const show3d = targetView === "3d";
        view3d.classList.toggle("active", show3d);
        view3d.setAttribute("aria-hidden", String(!show3d));
        view2d.classList.toggle("active", !show3d);
        view2d.setAttribute("aria-hidden", String(show3d));
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Dynamic Pricing Switcher (2D / 3D / Pack 2D + 3D) by Building Level
     ------------------------------------------------------------------------ */
  let activePricingMode = "2d";

  const pricingNotes = {
    "2d": 'Affichage des forfaits <strong>Plans Techniques 2D</strong> (DWG + PDF prêts pour permis &amp; exécution).',
    "3d": 'Affichage des forfaits <strong>Modélisation &amp; Rendus 3D</strong> (perspectives HD/4K et intégration matériaux).',
    pack: 'Affichage du <strong>Pack Complet 2D + 3D</strong> avec <strong>12 % de remise</strong> sur l’ensemble du dossier.'
  };

  const featuresByMode = {
    "2d": {
      rdc: [
        "Plan de masse & plan RDC coté",
        "2 coupes longitudinales/transversales",
        "4 élévations de façades",
        "2 séries de modifications incluses"
      ],
      r1: [
        "Plans détaillés RDC + Étage R+1 + Toiture",
        "Coupes techniques & escalier normalisé",
        "4 façades cotées + insertion PLU",
        "3 séries de modifications incluses"
      ],
      r2: [
        "Plans complets RDC, R+1, R+2 & Terrasses",
        "Coupes d'ensemble & détails techniques",
        "Tableau des surfaces & menuiseries",
        "Accompagnement dédié jusqu'au dépôt"
      ],
      r3: [
        "Plans multi-niveaux RDC à R+3",
        "Conformité PMR, sécurité & gaines",
        "Coupes techniques & carnets de détails",
        "3 séries de modifications incluses"
      ],
      r4: [
        "Plans complets RDC à R+4 + terrasse",
        "Plans d'exécution & lots techniques",
        "Tableau général des surfaces & lots",
        "Révisions illimitées en phase projet"
      ]
    },
    "3d": {
      rdc: [
        "Maquette 3D volumétrique complète",
        "4 rendus extérieurs photoréalistes HD",
        "Textures pierre, bois & enduits réalistes",
        "2 ajustements de matériaux/angles"
      ],
      r1: [
        "Maquette 3D détaillée RDC + R+1",
        "6 rendus 4K extérieurs & intérieurs",
        "Insertion paysagère sur photo du terrain",
        "Simulation d'ensoleillement naturel"
      ],
      r2: [
        "Modélisation 3D complète R+2 & abords",
        "8 perspectives 4K ambiance jour & nuit",
        "Vues intérieures des pièces de vie",
        "Visite virtuelle panoramique 360° incluse"
      ],
      r3: [
        "Maquette BIM/3D complète R+3",
        "10 rendus 4K dont vues aériennes",
        "Plaquette visuelle commercialisation",
        "Visite virtuelle 360° multi-lots"
      ],
      r4: [
        "Maquette BIM/3D complète R+4",
        "12 rendus 4K + vues en perspective",
        "Plaquette de promotion immobilière",
        "Séquence vidéo d'animation 3D (30s)"
      ]
    },
    pack: {
      rdc: [
        "Dossier complet Plans 2D (DWG/PDF)",
        "Maquette 3D + 4 rendus extérieurs HD",
        "Cohérence totale plans / visuels 3D",
        "Remise pack -12 % appliquée"
      ],
      r1: [
        "Plans 2D RDC + R+1 (Permis & Exécution)",
        "Maquette 3D + 6 rendus 4K jour/nuit",
        "Insertion paysagère & coupes détaillées",
        "Remise pack -12 % appliquée"
      ],
      r2: [
        "Plans 2D complets R+2 + tableau surfaces",
        "Maquette 3D + 8 rendus 4K + vue 360°",
        "Chef de projet unique 2D & 3D",
        "Remise pack -12 % appliquée"
      ],
      r3: [
        "Dossier technique 2D complet RDC à R+3",
        "10 rendus 4K + visite virtuelle 360°",
        "Support architecte & promoteur dédié",
        "Remise pack -12 % appliquée"
      ],
      r4: [
        "Dossier technique 2D complet RDC à R+4",
        "12 rendus 4K + animation vidéo 3D",
        "Support architecte & promoteur dédié",
        "Remise pack -12 % appliquée"
      ]
    }
  };

  const segmentButtons = document.querySelectorAll(".segment-btn");
  const pricingModeNote = document.getElementById("pricingModeNote");
  const priceValues = document.querySelectorAll(".price-value");
  const featureLists = document.querySelectorAll(".pricing-features");

  function updatePricingMode(mode) {
    activePricingMode = mode;

    segmentButtons.forEach((btn) => {
      const isActive = btn.dataset.mode === mode;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    if (pricingModeNote && pricingNotes[mode]) {
      pricingModeNote.innerHTML = pricingNotes[mode];
    }

    priceValues.forEach((el) => {
      const priceAttr =
        mode === "2d"
          ? el.dataset.price2d
          : mode === "3d"
            ? el.dataset.price3d
            : el.dataset.pricePack;
      if (priceAttr) {
        el.textContent = priceAttr;
      }
    });

    featureLists.forEach((ul) => {
      const targetKey = ul.dataset.featuresTarget;
      const items = featuresByMode[mode] && featuresByMode[mode][targetKey];
      if (items) {
        ul.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
      }
    });
  }

  segmentButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      updatePricingMode(btn.dataset.mode);
    });
  });

  /* ------------------------------------------------------------------------
     4. Mobile Testimonials Carousel Controls
     ------------------------------------------------------------------------ */
  const testimonialsGrid = document.getElementById("testimonialsGrid");
  const prevReviewBtn = document.getElementById("prevReviewBtn");
  const nextReviewBtn = document.getElementById("nextReviewBtn");
  const reviewCounter = document.getElementById("reviewCounter");

  if (testimonialsGrid && prevReviewBtn && nextReviewBtn) {
    const cards = Array.from(testimonialsGrid.querySelectorAll(".testimonial-card"));
    let currentIndex = 0;

    function updateCounter() {
      if (reviewCounter) {
        reviewCounter.textContent = `Avis ${currentIndex + 1} / ${cards.length}`;
      }
    }

    function scrollToCard(index) {
      currentIndex = (index + cards.length) % cards.length;
      const card = cards[currentIndex];
      if (card) {
        testimonialsGrid.scrollTo({
          left: card.offsetLeft - testimonialsGrid.offsetLeft,
          behavior: "smooth"
        });
      }
      updateCounter();
    }

    prevReviewBtn.addEventListener("click", () => scrollToCard(currentIndex - 1));
    nextReviewBtn.addEventListener("click", () => scrollToCard(currentIndex + 1));

    testimonialsGrid.addEventListener("scroll", () => {
      if (window.innerWidth > 720) return;
      const scrollLeft = testimonialsGrid.scrollLeft;
      let closest = 0;
      let minDist = Infinity;
      cards.forEach((card, idx) => {
        const dist = Math.abs(card.offsetLeft - testimonialsGrid.offsetLeft - scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = idx;
        }
      });
      if (closest !== currentIndex) {
        currentIndex = closest;
        updateCounter();
      }
    });

    updateCounter();
  }

  /* ------------------------------------------------------------------------
     5. Devis Modal & Live Estimator
     ------------------------------------------------------------------------ */
  const devisModal = document.getElementById("devisModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openModalTriggers = document.querySelectorAll('[data-open-modal="devis"]');
  const choosePlanButtons = document.querySelectorAll(".choose-plan-btn");
  const devisForm = document.getElementById("devisForm");
  const serviceTypeSelect = document.getElementById("serviceType");
  const buildingLevelSelect = document.getElementById("buildingLevel");
  const estimateValue = document.getElementById("estimateValue");
  const formFeedback = document.getElementById("formFeedback");
  const DEVIS_RECIPIENT_EMAIL = "aidconsbtp@gmail.com";
  const DEVIS_ENDPOINT = `https://formsubmit.co/ajax/${DEVIS_RECIPIENT_EMAIL}`;

  const priceMatrix = {
    "2d": {
      "RDC (Plain-pied)": "Sur devis (FCFA)",
      "R+1": "Sur devis (FCFA)",
      "R+2": "Sur devis (FCFA)",
      "R+3": "Sur devis (FCFA)",
      "R+4": "Sur devis (FCFA)"
    },
    "3d": {
      "RDC (Plain-pied)": "Sur devis (FCFA)",
      "R+1": "Sur devis (FCFA)",
      "R+2": "Sur devis (FCFA)",
      "R+3": "Sur devis (FCFA)",
      "R+4": "Sur devis (FCFA)"
    },
    pack: {
      "RDC (Plain-pied)": "Sur devis (-12% • FCFA)",
      "R+1": "Sur devis (-12% • FCFA)",
      "R+2": "Sur devis (-12% • FCFA)",
      "R+3": "Sur devis (-12% • FCFA)",
      "R+4": "Sur devis (-12% • FCFA)"
    }
  };

  function updateEstimate() {
    if (!serviceTypeSelect || !buildingLevelSelect || !estimateValue) return;
    const mode = serviceTypeSelect.value;
    const level = buildingLevelSelect.value;
    const price = (priceMatrix[mode] && priceMatrix[mode][level]) || "Sur devis";
    estimateValue.textContent = price;
  }

  function openModal(prefillMode, prefillLevel) {
    if (!devisModal) return;
    if (prefillMode && serviceTypeSelect) {
      serviceTypeSelect.value = prefillMode;
    }
    if (prefillLevel && buildingLevelSelect) {
      buildingLevelSelect.value = prefillLevel;
    }
    updateEstimate();

    if (formFeedback) {
      formFeedback.className = "form-feedback";
      formFeedback.textContent = "";
    }

    devisModal.classList.add("is-open");
    devisModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const firstInput = devisModal.querySelector("select, input");
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 60);
    }
  }

  function closeModal() {
    if (!devisModal) return;
    devisModal.classList.remove("is-open");
    devisModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openModalTriggers.forEach((btn) => {
    btn.addEventListener("click", () => openModal(activePricingMode, null));
  });

  choosePlanButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(activePricingMode, btn.dataset.level);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (devisModal) {
    devisModal.addEventListener("click", (e) => {
      if (e.target === devisModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      setDrawerState(false);
    }
  });

  if (serviceTypeSelect) {
    serviceTypeSelect.addEventListener("change", updateEstimate);
  }
  if (buildingLevelSelect) {
    buildingLevelSelect.addEventListener("change", updateEstimate);
  }

  function setFormFeedback(type, message, mailtoUrl) {
    if (!formFeedback) return;
    formFeedback.className = type ? `form-feedback ${type}` : "form-feedback";
    formFeedback.textContent = "";

    if (!message) return;

    const textNode = document.createElement("span");
    textNode.textContent = message;
    formFeedback.appendChild(textNode);

    if (mailtoUrl) {
      formFeedback.appendChild(document.createElement("br"));
      const link = document.createElement("a");
      link.href = mailtoUrl;
      link.className = "feedback-mail-link";
      link.textContent = `Envoyer directement à ${DEVIS_RECIPIENT_EMAIL}`;
      formFeedback.appendChild(link);
    }
  }

  function buildDevisMailtoUrl({ name, email, modeLabel, levelLabel, estimateLabel, notes }) {
    const subject = `Demande de devis (${modeLabel} - ${levelLabel}) - ${name}`;
    const bodyLines = [
      `Nom complet : ${name}`,
      `E-mail client : ${email}`,
      `Prestation : ${modeLabel}`,
      `Nombre de niveaux : ${levelLabel}`,
      `Tarification : ${estimateLabel}`,
      `Détails du projet : ${notes || "Non précisé"}`
    ];
    return `mailto:${DEVIS_RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  }

  if (devisForm) {
    devisForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("clientName");
      const emailInput = document.getElementById("clientEmail");
      const notesInput = document.getElementById("projectNotes");
      const submitBtn = devisForm.querySelector('button[type="submit"]');

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const notes = notesInput ? notesInput.value.trim() : "";
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !emailPattern.test(email)) {
        setFormFeedback(
          "is-error",
          "Veuillez renseigner votre nom complet et une adresse e-mail valide."
        );
        return;
      }

      const modeLabel =
        serviceTypeSelect.options[serviceTypeSelect.selectedIndex].text;
      const levelLabel = buildingLevelSelect.value;
      const estimateLabel = estimateValue ? estimateValue.textContent.trim() : "Sur devis";
      const mailtoUrl = buildDevisMailtoUrl({
        name,
        email,
        modeLabel,
        levelLabel,
        estimateLabel,
        notes
      });

      if (window.location.protocol === "file:") {
        setFormFeedback(
          "is-error",
          "L'envoi automatique nécessite un site hébergé (HTTP/HTTPS). Cliquez ci-dessous pour envoyer votre devis par e-mail :",
          mailtoUrl
        );
        return;
      }

      const originalBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Envoi en cours...";
      }
      setFormFeedback("", "");

      try {
        const response = await fetch(DEVIS_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            Prestation: modeLabel,
            "Nombre de niveaux": levelLabel,
            Tarification: estimateLabel,
            "Nom complet": name,
            email,
            "Détails du projet": notes || "Non précisé",
            _subject: `Nouvelle demande de devis (${modeLabel} — ${levelLabel}) - ${name}`,
            _replyto: email,
            _url: window.location.href,
            _template: "table",
            _captcha: "false"
          })
        });

        const data = await response.json().catch(() => ({}));
        const messageText = typeof data.message === "string" ? data.message : "";
        if (/activat/i.test(messageText)) {
          setFormFeedback(
            "is-error",
            `Activation requise : FormSubmit vient d'envoyer un lien de confirmation à ${DEVIS_RECIPIENT_EMAIL} (vérifiez aussi les spams). Cliquez dessus puis renvoyez le formulaire.`
          );
          return;
        }

        if (!response.ok || data.success === false || data.success === "false") {
          throw new Error(messageText || "Erreur lors de l'envoi du formulaire.");
        }

        setFormFeedback(
          "is-success",
          `Merci ${name} ! Votre demande (${modeLabel} — ${levelLabel}) a bien été envoyée. Nous vous répondons sous 24h à ${email}.`
        );

        devisForm.reset();
        updateEstimate();
      } catch (_err) {
        setFormFeedback(
          "is-error",
          "L'envoi automatique n'a pas pu aboutir pour le moment. Vous pouvez envoyer votre demande directement ci-dessous :",
          mailtoUrl
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll("[data-reveal]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealNodes.forEach((node) => observer.observe(node));
  }
})();
