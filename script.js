// ============================================
// SLIDER FUNCTIONALITY
// ============================================
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) {
      slide.classList.add('active');
    }
  });
}

function changeSlide(direction) {
  currentSlide += direction;
  if (currentSlide >= totalSlides) {
    currentSlide = 0;
  } else if (currentSlide < 0) {
    currentSlide = totalSlides - 1;
  }
  showSlide(currentSlide);
}

// Auto-slide functionality
function autoSlide() {
  setInterval(() => {
    changeSlide(1);
  }, 5000);
}

// Initialize slider
if (slides.length > 0) {
  showSlide(0);
  autoSlide();
}

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// PROJECT DATA WITH IMAGE MAPPING
// ============================================
const projectsData = [
  {
    id: 1,
    type: 'government',
    name: 'RAJA MIRASUTHAR HOSPITAL',
    location: 'Thanjavur',
    description: 'Complete gypsum plastering for government hospital facility.',
    image: 'images/raja-mirasuthar-thanjavur-4.jpg' // Hospital sign image
  },
  {
    id: 2,
    type: 'institutional',
    name: 'i School',
    location: 'Hosur',
    description: 'High-quality gypsum plastering for educational institution.',
    image: 'images/i-school-hosur.jpg' // School building with yellow buses
  },
  {
    id: 3,
    type: 'commercial',
    name: 'Abdul Rahman Complex',
    location: 'Thanjavur',
    description: 'Commercial building plastering project with premium finish.',
    image: 'images/abdul-rahman-complex.jpg' // Commercial plaza building
  },
  {
    id: 4,
    type: 'residential',
    name: 'Residential Project 1',
    location: 'Thanjavur',
    description: 'Premium gypsum plastering for residential building.',
    image: 'images/residential-thanjavur.jpg'
  },
];

// Image mapping function - maps projects to available images with fallbacks
function getProjectImage(project) {
  // If project has specific image, use it
  if (project.image) {
    return project.image;
  }
  
  // Map by project type
  const typeImageMap = {
    'government': 'images/service.jpg',
    'institutional': 'images/about1.jpg',
    'commercial': 'images/service.jpg',
    'residential': 'images/about.png'
  };
  
  // Map by location (if specific images exist)
  const locationImageMap = {
    'Thanjavur': 'images/service.jpg',
    'Hosur': 'images/about1.jpg',
    'Trichy': 'images/about.png',
    'Kumbakonam': 'images/service.jpg'
  };
  
  // Try location first, then type, then default
  return locationImageMap[project.location] || typeImageMap[project.type] || 'images/service.jpg';
}

// ============================================
// LOAD AND DISPLAY PROJECTS
// ============================================
function loadProjects(filter = 'all') {
  const container = document.getElementById('projectsContainer');
  if (!container) return;

  // Use default projects data (finished projects only)
  let projects = projectsData;
  
  // Optionally save to localStorage for consistency
  try {
    localStorage.setItem('projects', JSON.stringify(projects));
  } catch (e) {
    console.error('Error saving projects:', e);
  }

  // Filter projects
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.type === filter);

  // Clear container
  container.innerHTML = '';

  // Display projects
  if (filteredProjects.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: #64748b; grid-column: 1/-1;">No projects found in this category.</p>';
    return;
  }

  filteredProjects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    const projectImage = getProjectImage(project);
    const fallbackImage = project.type === 'government' ? 'images/service.jpg' : 
                         project.type === 'institutional' ? 'images/about1.jpg' :
                         project.type === 'commercial' ? 'images/service.jpg' : 'images/about.png';
    
    projectCard.innerHTML = `
      <img src="${projectImage}" alt="${project.name} - ${project.location}" class="project-image" onerror="this.src='${fallbackImage}'">
      <div class="project-info">
        <span class="project-type">${project.type.toUpperCase()}</span>
        <h3>${project.name}</h3>
        <p><strong>Location:</strong> ${project.location}</p>
        <p>${project.description}</p>
      </div>
    `;
    container.appendChild(projectCard);
  });
}

// ============================================
// PROJECT FILTER FUNCTIONALITY
// ============================================
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');
      // Get filter value
      const filter = this.getAttribute('data-filter');
      // Load filtered projects
      loadProjects(filter);
    });
  });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      message: form.message.value,
      timestamp: new Date().toISOString()
    };

    // Save to localStorage
    try {
      let contacts = [];
      const stored = localStorage.getItem('contacts');
      if (stored) {
        contacts = JSON.parse(stored);
      }
      contacts.push(formData);
      localStorage.setItem('contacts', JSON.stringify(contacts));
    } catch (e) {
      console.error('Error saving contact:', e);
    }

    // Show success message
    alert('Thank you for your message! We will get back to you soon.');
    
    // Reset form
    form.reset();
  });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
  });
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  // Load projects
  loadProjects('all');
  
  // Initialize filters
  initProjectFilters();
  
  // Initialize contact form
  initContactForm();
  
  // Initialize header scroll effect
  initHeaderScroll();
  
  // Initialize calculator input
  const areaInput = document.getElementById('plasterArea');
  if (areaInput) {
    areaInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        calculateCost();
      }
    });
  }
  
  console.log('JSquare Traders website loaded successfully!');
});

// ============================================
// UTILITY FUNCTIONS
// ============================================
// Function to save projects (for admin panel integration)
function saveProjects(projects) {
  try {
    localStorage.setItem('projects', JSON.stringify(projects));
    loadProjects(document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all');
    return true;
  } catch (e) {
    console.error('Error saving projects:', e);
    return false;
  }
}

// Function to get projects
function getProjects() {
  try {
    const stored = localStorage.getItem('projects');
    return stored ? JSON.parse(stored) : projectsData;
  } catch (e) {
    return projectsData;
  }
}

// Function to get contacts
function getContacts() {
  try {
    const stored = localStorage.getItem('contacts');
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    return [];
  }
}

// ============================================
// COST CALCULATOR
// ============================================
function calculateCost() {
  const areaInput = document.getElementById('plasterArea');
  const area = parseFloat(areaInput.value);
  
  if (!area || area < 3000) {
    alert('Please enter an area of 3000 Sq.Ft or greater.');
    return;
  }
  
  // Estimated rate per sq.ft (this should be updated based on actual rates)
  const ratePerSqft = 45; // Rs. 45 per sq.ft (example rate)
  const totalCost = area * ratePerSqft;
  
  // Water saving calculation (approximately 10 liters per sq.ft for cement plaster)
  const waterSavingPerSqft = 10;
  const totalWaterSaving = area * waterSavingPerSqft;
  
  // Update results
  document.getElementById('totalCost').textContent = 'Rs. ' + totalCost.toLocaleString('en-IN');
  document.getElementById('ratePerSqft').textContent = 'Rs. ' + ratePerSqft + ' per Sq.Ft';
  document.getElementById('waterSaving').textContent = totalWaterSaving.toLocaleString('en-IN') + ' liters';
}

