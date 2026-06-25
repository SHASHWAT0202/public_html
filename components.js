// Function to load HTML components
async function loadComponent(url, elementId) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status}`);
    }
    const html = await response.text();
    document.getElementById(elementId).innerHTML = html;
    
    // Initialize navbar toggle functionality after navbar is loaded
    if (elementId === 'navbar') {
      initializeNavbar();
    }
  } catch (error) {
    console.error(`Error loading component from ${url}:`, error);
  }
}

// Function to initialize navbar functionality
function initializeNavbar() {
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (menuToggle && mobileMenu) {
    // Add click event listener to toggle mobile menu visibility
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      // When menu is shown, make sure it's displayed as a block on mobile
      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('flex');
        mobileMenu.classList.add('flex-col');
        mobileMenu.classList.add('w-full');
        mobileMenu.classList.add('bg-[rgb(18,18,62)]');
        mobileMenu.classList.add('absolute');
        mobileMenu.classList.add('top-16');
        mobileMenu.classList.add('left-0');
        mobileMenu.classList.add('px-4');
        mobileMenu.classList.add('py-2');
        mobileMenu.classList.add('shadow-lg');
      } else {
        // Reset classes when hiding
        mobileMenu.classList.remove('absolute');
      }
    });
    
    // Close mobile menu when clicking a nav link (on mobile)
    const navLinks = document.querySelectorAll('#mobileMenu a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) { // Only on mobile
          mobileMenu.classList.add('hidden');
          mobileMenu.classList.remove('absolute');
        }
      });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
      const isClickInsideNavbar = event.target.closest('nav');
      if (!isClickInsideNavbar && !mobileMenu.classList.contains('hidden') && window.innerWidth < 768) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('absolute');
      }
    });
  }
  
  // Add active class to current page in navigation
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('#mobileMenu a');
  
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentPath === linkPath || 
        (currentPath.includes(linkPath) && linkPath !== '/index.html')) {
      link.classList.add('text-[rgb(192,144,237)]');
      link.classList.add('font-semibold');
    }
  });
}

// Load components when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // Get the base path
  const currentPath = window.location.pathname;
  const isInSubfolder = currentPath.includes('/publicpg/');
  
  // Set paths based on location
  const navbarPath = isInSubfolder ? '../navbar.html' : './navbar.html';
  const footerPath = isInSubfolder ? '../footer.html' : './footer.html';
  
  // Load navbar and footer with the correct paths
  loadComponent(navbarPath, 'navbar');
  loadComponent(footerPath, 'footer');
  
  // Add padding to body to account for fixed navbar
  document.body.style.paddingTop = '80px';
}); 