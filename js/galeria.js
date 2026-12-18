(() => {
  const EVENTS_GALLERY = {
    'afglng-2026': {
      tag: '01 · Cimeira & Operação LED',
      title: 'Africa Gas & LNG Summit 2026',
      desc: 'Maputo · Operação de ecrã principal, registo institucional e captação multicâmara.',
      photos: [
        { src: './assets/telaled.jpg', alt: 'Painel LED em plenário', caption: 'Painel LED e cenografia de plenário' },
        { src: './assets/video.jpg', alt: 'Câmara principal em conferência', caption: 'Câmara principal e cobertura de painéis' },
        { src: './assets/servico-geral.jpg', alt: 'Materiais de imprensa', caption: 'Apoio editorial e materiais de imprensa' }
      ]
    },
    'mozita-2026': {
      tag: '02 · Festival & Audiovisual',
      title: 'MOZITA Jazz Festival 2026',
      desc: 'Maputo · Bastidores de palco, cobertura móvel e integração com portal de bilhetes.',
      photos: [
        { src: './assets/servico-video.jpg', alt: 'Bastidores e direcção de cena', caption: 'Bastidores e direcção de cena' },
        { src: './assets/video.jpg', alt: 'Captação móvel no evento', caption: 'Captação móvel junto ao público' },
        { src: './assets/websites.png', alt: 'Portal de bilhetes QR', caption: 'Portal de inscrições e bilhetes QR' }
      ]
    },
    'ventura-portal': {
      tag: '03 · Operação Digital & Eventos',
      title: 'Ventura · Portais e Credenciação',
      desc: 'Maputo · Fluxo de inscrições, emissão de passes e monitorização de acesso.',
      photos: [
        { src: './assets/websites.png', alt: 'Fluxo de inscrição web', caption: 'Fluxo de inscrição e check-in' },
        {
          src: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=85&w=1200',
          alt: 'Painel operacional',
          caption: 'Painel de controlo e validação'
        }
      ]
    }
  };

  function initGallery() {
    const filters = document.querySelectorAll('.gallery-filter');
    const cards = document.querySelectorAll('.event-cover-card');
    const modal = document.getElementById('eventModal');
    if (!modal) return;

    const modalTag = document.getElementById('modalEventTag');
    const modalTitle = document.getElementById('modalEventTitle');
    const modalDesc = document.getElementById('modalEventDesc');
    const modalMainImg = document.getElementById('modalMainImg');
    const modalCounter = document.getElementById('modalPhotoCounter');
    const modalCaption = document.getElementById('modalPhotoCaption');
    const modalThumbs = document.getElementById('modalThumbs');
    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');

    let activeAlbum = null;
    let activeIndex = 0;

    const renderPhoto = (index) => {
      if (!activeAlbum) return;
      const photos = activeAlbum.photos;
      activeIndex = (index + photos.length) % photos.length;
      const photo = photos[activeIndex];

      modalMainImg.src = photo.src;
      modalMainImg.alt = photo.alt;
      modalCounter.textContent = `Imagem ${activeIndex + 1} de ${photos.length}`;
      modalCaption.textContent = photo.caption;

      modalThumbs.querySelectorAll('.modal-thumb').forEach((thumb, idx) => {
        thumb.classList.toggle('is-active', idx === activeIndex);
      });
    };

    const openEventModal = (eventId) => {
      const album = EVENTS_GALLERY[eventId];
      if (!album) return;
      activeAlbum = album;
      activeIndex = 0;

      modalTag.textContent = album.tag;
      modalTitle.textContent = album.title;
      modalDesc.textContent = album.desc;

      modalThumbs.innerHTML = '';
      album.photos.forEach((photo, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'modal-thumb';
        btn.setAttribute('aria-label', `Ver imagem ${idx + 1}: ${photo.caption}`);
        btn.innerHTML = `<img src="${photo.src}" alt="${photo.alt}">`;
        btn.addEventListener('click', () => renderPhoto(idx));
        modalThumbs.appendChild(btn);
      });

      renderPhoto(0);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeEventModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      modalMainImg.src = '';
      activeAlbum = null;
      document.body.style.overflow = '';
    };

    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filters.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle('is-active', isMatch);
          b.setAttribute('aria-selected', String(isMatch));
        });
        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });

    document.querySelectorAll('.event-cover-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const card = trigger.closest('.event-cover-card');
        openEventModal(card?.dataset.eventId);
      });
    });

    prevBtn?.addEventListener('click', () => renderPhoto(activeIndex - 1));
    nextBtn?.addEventListener('click', () => renderPhoto(activeIndex + 1));

    modal.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-close')) closeEventModal();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeEventModal();
      if (e.key === 'ArrowLeft') renderPhoto(activeIndex - 1);
      if (e.key === 'ArrowRight') renderPhoto(activeIndex + 1);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }
})();