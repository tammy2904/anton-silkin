/* Navbar scroll + mobile menu */
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');

function closeMobileMenu() {
  mobileMenu.classList.add('translate-x-full');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('overflow-hidden');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('translate-x-full');
  if (isOpen) {
    mobileMenu.classList.remove('translate-x-full');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('overflow-hidden');
  } else {
    closeMobileMenu();
  }
});

navLinks.forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('nav-scrolled');
  } else {
    navbar.classList.remove('nav-scrolled');
  }
});

/* Smooth scroll for anchor links */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* Scroll reveal animations */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* Gallery lightbox */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxFigure = document.getElementById('lightbox-figure');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const galleryItems = document.querySelectorAll('.gallery-item');

let currentGalleryIndex = 0;
const galleryImages = Array.from(galleryItems).map((item) => ({
  src: item.dataset.src || item.querySelector('img')?.getAttribute('src'),
  alt: item.dataset.alt || item.querySelector('img')?.alt || '',
}));

function openLightbox(index) {
  currentGalleryIndex = index;
  updateLightboxImage(false);
  lightbox.classList.remove('hidden');
  lightbox.classList.add('flex');
  document.body.classList.add('overflow-hidden');
  requestAnimationFrame(() => lightbox.classList.add('lightbox-visible'));
}

function closeLightbox() {
  lightbox.classList.remove('lightbox-visible');
  setTimeout(() => {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }, 350);
}

function updateLightboxImage(animate = true) {
  const img = galleryImages[currentGalleryIndex];
  if (!img) return;

  const applyImage = () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCounter.textContent = `${currentGalleryIndex + 1} / ${galleryImages.length}`;
    lightboxImg.classList.remove('lightbox-changing');
  };

  if (animate && lightbox.classList.contains('lightbox-visible')) {
    lightboxImg.classList.add('lightbox-changing');
    setTimeout(applyImage, 180);
  } else {
    applyImage();
  }
}

function showPrevImage(e) {
  e?.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
  updateLightboxImage();
}

function showNextImage(e) {
  e?.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
  updateLightboxImage();
}

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => openLightbox(index));
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(index);
    }
  });
});

lightboxClose?.addEventListener('click', (e) => {
  e.stopPropagation();
  closeLightbox();
});
lightboxPrev?.addEventListener('click', showPrevImage);
lightboxNext?.addEventListener('click', showNextImage);

lightboxFigure?.addEventListener('click', (e) => e.stopPropagation());

lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox?.classList.contains('hidden')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === 'ArrowRight') showNextImage();
    return;
  }
  if (!videoModal?.classList.contains('hidden') && e.key === 'Escape') {
    closeVideoModal();
  }
});

/* Video gallery modal */
const videoModal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const videoModalTitle = document.getElementById('video-modal-title');
const videoModalClose = document.getElementById('video-modal-close');
const videoModalInner = document.getElementById('video-modal-inner');
const videoCards = document.querySelectorAll('.video-card');

function openVideoModal(src, title) {
  if (!videoModal || !modalVideo) return;
  modalVideo.src = src;
  if (videoModalTitle) videoModalTitle.textContent = title || '';
  videoModal.classList.remove('hidden');
  videoModal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
  requestAnimationFrame(() => videoModal.classList.add('video-modal-visible'));
  modalVideo.play().catch(() => {});
}

function closeVideoModal() {
  if (!videoModal || !modalVideo) return;
  videoModal.classList.remove('video-modal-visible');
  modalVideo.pause();
  modalVideo.removeAttribute('src');
  modalVideo.load();
  setTimeout(() => {
    videoModal.classList.add('hidden');
    videoModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }, 350);
}

videoCards.forEach((card) => {
  const preview = card.querySelector('video');
  preview?.play().catch(() => {});

  card.addEventListener('click', () => {
    openVideoModal(card.dataset.video, card.dataset.title);
  });

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openVideoModal(card.dataset.video, card.dataset.title);
    }
  });
});

videoModalClose?.addEventListener('click', (e) => {
  e.stopPropagation();
  closeVideoModal();
});

videoModalInner?.addEventListener('click', (e) => e.stopPropagation());

videoModal?.addEventListener('click', (e) => {
  if (e.target === videoModal) closeVideoModal();
});

/* Booking form */
const bookingForm = document.getElementById('booking-form');
const formSuccess = document.getElementById('form-success');

bookingForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.classList.remove('hidden');
  bookingForm.reset();
  setTimeout(() => formSuccess.classList.add('hidden'), 5000);
});
