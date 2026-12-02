/* ============================================================
   MOSAIC LAB — JavaScript
   
   Handles: Image slideshow, mobile navigation, scroll animations
   
   📝 SLIDESHOW SETTINGS:
   Change SLIDE_INTERVAL below to adjust auto-play speed (in ms)
   ============================================================ */

const SLIDE_INTERVAL = 5000; // 5 seconds between slides

// ── SLIDESHOW ──
document.addEventListener('DOMContentLoaded', () => {
  // Target the specific container for our bottom slideshow
  const slideshowContainer = document.querySelector('.research-slideshow');
  
  if (slideshowContainer) {
    // ✏️ ONLY select the slides and dots inside our specific research slideshow container
    const slides = slideshowContainer.querySelectorAll('.research-slide');
    const dots = slideshowContainer.querySelectorAll('.research-dot');
    
    let currentSlide = 0;
    let slideTimer;

    function goToSlide(index) {
      // Remove active states from the current slide and dot
      slides[currentSlide].classList.remove('active');
      if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
      
      // Calculate loop cleanly (e.g. index 3 with 3 slides loops perfectly back to index 0)
      currentSlide = (index + slides.length) % slides.length;
      
      // Add active states to the newly requested slide and dot
      slides[currentSlide].classList.add('active');
      if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    function startAutoPlay() {
      slideTimer = setInterval(nextSlide, SLIDE_INTERVAL);
    }

    function resetAutoPlay() {
      clearInterval(slideTimer);
      startAutoPlay();
    }

    // Arrow buttons located specifically inside our container
    const prevBtn = slideshowContainer.querySelector('.slide-arrow.prev');
    const nextBtn = slideshowContainer.querySelector('.slide-arrow.next');
    
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });

    // Dot buttons matching click behavior
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { goToSlide(i); resetAutoPlay(); });
    });

    startAutoPlay();
  }

  // ── MOBILE NAV TOGGLE ──
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // ── SCROLL FADE-IN ANIMATION ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .person-card, .pub-item, .course-item, .news-item').forEach(el => {
    observer.observe(el);
  });
});
// ── GALLERY PAGE SLIDESHOW LOGIC ──
document.addEventListener('DOMContentLoaded', () => {
  const galleryContainer = document.querySelector('.gallery-slideshow-container');
  
  if (galleryContainer) {
    const slides = galleryContainer.querySelectorAll('.gallery-slide');
    const dots = document.querySelectorAll('.gallery-dot');
    const leftArrow = galleryContainer.querySelector('.arrow-left');
    const rightArrow = galleryContainer.querySelector('.arrow-right');
    let currentGalleryIndex = 0;

    function showSlide(index) {
      // Handle bounds looping smoothly
      if (index >= slides.length) currentGalleryIndex = 0;
      else if (index < 0) currentGalleryIndex = slides.length - 1;
      else currentGalleryIndex = index;

      // Clear active classes from everything
      slides.forEach(slide => slide.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));

      // Enable target slide and indicator element
      slides[currentGalleryIndex].classList.add('active');
      if (dots[currentGalleryIndex]) {
        dots[currentGalleryIndex].classList.add('active');
      }
    }

    // Arrow Listeners
    if (leftArrow) {
      leftArrow.addEventListener('click', () => showSlide(currentGalleryIndex - 1));
    }
    if (rightArrow) {
      rightArrow.addEventListener('click', () => showSlide(currentGalleryIndex + 1));
    }

    // Dot Navigation Listeners
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => showSlide(i));
    });
  }
});
