/* 
========================================================================
   DOCTOR I - JAVASCRIPT APPLICATION ENGINE
   Description: Handles application data state, geolocation simulation,
                live search/filtering, modals, SOS HUD, reviews, and dark mode.
========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // Initialize icons
  lucide.createIcons();

  /* ==========================================
     1. APPLICATION DATA STORES
     ========================================== */
  const APP_STATE = {
    currentLocation: 'Madhya Pradesh',
    userCoordinates: { lat: 23.2599, lng: 77.4126 },
    activeFilter: 'all',
    sortBy: 'distance',
    searchQuery: '',
    selectedSpecialty: '',
    selectedDisease: '',
    theme: 'light'
  };

  const HOSPITALS_DATABASE = [
    {
      id: 'hosp-1',
      name: 'AIIMS Bhopal Hospital',
      rating: 4.8,
      distance: 1.2,
      address: 'Saket Nagar, Bhopal, MP',
      specialties: ['Cardiology', 'Pediatrics', 'Neurology', 'General Health'],
      openStatus: true,
      emergencyAvailable: true,
      locationName: 'Madhya Pradesh',
      image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80',
      featured: true,
      description: 'Apex public medical university of national importance providing top-grade clinical wards and JCI standard cardiac units.'
    },
    {
      id: 'hosp-2',
      name: 'Apollo Hospitals Indore',
      rating: 4.9,
      distance: 2.8,
      address: 'Vijay Nagar, Indore, MP',
      specialties: ['Cardiology', 'Neurology', 'Orthopedics', 'General Health'],
      openStatus: true,
      emergencyAvailable: true,
      locationName: 'Madhya Pradesh',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
      featured: true,
      description: 'Premier luxury clinical network with advanced cath labs, neuro ICU centers, and joint replacement specialties.'
    },
    {
      id: 'hosp-3',
      name: 'Choithram Hospital & Research Centre',
      rating: 4.7,
      distance: 0.8,
      address: 'Manik Bagh Road, Indore, MP',
      specialties: ['Pediatrics', 'Dermatology', 'General Health'],
      openStatus: true,
      emergencyAvailable: true,
      locationName: 'Madhya Pradesh',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
      featured: false,
      description: 'State-of-the-art diagnostic and research facility with child recovery wings and professional dermatologists.'
    },
    {
      id: 'hosp-4',
      name: 'Bansal Hospital Bhopal',
      rating: 4.5,
      distance: 2.2,
      address: 'Shahpura, Bhopal, MP',
      specialties: ['Cardiology', 'Neurology', 'Orthopedics'],
      openStatus: true,
      emergencyAvailable: true,
      locationName: 'Madhya Pradesh',
      image: 'https://images.unsplash.com/photo-1586773860418-d3b3de97e963?auto=format&fit=crop&w=600&q=80',
      featured: true,
      description: 'Premium multi-specialty care hospital located by Shahpura Lake, specializing in complex joint surgery and cardiovascular rehabilitation.'
    },
    {
      id: 'hosp-5',
      name: 'Bombay Hospital Indore',
      rating: 4.4,
      distance: 3.5,
      address: 'Eastern Ring Road, Indore, MP',
      specialties: ['Dermatology', 'General Health'],
      openStatus: false,
      emergencyAvailable: false,
      locationName: 'Madhya Pradesh',
      image: 'https://images.unsplash.com/photo-1586773860418-d3b3de97e963?auto=format&fit=crop&w=600&q=80',
      featured: false,
      description: 'Highly rated walk-in clinic for skin consultations, physical assessments, and outpatient medical testing.'
    },
    {
      id: 'hosp-6',
      name: 'Fortis Hospital Mumbai',
      rating: 4.9,
      distance: 1.5,
      address: 'Mulund West, Mumbai, Maharashtra',
      specialties: ['Cardiology', 'Neurology', 'Orthopedics'],
      openStatus: true,
      emergencyAvailable: true,
      locationName: 'India',
      image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80',
      featured: true,
      description: 'Four-time JCI accredited multi-specialty hospital with robotic surgery divisions and high-risk cardiac centers.'
    },
    {
      id: 'hosp-7',
      name: 'Medanta - The Medicity Delhi NCR',
      rating: 4.8,
      distance: 2.5,
      address: 'Sector 38, Gurugram, Haryana',
      specialties: ['Cardiology', 'Pediatrics', 'Neurology', 'General Health'],
      openStatus: true,
      emergencyAvailable: true,
      locationName: 'India',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
      featured: true,
      description: "One of India's largest medical institutions featuring 1250+ beds, a dedicated Heart Institute, and liver transplant divisions."
    },
    {
      id: 'hosp-8',
      name: 'Max Super Specialty Hospital Delhi',
      rating: 4.6,
      distance: 4.6,
      address: 'Saket, New Delhi',
      specialties: ['Dermatology', 'General Health'],
      openStatus: false,
      emergencyAvailable: false,
      locationName: 'India',
      image: 'https://images.unsplash.com/photo-1586773860418-d3b3de97e963?auto=format&fit=crop&w=600&q=80',
      featured: false,
      description: 'Top accredited referral care center for dermatology consultation, standard health screenings, and wellness plans.'
    }
  ];

  const DOCTORS_DATABASE = [
    {
      id: 'doc-1',
      name: 'Dr. Rajesh Sharma',
      specialty: 'Cardiologist',
      experience: 14,
      rating: 4.9,
      reviewsCount: 320,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&h=300&q=80',
      hospitalName: 'AIIMS Bhopal Hospital',
      fee: '₹800'
    },
    {
      id: 'doc-2',
      name: 'Dr. Priyanka Joshi',
      specialty: 'Pediatrician',
      experience: 12,
      rating: 4.8,
      reviewsCount: 280,
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&h=300&q=80',
      hospitalName: 'Apollo Hospitals Indore',
      fee: '₹600'
    },
    {
      id: 'doc-3',
      name: 'Dr. Amit Verma',
      specialty: 'Neurologist',
      experience: 18,
      rating: 5.0,
      reviewsCount: 410,
      image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=300&h=300&q=80',
      hospitalName: 'Medanta - The Medicity Delhi NCR',
      fee: '₹1200'
    },
    {
      id: 'doc-4',
      name: 'Dr. Sandeep Patel',
      specialty: 'Orthopedic Specialist',
      experience: 15,
      rating: 4.7,
      reviewsCount: 195,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&h=300&q=80',
      hospitalName: 'Bansal Hospital Bhopal',
      fee: '₹700'
    },
    {
      id: 'doc-5',
      name: 'Dr. Neha Gupta',
      specialty: 'Dermatologist',
      experience: 9,
      rating: 4.8,
      reviewsCount: 140,
      image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=300&h=300&q=80',
      hospitalName: 'Bombay Hospital Indore',
      fee: '₹500'
    },
    {
      id: 'doc-6',
      name: 'Dr. Vikram Malhotra',
      specialty: 'General Physician',
      experience: 11,
      rating: 4.6,
      reviewsCount: 225,
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&h=300&q=80',
      hospitalName: 'Fortis Hospital Mumbai',
      fee: '₹900'
    }
  ];

  const PACKAGES_DATABASE = [
    {
      id: 'pkg-1',
      name: 'Swasthya Basic Wellness',
      price: '₹999',
      oldPrice: '₹1,999',
      testsCount: 24,
      features: ['Complete Blood Count', 'Blood Sugar Fasting', 'Kidney Function Test', 'Free Home Collection'],
      popular: false,
      icon: 'sparkles'
    },
    {
      id: 'pkg-2',
      name: 'Premium Heart & Cardiac Screen',
      price: '₹2,499',
      oldPrice: '₹4,999',
      testsCount: 48,
      features: ['Lipid Profile Standard', 'ECG Analysis', 'Cardiac Risk Assessment', 'Doctor Consultation Included', 'Free Home Collection'],
      popular: true,
      icon: 'heart-pulse'
    },
    {
      id: 'pkg-3',
      name: 'Senior Citizen Comprehensive Care',
      price: '₹3,499',
      oldPrice: '₹6,999',
      testsCount: 64,
      features: ['Liver Profile Standard', 'Thyroid Profile', 'Vitamin D3 & B12', 'Geriatric Specialist Review', 'Free Home Collection'],
      popular: false,
      icon: 'shield-check'
    }
  ];

  const REVIEWS_DATABASE = [
    {
      id: 'rev-1',
      reviewer: 'Jessica Sharma',
      hospitalName: 'AIIMS Bhopal Hospital',
      rating: 5,
      text: 'Saved my family member during a sudden cardiac event. The doctors at AIIMS Bhopal responded immediately and set up emergency cardiac ICU diagnostics. Highly grateful!',
      date: 'June 18, 2026'
    },
    {
      id: 'rev-2',
      reviewer: 'Anoop Kumar',
      hospitalName: 'Apollo Hospitals Indore',
      rating: 5,
      text: 'Excellent experience during child checkup. The staff at Vijay Nagar is highly responsive and clean pediatric sections make checkups peaceful.',
      date: 'May 29, 2026'
    },
    {
      id: 'rev-3',
      reviewer: 'Rahul Verma',
      hospitalName: 'Medanta - The Medicity Delhi NCR',
      rating: 4,
      text: 'Very advanced facilities. Consulted Dr. Amit Verma for neuro testing and got top-quality reports in short time. Excellent diagnostic infrastructure.',
      date: 'April 14, 2026'
    }
  ];

  const FAQS_DATABASE = [
    {
      id: 'faq-1',
      question: 'How does the "Detect Location" search filter work?',
      answer: 'When you tap "Detect Location", the system simulates a GPS coordinates fetch to determine your nearest city, adjusts local hospital distances in real-time, and orders them with the closest hospital first.'
    },
    {
      id: 'faq-2',
      question: 'What happens when I trigger the Emergency SOS alarm?',
      answer: 'The SOS alarm starts a 5-second countdown HUD. During this, it coordinates with nearby medical networks, establishes simulated GPS tracking, transmits telemetry details to the closest hospital, and arranges priority admittance. You can cancel at any time.'
    },
    {
      id: 'faq-3',
      question: 'Are doctors listed affiliated directly with partner hospitals?',
      answer: 'Yes, all doctors listed on Doctor I are fully certified practitioners working actively in the OPD or emergency departments of our partner accredited hospital networks.'
    },
    {
      id: 'faq-4',
      question: 'How do I book a preventive health package?',
      answer: 'Click "Book Package" on any package card. A confirmation window will request patient details. Once booked, a certified medical lab assistant is assigned for free home blood sample collection within 24 hours.'
    }
  ];

  // List of mock locations for autocomplete dropdown suggestions
  const LOCATIONS_LIST = [
    { name: 'Madhya Pradesh', lat: 23.2599, lng: 77.4126 },
    { name: 'India', lat: 20.5937, lng: 78.9629 },
    { name: 'Bhopal', lat: 23.2599, lng: 77.4126 },
    { name: 'Indore', lat: 22.7196, lng: 75.8577 },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
    { name: 'Delhi', lat: 28.7041, lng: 77.1025 }
  ];


  /* ==========================================
     2. DOM ELEMENTS QUERY SELECTORS
     ========================================== */
  // Navigation & Theme
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const navLocationBtn = document.getElementById('navLocationBtn');
  const currentUserLocation = document.getElementById('currentUserLocation');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const menuOpenIcon = document.getElementById('menuOpenIcon');
  const menuCloseIcon = document.getElementById('menuCloseIcon');

  // Search Engine inputs
  const searchLocation = document.getElementById('searchLocation');
  const detectLocationBtn = document.getElementById('detectLocationBtn');
  const locationSuggestions = document.getElementById('locationSuggestions');
  const searchHospitalName = document.getElementById('searchHospitalName');
  const findDoctorDropdown = document.getElementById('findDoctorDropdown');
  const diseaseDropdown = document.getElementById('diseaseDropdown');
  const searchSubmitBtn = document.getElementById('searchSubmitBtn');

  // Filters & Grid Containers
  const resultsCount = document.getElementById('resultsCount');
  const filterPillsContainer = document.getElementById('filterPillsContainer');
  const sortBySelect = document.getElementById('sortBySelect');
  const hospitalsGrid = document.getElementById('hospitalsGrid');
  const featuredGrid = document.getElementById('featuredGrid');
  const doctorSlider = document.getElementById('doctorSlider');
  const packagesGrid = document.getElementById('packagesGrid');
  
  // Doctor Navigation
  const doctorPrevBtn = document.getElementById('doctorPrevBtn');
  const doctorNextBtn = document.getElementById('doctorNextBtn');

  // SOS Panel
  const emergencySOSBtn = document.getElementById('emergencySOSBtn');
  const sosModal = document.getElementById('sosModal');
  const closeSosModalBtn = document.getElementById('closeSosModalBtn');
  const cancelSosBtn = document.getElementById('cancelSosBtn');
  const sosCountdown = document.getElementById('sosCountdown');
  const sosLocationTag = document.getElementById('sosLocationTag');
  const sosAmbulanceETA = document.getElementById('sosAmbulanceETA');
  const sosProgressBar = document.getElementById('sosProgressBar');
  const sosTerminalLog = document.getElementById('sosTerminalLog');

  // Booking Modal
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingModalBtn = document.getElementById('closeBookingModalBtn');
  const cancelBookingBtn = document.getElementById('cancelBookingBtn');
  const appointmentBookingForm = document.getElementById('appointmentBookingForm');
  const bookingTargetId = document.getElementById('bookingTargetId');
  const bookingTargetType = document.getElementById('bookingTargetType');
  const selectedEntityPreview = document.getElementById('selectedEntityPreview');
  const bookDate = document.getElementById('bookDate');

  // Reviews sidebar
  const reviewHospitalDropdown = document.getElementById('reviewHospital');
  const starRatingInput = document.getElementById('starRatingInput');
  const addReviewForm = document.getElementById('addReviewForm');
  const reviewsFeed = document.getElementById('reviewsFeed');

  // FAQ Accordion
  const faqAccordion = document.getElementById('faqAccordion');

  // Toast Container
  const toastContainer = document.getElementById('toastContainer');


  /* ==========================================
     3. APP INIT & STORAGE CONFIGS
     ========================================== */
  function initializeApp() {
    // 1. Load Theme configuration
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // Set date input limit to today or future
    const today = new Date().toISOString().split('T')[0];
    if (bookDate) bookDate.min = today;

    // 2. Initial Data Rendering
    renderHospitals();
    renderFeaturedHospitals();
    renderDoctors();
    renderPackages();
    renderReviews();
    renderFAQs();
    populateHospitalReviewDropdown();

    // Set user Location text
    currentUserLocation.textContent = APP_STATE.currentLocation;
    
    // Toast welcome message
    showToast('Welcome to Doctor I. Searching Madhya Pradesh care networks.', 'info');
  }


  /* ==========================================
     4. COMPONENT RENDER PIPELINES
     ========================================== */

  // Render hospitals with sorting & filtering criteria
  function renderHospitals() {
    hospitalsGrid.innerHTML = '';
    
    // Filter hospitals by active inputs
    let filteredHospitals = HOSPITALS_DATABASE.filter(hosp => {
      // 1. Location match
      const matchesLoc = hosp.locationName.toLowerCase() === APP_STATE.currentLocation.toLowerCase();
      if (!matchesLoc) return false;

      // 2. Name search match
      if (APP_STATE.searchQuery) {
        const query = APP_STATE.searchQuery.toLowerCase();
        const matchesName = hosp.name.toLowerCase().includes(query);
        const matchesSpec = hosp.specialties.some(s => s.toLowerCase().includes(query));
        const matchesAddr = hosp.address.toLowerCase().includes(query);
        if (!matchesName && !matchesSpec && !matchesAddr) return false;
      }

      // 3. Doctor specialty match
      if (APP_STATE.selectedSpecialty) {
        const hasSpecialty = hosp.specialties.includes(APP_STATE.selectedSpecialty);
        if (!hasSpecialty) return false;
      }

      // 4. Disease specialty match
      if (APP_STATE.selectedDisease) {
        const hasDisease = hosp.specialties.includes(APP_STATE.selectedDisease);
        if (!hasDisease) return false;
      }

      // 5. Pill Filter tab match
      if (APP_STATE.activeFilter === 'emergency') {
        return hosp.emergencyAvailable;
      } else if (APP_STATE.activeFilter === 'open') {
        return hosp.openStatus;
      } else if (APP_STATE.activeFilter === 'rated') {
        return hosp.rating >= 4.5;
      } else if (APP_STATE.activeFilter === 'nearby') {
        return hosp.distance <= 3.0;
      }

      return true;
    });

    // Sort criteria
    filteredHospitals.sort((a, b) => {
      if (APP_STATE.sortBy === 'distance') {
        return a.distance - b.distance;
      } else if (APP_STATE.sortBy === 'rating') {
        return b.rating - a.rating;
      } else if (APP_STATE.sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

    resultsCount.textContent = `Showing ${filteredHospitals.length} hospitals`;

    if (filteredHospitals.length === 0) {
      hospitalsGrid.innerHTML = `
        <div class="col-span-2 text-center py-12 w-full" style="grid-column: 1 / -1;">
          <div style="font-size: 3rem; margin-bottom: 12px;">🔍</div>
          <h3>No Clinics or Hospitals Found</h3>
          <p style="color: var(--text-secondary); margin-top: 6px;">Try adjusting your keywords, selecting a different filter, or selecting "All Locations".</p>
        </div>
      `;
      return;
    }

    filteredHospitals.forEach(hosp => {
      const card = document.createElement('article');
      card.className = 'hospital-card';
      
      const specialtyTags = hosp.specialties
        .map(spec => `<span class="specialty-tag">${spec}</span>`)
        .join('');

      card.innerHTML = `
        <div class="h-card-image-box">
          <img src="${hosp.image}" alt="${hosp.name}" loading="lazy">
          <span class="rating-badge">
            <i data-lucide="star"></i>
            <span>${hosp.rating}</span>
          </span>
          <span class="distance-badge">
            <i data-lucide="navigation"></i>
            <span>${hosp.distance} km</span>
          </span>
        </div>
        <div class="h-card-body">
          <div class="h-card-title-row">
            <h3 class="h-card-name">${hosp.name}</h3>
            ${hosp.emergencyAvailable ? `
              <span class="emergency-status-badge">
                <span class="beacon-dot"></span>
                <span>24/7 ER</span>
              </span>
            ` : ''}
          </div>
          
          <div class="h-card-address">
            <i data-lucide="map-pin"></i>
            <span>${hosp.address}</span>
          </div>

          <div class="h-card-specialties">
            ${specialtyTags}
          </div>

          <div class="h-card-meta-row">
            <div class="h-card-status ${hosp.openStatus ? 'open' : 'closed'}">
              <span class="status-dot ${hosp.openStatus ? 'open' : 'closed'}"></span>
              <span>${hosp.openStatus ? 'Open Now' : 'Closed'}</span>
            </div>
            <button class="btn-book-card" onclick="openBookingModal('${hosp.id}', 'hospital')">
              <i data-lucide="calendar"></i>
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      `;
      hospitalsGrid.appendChild(card);
    });

    lucide.createIcons();
  }

  // Render Premium Featured Hospital Cards
  function renderFeaturedHospitals() {
    featuredGrid.innerHTML = '';
    const featuredList = HOSPITALS_DATABASE.filter(h => h.featured);
    
    featuredList.forEach(hosp => {
      const card = document.createElement('div');
      card.className = 'featured-card';
      card.innerHTML = `
        <div class="f-card-header">
          <div class="f-card-logo-box">
            <i data-lucide="building-2"></i>
          </div>
          <div class="f-card-title-group">
            <h3>${hosp.name}</h3>
            <span class="f-card-accredit">JCI & WHO Accredited</span>
          </div>
        </div>
        <p>${hosp.description}</p>
        <ul class="f-card-features-list">
          <li><i data-lucide="check-circle-2"></i> Private Luxury Recovery Rooms</li>
          <li><i data-lucide="check-circle-2"></i> Smart Tele-ICU Facilities Available</li>
          <li><i data-lucide="check-circle-2"></i> Direct SOS Admission Pre-admit priority</li>
        </ul>
        <a href="#hospitals" class="f-card-action" onclick="setFeaturedSearch('${hosp.name}')">
          <span>Search This Hospital</span>
          <i data-lucide="arrow-right"></i>
        </a>
      `;
      featuredGrid.appendChild(card);
    });
    lucide.createIcons();
  }

  // Render Top Doctor profiles
  function renderDoctors() {
    doctorSlider.innerHTML = '';
    DOCTORS_DATABASE.forEach(doc => {
      const card = document.createElement('div');
      card.className = 'doctor-card';
      card.innerHTML = `
        <div class="doc-avatar-box">
          <img src="${doc.image}" alt="${doc.name}" loading="lazy">
          <span class="doc-badge">Verified</span>
        </div>
        <h3 class="doc-name">${doc.name}</h3>
        <span class="doc-specialty">${doc.specialty}</span>
        <span class="doc-experience">${doc.experience} Years Experience</span>
        
        <div class="doc-stats">
          <div>
            <span class="doc-stat-val">
              <i data-lucide="star"></i> ${doc.rating}
            </span>
            <span class="doc-stat-lbl">Rating</span>
          </div>
          <div>
            <span class="doc-stat-val">${doc.fee}</span>
            <span class="doc-stat-lbl">OPD Fee</span>
          </div>
        </div>

        <button class="btn-primary w-full" onclick="openBookingModal('${doc.id}', 'doctor')">
          <i data-lucide="calendar-check-2"></i>
          <span>Consult Now</span>
        </button>
      `;
      doctorSlider.appendChild(card);
    });
    lucide.createIcons();
  }

  // Render Health Package cards
  function renderPackages() {
    packagesGrid.innerHTML = '';
    PACKAGES_DATABASE.forEach(pkg => {
      const card = document.createElement('div');
      card.className = 'package-card';
      
      const featuresHTML = pkg.features
        .map(feat => `<li><i data-lucide="check"></i> <span>${feat}</span></li>`)
        .join('');

      card.innerHTML = `
        ${pkg.popular ? `<div class="pop-ribbon">Best Value</div>` : ''}
        <div class="pkg-icon-box">
          <i data-lucide="${pkg.icon}"></i>
        </div>
        <h3 class="pkg-title">${pkg.name}</h3>
        <span class="pkg-features-sum">Includes ${pkg.testsCount} Core Health Tests</span>
        
        <div class="pkg-price-row">
          <span class="pkg-price">${pkg.price}</span>
          <span class="pkg-old-price">${pkg.oldPrice}</span>
        </div>

        <ul class="pkg-list">
          ${featuresHTML}
        </ul>

        <button class="btn-secondary w-full" onclick="openBookingModal('${pkg.id}', 'package')">
          <span>Book Checkup Pack</span>
          <i data-lucide="chevron-right"></i>
        </button>
      `;
      packagesGrid.appendChild(card);
    });
    lucide.createIcons();
  }

  // Render client testimonials reviews feed
  function renderReviews() {
    reviewsFeed.innerHTML = '';
    REVIEWS_DATABASE.forEach(rev => {
      const card = document.createElement('div');
      card.className = 'review-card';
      
      let starsHTML = '';
      for (let i = 1; i <= 5; i++) {
        starsHTML += `<i data-lucide="star" style="${i <= rev.rating ? 'fill: var(--color-yellow); color: var(--color-yellow);' : 'color: var(--text-muted);'}"></i>`;
      }

      const initials = rev.reviewer.split(' ').map(n => n[0]).join('');

      card.innerHTML = `
        <div class="rev-header">
          <div class="rev-user-info">
            <div class="rev-avatar">${initials}</div>
            <div>
              <h4 class="rev-name">${rev.reviewer}</h4>
              <span class="rev-hospital-tag">Reviewed: ${rev.hospitalName}</span>
            </div>
          </div>
          <div class="rev-stars">
            ${starsHTML}
          </div>
        </div>
        <p class="rev-text">"${rev.text}"</p>
      `;
      reviewsFeed.appendChild(card);
    });
    lucide.createIcons();
  }

  // Render collapsible FAQ Accordion
  function renderFAQs() {
    faqAccordion.innerHTML = '';
    FAQS_DATABASE.forEach((faq, index) => {
      const item = document.createElement('div');
      item.className = `faq-item ${index === 0 ? 'active' : ''}`;
      
      item.innerHTML = `
        <button class="faq-header" aria-expanded="${index === 0 ? 'true' : 'false'}">
          <span>${faq.question}</span>
          <div class="faq-icon-box">
            <i data-lucide="chevron-down"></i>
          </div>
        </button>
        <div class="faq-body" style="${index === 0 ? 'max-height: 200px;' : ''}">
          <div class="faq-body-content">
            <p>${faq.answer}</p>
          </div>
        </div>
      `;
      
      // Accordion Event Listener
      const header = item.querySelector('.faq-header');
      const body = item.querySelector('.faq-body');
      
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all accordion panels
        document.querySelectorAll('.faq-item').forEach(otherItem => {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-body').style.maxHeight = null;
          otherItem.querySelector('.faq-header').setAttribute('aria-expanded', 'false');
        });

        if (!isActive) {
          item.classList.add('active');
          body.style.maxHeight = body.scrollHeight + "px";
          header.setAttribute('aria-expanded', 'true');
        }
      });

      faqAccordion.appendChild(item);
    });
    lucide.createIcons();
  }


  /* ==========================================
     5. GEOLOCATION & LOCATION SYSTEM
     ========================================== */
  
  // Set Featured Search keyword from premium cards
  window.setFeaturedSearch = function(hospitalName) {
    searchHospitalName.value = hospitalName;
    APP_STATE.searchQuery = hospitalName;
    renderHospitals();
  };

  // Toggle Location selection
  function updateLocation(locName) {
    APP_STATE.currentLocation = locName;
    currentUserLocation.textContent = locName;
    searchLocation.value = locName;
    
    // Redraw with location matching
    renderHospitals();
    showToast(`Location changed to ${locName}. Listings updated.`, 'info');
  }

  // Trigger Geolocation Simulator
  function triggerLocationDetection() {
    currentUserLocation.textContent = 'Locating...';
    searchLocation.value = 'Locating...';
    showToast('GPS requested. Contacting geolocation satellites...', 'info');

    setTimeout(() => {
      // Pick random location from database
      const randomLoc = LOCATIONS_LIST[Math.floor(Math.random() * LOCATIONS_LIST.length)];
      
      // Update coordinates & distances randomly
      HOSPITALS_DATABASE.forEach(hosp => {
        if (hosp.locationName.toLowerCase() === randomLoc.name.toLowerCase()) {
          hosp.distance = parseFloat((Math.random() * 4.2 + 0.3).toFixed(1));
        }
      });

      updateLocation(randomLoc.name);
    }, 1500);
  }


  /* ==========================================
     6. FILTER, SEARCH & SORT TRIGGERS
     ========================================== */
  
  // Search submit action
  function submitQuerySearch() {
    APP_STATE.searchQuery = searchHospitalName.value.trim();
    APP_STATE.selectedSpecialty = findDoctorDropdown.value;
    APP_STATE.selectedDisease = diseaseDropdown.value;

    // Check if location input is valid and configured
    const locInput = searchLocation.value.trim();
    const matchedLoc = LOCATIONS_LIST.find(l => l.name.toLowerCase() === locInput.toLowerCase());
    if (matchedLoc && matchedLoc.name !== APP_STATE.currentLocation) {
      updateLocation(matchedLoc.name);
    } else {
      renderHospitals();
    }
  }

  // Filter Pill buttons
  filterPillsContainer.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;

    // Toggle active state
    filterPillsContainer.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
    pill.classList.add('active');

    APP_STATE.activeFilter = pill.dataset.filter;
    renderHospitals();
  });

  // Sort dropdown
  sortBySelect.addEventListener('change', () => {
    APP_STATE.sortBy = sortBySelect.value;
    renderHospitals();
  });

  // Autocomplete Suggestions
  searchLocation.addEventListener('input', () => {
    const val = searchLocation.value.trim().toLowerCase();
    locationSuggestions.innerHTML = '';
    
    if (!val) {
      locationSuggestions.style.display = 'none';
      return;
    }

    const matched = LOCATIONS_LIST.filter(l => l.name.toLowerCase().includes(val));
    
    if (matched.length === 0) {
      locationSuggestions.style.display = 'none';
      return;
    }

    matched.forEach(loc => {
      const item = document.createElement('div');
      item.className = 'autocomplete-item';
      item.innerHTML = `<i data-lucide="map-pin"></i> <span>${loc.name}</span>`;
      
      item.addEventListener('click', () => {
        updateLocation(loc.name);
        locationSuggestions.style.display = 'none';
      });

      locationSuggestions.appendChild(item);
    });

    lucide.createIcons();
    locationSuggestions.style.display = 'block';
  });

  // Close Autocomplete if clicking outside
  document.addEventListener('click', (e) => {
    if (!searchLocation.contains(e.target) && !locationSuggestions.contains(e.target)) {
      locationSuggestions.style.display = 'none';
    }
  });


  /* ==========================================
     7. APPOINTMENT BOOKING PROCESS
     ========================================== */
  
  window.openBookingModal = function(entityId, entityType) {
    bookingTargetId.value = entityId;
    bookingTargetType.value = entityType;

    selectedEntityPreview.innerHTML = '';
    
    if (entityType === 'hospital') {
      const entity = HOSPITALS_DATABASE.find(h => h.id === entityId);
      selectedEntityPreview.innerHTML = `
        <img class="preview-avatar" src="${entity.image}" alt="${entity.name}">
        <div>
          <h4 class="preview-name">${entity.name}</h4>
          <p class="preview-sub">${entity.address}</p>
        </div>
      `;
      bookingModalTitle.textContent = 'Confirm Clinic Consult Slot';
      bookingModalSubtitle.textContent = 'Pick date and patient specifications for general hospital appointment.';
    } else if (entityType === 'doctor') {
      const entity = DOCTORS_DATABASE.find(d => d.id === entityId);
      selectedEntityPreview.innerHTML = `
        <img class="preview-avatar" src="${entity.image}" alt="${entity.name}">
        <div>
          <h4 class="preview-name">${entity.name}</h4>
          <p class="preview-sub">${entity.specialty} (${entity.hospitalName})</p>
        </div>
      `;
      bookingModalTitle.textContent = 'Confirm Specialist Appointment';
      bookingModalSubtitle.textContent = 'Schedule immediate video or in-person consult with selected physician.';
    } else if (entityType === 'package') {
      const entity = PACKAGES_DATABASE.find(p => p.id === entityId);
      selectedEntityPreview.innerHTML = `
        <div class="preview-avatar bg-blue-tint" style="display:flex;align-items:center;justify-content:center;color:var(--color-primary);border-radius:var(--radius-full);"><i data-lucide="${entity.icon}"></i></div>
        <div>
          <h4 class="preview-name">${entity.name}</h4>
          <p class="preview-sub">${entity.price} (Includes Home Collection)</p>
        </div>
      `;
      bookingModalTitle.textContent = 'Schedule Preventive Diagnostics';
      bookingModalSubtitle.textContent = 'Confirm date for lab representative to arrive for home blood sample draw.';
    }

    bookingModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Lock background scrolling
    lucide.createIcons();
  };

  function closeBookingModal() {
    bookingModal.style.display = 'none';
    document.body.style.overflow = '';
    appointmentBookingForm.reset();
  }


  /* ==========================================
     8. CRITICAL EMERGENCY SOS HUD SIMULATOR
     ========================================== */
  
  let sosTimer = null;
  let countdownVal = 5;

  // Open SOS system
  function startSOSAlarm() {
    sosModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Set parameters
    countdownVal = 5;
    sosCountdown.textContent = countdownVal;
    sosLocationTag.textContent = APP_STATE.currentLocation;
    sosAmbulanceETA.textContent = 'Calculating...';
    sosProgressBar.style.width = '0%';
    
    sosTerminalLog.innerHTML = '<div>[SYSTEM] Emergency beacon initialized...</div>';
    
    const logs = [
      'Transmitting critical medical telemetry...',
      'Determining nearby hospital ER slots...',
      'Pinging local Ambulance networks...',
      'Connecting to nearest dispatch division...'
    ];

    let logIdx = 0;

    sosTimer = setInterval(() => {
      countdownVal--;
      sosCountdown.textContent = countdownVal;
      sosProgressBar.style.width = `${(5 - countdownVal) * 20}%`;

      if (logIdx < logs.length) {
        appendTerminalLog(`[SYSTEM] ${logs[logIdx]}`);
        logIdx++;
      }

      if (countdownVal <= 0) {
        clearInterval(sosTimer);
        completeSOSDispatch();
      }
    }, 1000);
  }

  function appendTerminalLog(text) {
    const logLine = document.createElement('div');
    logLine.textContent = text;
    sosTerminalLog.appendChild(logLine);
    sosTerminalLog.scrollTop = sosTerminalLog.scrollHeight;
  }

  function completeSOSDispatch() {
    sosCountdown.textContent = 'ACTIVE';
    sosAmbulanceETA.textContent = '4 mins';
    
    // Find closest open/emergency hospital
    const nearbyER = HOSPITALS_DATABASE.find(h => h.locationName === APP_STATE.currentLocation && h.emergencyAvailable) || HOSPITALS_DATABASE[0];
    
    appendTerminalLog(`[DISPATCH] AMBULANCE UNIT #98 DISPATCHED.`);
    appendTerminalLog(`[DISPATCH] Route mapped to: ${nearbyER.name}.`);
    appendTerminalLog(`[STATUS] ER Room prepared. Staff notified for pre-admit routing.`);

    showToast(`Emergency crew dispatched to location. ETA: 4 minutes. Routing to ${nearbyER.name}.`, 'error');
  }

  function cancelSOSAlarm() {
    if (sosTimer) {
      clearInterval(sosTimer);
      sosTimer = null;
    }
    sosModal.style.display = 'none';
    document.body.style.overflow = '';
    showToast('SOS Alert canceled.', 'info');
  }

  function closeSosModal() {
    if (sosTimer) {
      clearInterval(sosTimer);
      sosTimer = null;
    }
    sosModal.style.display = 'none';
    document.body.style.overflow = '';
  }


  /* ==========================================
     9. REVIEW SYSTEM & FORM PROCESSOR
     ========================================== */
  
  function populateHospitalReviewDropdown() {
    reviewHospitalDropdown.innerHTML = '<option value="">Choose Hospital</option>';
    HOSPITALS_DATABASE.forEach(hosp => {
      const option = document.createElement('option');
      option.value = hosp.name;
      option.textContent = hosp.name;
      reviewHospitalDropdown.appendChild(option);
    });
  }

  // Handle Review Star clicks
  let selectedRatingInput = 5;
  starRatingInput.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    selectedRatingInput = parseInt(btn.dataset.val);
    
    // Reset star highlights
    starRatingInput.querySelectorAll('button').forEach(star => {
      const starVal = parseInt(star.dataset.val);
      if (starVal <= selectedRatingInput) {
        star.classList.add('active');
        star.querySelector('i').setAttribute('data-lucide', 'star');
      } else {
        star.classList.remove('active');
        star.querySelector('i').removeAttribute('fill');
      }
    });
    lucide.createIcons();
  });


  /* ==========================================
     10. THEME SWITCHING (DARK/LIGHT)
     ========================================== */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    APP_STATE.theme = theme;
    localStorage.setItem('theme', theme);
  }

  function toggleTheme() {
    const newTheme = APP_STATE.theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    showToast(`Theme switched to ${newTheme} mode.`, 'info');
  }


  /* ==========================================
     11. TOAST NOTIFICATION CONTAINER
     ========================================== */
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast`;
    
    let iconName = 'check-circle';
    if (type === 'info') iconName = 'info';
    if (type === 'error') iconName = 'alert-triangle';

    toast.innerHTML = `
      <i data-lucide="${iconName}" class="${type}"></i>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);
    lucide.createIcons();

    // Auto dismiss
    setTimeout(() => {
      toast.style.transform = 'translateX(110%)';
      toast.style.opacity = '0';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  }


  /* ==========================================
     12. DOCTORS CAROUSEL NAVIGATOR
     ========================================== */
  let currentScroll = 0;
  
  if (doctorNextBtn && doctorPrevBtn) {
    doctorNextBtn.addEventListener('click', () => {
      const cardWidth = doctorSlider.querySelector('.doctor-card').offsetWidth + 24; // Width + gap
      const maxScroll = doctorSlider.scrollWidth - doctorSlider.offsetWidth;
      currentScroll = Math.min(currentScroll + cardWidth, maxScroll);
      doctorSlider.style.transform = `translateX(-${currentScroll}px)`;
    });

    doctorPrevBtn.addEventListener('click', () => {
      const cardWidth = doctorSlider.querySelector('.doctor-card').offsetWidth + 24;
      currentScroll = Math.max(currentScroll - cardWidth, 0);
      doctorSlider.style.transform = `translateX(-${currentScroll}px)`;
    });
  }


  /* ==========================================
     13. ATTACH GENERAL EVENT LISTENERS
     ========================================== */
  
  // Navigation Mobile Toggle
  mobileMenuBtn.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('mobile-active');
    if (isActive) {
      menuOpenIcon.style.display = 'none';
      menuCloseIcon.style.display = 'block';
    } else {
      menuOpenIcon.style.display = 'block';
      menuCloseIcon.style.display = 'none';
    }
  });

  // Close Mobile Menu when clicking a nav link
  navMenu.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) {
      navMenu.classList.remove('mobile-active');
      menuOpenIcon.style.display = 'block';
      menuCloseIcon.style.display = 'none';
    }
  });

  // Dark theme switch
  themeToggleBtn.addEventListener('click', toggleTheme);

  // Search Submit elements
  searchSubmitBtn.addEventListener('click', submitQuerySearch);
  detectLocationBtn.addEventListener('click', triggerLocationDetection);
  navLocationBtn.addEventListener('click', triggerLocationDetection);

  // Booking Modal closes
  closeBookingModalBtn.addEventListener('click', closeBookingModal);
  cancelBookingBtn.addEventListener('click', closeBookingModal);
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeBookingModal();
  });

  // SOS Action clicks
  emergencySOSBtn.addEventListener('click', startSOSAlarm);
  closeSosModalBtn.addEventListener('click', closeSosModal);
  cancelSosBtn.addEventListener('click', cancelSOSAlarm);
  sosModal.addEventListener('click', (e) => {
    if (e.target === sosModal) closeSosModal();
  });

  // Submit appointment booking form
  appointmentBookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookPatientName').value;
    const date = document.getElementById('bookDate').value;
    const time = document.getElementById('bookTime').value;
    const type = bookingTargetType.value;
    const targetId = bookingTargetId.value;

    let targetName = '';
    if (type === 'hospital') {
      targetName = HOSPITALS_DATABASE.find(h => h.id === targetId).name;
    } else if (type === 'doctor') {
      targetName = DOCTORS_DATABASE.find(d => d.id === targetId).name;
    } else if (type === 'package') {
      targetName = PACKAGES_DATABASE.find(p => p.id === targetId).name;
    }

    closeBookingModal();
    showToast(`Successfully scheduled! Patient: ${name}. Slot: ${date} at ${time} with ${targetName}.`, 'success');
  });

  // Submit patient reviews form
  addReviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const reviewer = document.getElementById('reviewerName').value;
    const hospitalName = reviewHospitalDropdown.value;
    const text = document.getElementById('reviewText').value;

    const newReview = {
      id: `rev-${REVIEWS_DATABASE.length + 1}`,
      reviewer,
      hospitalName,
      rating: selectedRatingInput,
      text,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    REVIEWS_DATABASE.unshift(newReview);
    renderReviews();
    addReviewForm.reset();
    
    // Reset rating stars to 5
    selectedRatingInput = 5;
    starRatingInput.querySelectorAll('button').forEach(b => {
      b.classList.add('active');
      b.querySelector('i').setAttribute('data-lucide', 'star');
    });
    lucide.createIcons();

    showToast('Verified review submitted. Thank you for sharing your experience!', 'success');
  });

  // Trigger app init
  initializeApp();
});
