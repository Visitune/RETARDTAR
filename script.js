// Attend que le DOM soit entièrement chargé avant d'exécuter le script
document.addEventListener('DOMContentLoaded', () => {
  // --- Données (similaire à data.ts) ---
  const INITIAL_FLIGHTS = [
    { id: "TZR123", from: "TUN", to: "ORY", time: "10:30", newTime: "11h15", status: "Retard léger" },
    { id: "LME456", from: "CDG", to: "JFK", time: "14:00", newTime: "17h45", status: "Retard artistique" },
    { id: "TZR789", from: "DJE", to: "LYS", time: "18:20", newTime: "23h55", status: "Retard cosmique" },
    { id: "LME012", from: "MRS", to: "TUN", time: "08:50", newTime: "09h10", status: "Retard léger" },
  ];
  const CITIES = ["TUN", "ORY", "CDG", "JFK", "DJE", "LYS", "MRS", "NCE", "LHR", "BCN", "IST", "RAK", "CMN"];
  const SAD_TIMELINE = [
    { icon: 'FormsIcon', title: "Jour 1: Dépôt du formulaire B42-bis-ter", description: "Une lueur d'espoir. Le début d'un long voyage." },
    { icon: 'StampIcon', title: "Mois 2: Réception d'un tampon 'VU'", description: "Votre dossier progresse. Il a été vu. C'est déjà ça." },
    { icon: 'FormsIcon', title: "Mois 4: Demande de pièces complémentaires", description: "Il manque le certificat de naissance de votre grand-oncle." },
    { icon: 'StampIcon', title: "Mois 6: Dossier 'en cours d'analyse'", description: "Nos meilleurs experts en procrastination sont sur le coup." },
  ];
  const FAQ_ITEMS = [
    { question: "Est-ce légal d’arriver après l’heure ?", answer: "Oui, si vous avez une excellente excuse, une patience à toute épreuve et un tote-bag 'J'peux pas, j'attends mon vol'." },
    { question: "Puis-je choisir mon retard ?", answer: "Absolument. Nous proposons trois catégories : 'Retard Léger' (juste le temps d'un café), 'Retard Artistique' (le temps de remettre en question vos choix de vie), et 'Retard Cosmique' (une expérience hors du temps)." },
    { question: "Qu’est-ce que 'First Retard' ?", answer: "C'est notre classe premium. Vous attendez, mais avec du champagne tiède et des mini-bretzels. Une file d'attente prioritaire pour patienter plus confortablement." },
    { question: "Et si mon vol est à l’heure ?", answer: "Rassurez-vous, c'est une situation purement hypothétique. Mais si cela devait arriver par une faille spatio-temporelle, notre 'Service d'Incompétence Garanti' trouvera bien un moyen de rétablir la situation." },
  ];

  // --- Logique du Header ---
  const minutesCounter = document.getElementById('minutes-lost-counter');
  if (minutesCounter) { // Vérification de l'existence de l'élément
    let minutesLost = parseInt(localStorage.getItem('minutesLost') || '0', 10);
    minutesCounter.textContent = minutesLost.toLocaleString('fr-FR');

    setInterval(() => {
      minutesLost++;
      localStorage.setItem('minutesLost', String(minutesLost));
      minutesCounter.textContent = minutesLost.toLocaleString('fr-FR');
    }, 2000);
  }

  const header = document.querySelector('header');
  if (header) { // Vérification de l'existence de l'élément
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        header.classList.add('bg-background/80', 'backdrop-blur-lg', 'border-b', 'border-border/50');
        header.classList.remove('bg-transparent');
      } else {
        header.classList.remove('bg-background/80', 'backdrop-blur-lg', 'border-b', 'border-border/50');
        header.classList.add('bg-transparent');
      }
    });
  }

  // --- Logique de la section Recherche (SearchSection) ---
  const searchForm = document.getElementById('search-form');
  const searchButton = document.getElementById('search-button');
  const resultContainer = document.getElementById('search-result-container');

  if (searchForm && searchButton && resultContainer) { // Vérification de l'existence des éléments
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(searchForm);
      const from = formData.get('from').trim().toUpperCase();
      const to = formData.get('to').trim().toUpperCase();

      // Validation simple
      let isValid = true;
      const fromError = document.getElementById('from-error');
      const toError = document.getElementById('to-error');
      if (fromError) fromError.textContent = '';
      if (toError) toError.textContent = '';

      if (from.length !== 3) {
        if (fromError) fromError.textContent = '3 lettres requises';
        isValid = false;
      }
      if (to.length !== 3) {
        if (toError) toError.textContent = '3 lettres requises';
        isValid = false;
      }
      if (!isValid) return;

      searchButton.disabled = true;
      searchButton.innerHTML = `<svg class="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Calcul du retard...`;
      if (resultContainer) resultContainer.classList.add('hidden');

      setTimeout(() => {
        const price = Math.floor(Math.random() * 500) + 100;
        const result = {
          from,
          to,
          price,
          promoPrice: price * 0.13,
          delay: Math.floor(Math.random() * 480) + 30,
        };

        resultContainer.innerHTML = `
          <div class="bg-card rounded-lg shadow-md animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
            <div class="p-6">
              <div class="flex justify-between items-start">
                <div>
                  <h3 class="flex items-center gap-4 text-xl font-bold">
                    <span>${result.from}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 text-muted-foreground"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    <span>${result.to}</span>
                  </h3>
                  <p class="text-muted-foreground text-sm mt-1">Votre meilleure option de retard</p>
                </div>
                <span class="inline-flex items-center rounded-full bg-accent text-accent-foreground px-2.5 py-0.5 text-xs font-semibold">Promo LastMintue</span>
              </div>
              <div class="mt-4 grid gap-4">
                <div class="flex justify-between items-baseline p-4 bg-background rounded-lg">
                  <div>
                    <p class="text-sm text-muted-foreground">Temps de retard estimé</p>
                    <p class="text-3xl font-bold text-destructive">${Math.floor(result.delay / 60)}h ${result.delay % 60}min</p>
                  </div>
                  <div class="text-right">
                    <p class="text-lg text-muted-foreground line-through">${result.price.toFixed(2)}€</p>
                    <p class="text-4xl font-extrabold text-accent">${result.promoPrice.toFixed(2)}€</p>
                  </div>
                </div>
                <button id="reset-search-button" class="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-11 w-full">Tenter une autre chance</button>
              </div>
            </div>
          </div>
        `;
        resultContainer.classList.remove('hidden');

        searchButton.disabled = false;
        searchButton.textContent = 'Trouver mon retard';

        const resetBtn = document.getElementById('reset-search-button');
        if (resetBtn) { // Vérification de l'existence de l'élément
          resetBtn.addEventListener('click', () => {
            resultContainer.classList.add('hidden');
            resultContainer.innerHTML = '';
          });
        }
      }, 1500);
    });
  }

  // --- Logique du Ticker de retards (TickerSection) ---
  const flightsTableBody = document.getElementById('flights-table-body');
  if (flightsTableBody) { // Vérification de l'existence de l'élément
    let flights = [...INITIAL_FLIGHTS];

    const getStatusBadgeClass = (status) => {
      switch (status) {
        case 'Retard léger': return 'bg-secondary/10 text-secondary';
        case 'Retard artistique': return 'bg-yellow-500/10 text-yellow-500';
        case 'Retard cosmique': return 'bg-destructive/10 text-destructive';
        default: return 'bg-gray-500/10 text-gray-500';
      }
    };

    const renderFlights = () => {
      if (!flightsTableBody) return;
      flightsTableBody.innerHTML = flights.map(flight => `
        <tr class="transition-colors duration-1000" data-flight-id="${flight.id}">
          <td class="p-4 font-mono font-medium">${flight.id}</td>
          <td class="p-4 font-mono">${flight.from}</td>
          <td class="p-4 font-mono">${flight.to}</td>
          <td class="p-4 font-mono text-center text-muted-foreground line-through">${flight.time}</td>
          <td class="p-4 font-mono text-center text-xl font-bold text-destructive">${flight.newTime}</td>
          <td class="text-right p-4">
            <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(flight.status)}">${flight.status}</span>
          </td>
        </tr>
      `).join('');
    };

    const getNewTime = (originalTime, delayMinutes) => {
      const [hours, minutes] = originalTime.split(':').map(Number);
      const newMinutes = (hours * 60 + minutes + delayMinutes) % (24 * 60);
      const newHours = Math.floor(newMinutes / 60);
      const finalMinutes = newMinutes % 60;
      return `${String(newHours).padStart(2, '0')}h${String(finalMinutes).padStart(2, '0')}`;
    };

    const updateRandomFlight = () => {
      if (flights.length === 0) return;
      const flightToUpdateIndex = Math.floor(Math.random() * flights.length);
      const flight = flights[flightToUpdateIndex];
      
      const delay = Math.floor(Math.random() * 240) + 5;
      let status = 'Retard léger';
      if (delay > 120) status = 'Retard cosmique';
      else if (delay > 30) status = 'Retard artistique';

      flight.newTime = getNewTime(flight.time, delay);
      flight.status = status;
      
      renderFlights();
      const updatedRow = document.querySelector(`[data-flight-id="${flight.id}"]`);
      if (updatedRow) {
        updatedRow.classList.add('bg-primary/10');
        setTimeout(() => updatedRow.classList.remove('bg-primary/10'), 1000);
      }
    };

    const addDelayButton = document.getElementById('add-delay-button');
    if (addDelayButton) {
      addDelayButton.addEventListener('click', () => {
      const fromCity = CITIES[Math.floor(Math.random() * CITIES.length)];
      let toCity = CITIES[Math.floor(Math.random() * CITIES.length)];
      while (fromCity === toCity) toCity = CITIES[Math.floor(Math.random() * CITIES.length)];

      const newFlight = {
        id: `TZR${Math.floor(Math.random() * 900) + 100}`,
        from: fromCity,
        to: toCity,
        time: `${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 59)).padStart(2, '0')}`,
      };
      const delay = Math.floor(Math.random() * 240) + 5;
      newFlight.status = delay > 120 ? 'Retard cosmique' : (delay > 30 ? 'Retard artistique' : 'Retard léger');
      newFlight.newTime = getNewTime(newFlight.time, delay);
      
      flights.push(newFlight);
      if (flights.length > 10) flights.shift();
      renderFlights();
      });
    }

    renderFlights();
    setInterval(updateRandomFlight, 5000);
  }

  // --- Logique S.A.D (SadSection) ---
  const toastContainer = document.getElementById('toast-container');
  const showToast = (title, description) => {
    const toast = document.createElement('div');
    if (!toastContainer) return;
    toast.className = 'bg-destructive text-destructive-foreground p-4 rounded-lg shadow-lg mb-4 animate-in fade-in-50 slide-in-from-top-5';
    toast.innerHTML = `<h4 class="font-bold">${title}</h4><p class="text-sm">${description}</p>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('animate-out', 'fade-out-50', 'slide-out-to-right-5');
      setTimeout(() => toast.remove(), 500);
    }, 5000);
  };

  const downloadBtn = document.getElementById('download-form-button');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => { // Empêche le comportement par défaut si c'est un lien
      e.preventDefault();
      showToast("Erreur de connexion", "Serveur trop occupé. Veuillez réessayer dans 3 à 6 mois.");
    });
  }

  // Injection de la timeline S.A.D.
  const sadTimelineContainer = document.getElementById('sad-timeline-container');
  const icons = {
    FormsIcon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 text-primary"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path><path d="M12 11v6M12 3v4"></path></svg>`,
    StampIcon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 text-primary"><path d="M12 2v20M5 17H3m16 0h-2M7 5l-4 4 4 4M17 5l4 4-4 4"></path></svg>`,
  };
  if (sadTimelineContainer) { // Vérification de l'existence de l'élément
    sadTimelineContainer.innerHTML = SAD_TIMELINE.map((item, index) => `
    <div class="relative mb-12 flex items-center">
      <div class="flex w-full items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}">
        <div class="w-5/12 ${index % 2 === 0 ? 'order-last text-left pl-8' : 'order-first text-right pr-8'}">
          <h3 class="font-bold text-lg text-primary">${item.title}</h3>
          <p class="mt-1 text-sm text-muted-foreground">${item.description}</p>
        </div>
      </div>
      <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-background border-2 border-primary">
        ${icons[item.icon] || ''}
      </div>
    </div>
    `).join('');
  }

  // --- Logique FAQ (FaqSection) ---
  const faqContainer = document.getElementById('faq-container');
  if (faqContainer) { // Vérification de l'existence de l'élément
  faqContainer.innerHTML = FAQ_ITEMS.map(item => `
    <div class="border-b">
      <button type="button" class="faq-question flex items-center justify-between w-full py-5 text-sm font-medium text-left">
        <span>${item.question}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
      <div class="faq-answer overflow-hidden transition-all duration-300" style="max-height: 0;">
        <div class="pb-4 pt-1 text-sm text-muted-foreground">${item.answer}</div>
      </div>
    </div>
  `).join('');

  faqContainer.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const answer = button.nextElementSibling;
      const svg = button.querySelector('svg');
      const isOpen = answer.style.maxHeight !== '0px';
      
      if (isOpen) {
        answer.style.maxHeight = '0px';
        if (svg) svg.style.transform = 'rotate(0deg)'; // Vérification de l'existence de l'élément
      } else { 
        answer.style.maxHeight = answer.scrollHeight + 'px';
        if (svg) svg.style.transform = 'rotate(180deg)'; // Vérification de l'existence de l'élément
      }
    });
  });
  }

  // --- Logique du Konami Code ---
  const targetKonamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiCode = [];

  const handleKeyDown = (e) => {
    konamiCode.push(e.key);
    if (konamiCode.length > targetKonamiCode.length) {
      konamiCode.shift();
    }
    if (konamiCode.join('') === targetKonamiCode.join('')) {
      document.body.classList.add('cosmic-mode');
      setTimeout(() => {
        document.body.classList.remove('cosmic-mode');
      }, 10000);
      konamiCode = [];
    }
  };
  window.addEventListener('keydown', handleKeyDown);
});