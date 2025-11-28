document.addEventListener('DOMContentLoaded', () => {
  console.log('ZynapseTech site ready.');
  
  // Hamburger menu functionality
  const hamburger = document.querySelector('.hamburger-menu');
  const nav = document.querySelector('header nav');
  const navLinks = document.querySelectorAll('header nav ul li a:not(.has-submenu > a)');
  const submenuParents = document.querySelectorAll('header nav ul li.has-submenu');
  
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      nav.classList.toggle('active');
      
      // Prevent body scroll when menu is open
      if (nav.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
    
    // Mobile submenu toggle
    submenuParents.forEach(parent => {
      const link = parent.querySelector('a');
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          parent.classList.toggle('open');
          
          // Close other submenus
          submenuParents.forEach(otherParent => {
            if (otherParent !== parent) {
              otherParent.classList.remove('open');
            }
          });
        }
      });
    });
    
    // Close menu when clicking on nav links (not submenu parents)
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
        // Close all submenus
        submenuParents.forEach(parent => parent.classList.remove('open'));
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
        submenuParents.forEach(parent => parent.classList.remove('open'));
      }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('active')) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
        submenuParents.forEach(parent => parent.classList.remove('open'));
      }
    });
  }
  
  // Handle window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      hamburger?.classList.remove('active');
      nav?.classList.remove('active');
      document.body.style.overflow = '';
      submenuParents.forEach(parent => parent.classList.remove('open'));
    }
  });
});
