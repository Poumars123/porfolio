// Initialisation AOS
AOS.init({ duration: 800, once: false, offset: 100 });

// WELCOME PAGE
const welcomePage = document.getElementById('welcomePage');
const portfolioMain = document.getElementById('portfolioMain');

document.getElementById('enterBtn').addEventListener('click', () => {
  welcomePage.classList.add('hide');
  portfolioMain.classList.add('show');
  setTimeout(() => {
    welcomePage.style.display = 'none';
  }, 800);
});

// Custom cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline) {
  document.addEventListener('mousemove', (e) => {
    cursorDot.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
    cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
  });
}

// Typing effect
const texts = ["Développeur Web Front-End", "Security Tester", "Freelance disponible", "React / JavaScript / Tailwind"];
let index = 0, charIndex = 0;
const typingElement = document.getElementById('typing');

function type() {
  if (typingElement) {
    if (charIndex < texts[index].length) {
      typingElement.innerHTML += texts[index].charAt(charIndex);
      charIndex++;
      setTimeout(type, 100);
    } else {
      setTimeout(erase, 2000);
    }
  }
}

function erase() {
  if (typingElement) {
    if (charIndex > 0) {
      typingElement.innerHTML = texts[index].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, 50);
    } else {
      index = (index + 1) % texts.length;
      setTimeout(type, 500);
    }
  }
}
type();

// Navbar scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar && window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else if (navbar) {
    navbar.classList.remove('scrolled');
  }
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
let isDark = true;

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const root = document.documentElement;
    if (isDark) {
      root.style.setProperty('--bg-dark', '#FFFFFF');
      root.style.setProperty('--bg-darker', '#F0F0F0');
      root.style.setProperty('--bg-card', '#F5F5F5');
      root.style.setProperty('--text-white', '#1A1A2E');
      root.style.setProperty('--text-gray', '#666666');
      themeToggle.innerHTML = '☀️';
    } else {
      root.style.setProperty('--bg-dark', '#0A0A0F');
      root.style.setProperty('--bg-darker', '#050508');
      root.style.setProperty('--bg-card', '#13131A');
      root.style.setProperty('--text-white', '#FFFFFF');
      root.style.setProperty('--text-gray', '#A1A1B0');
      themeToggle.innerHTML = '🌙';
    }
    isDark = !isDark;
  });
}

// Téléchargement CV (fichier PDF existant dans le dossier)
const downloadCVLink = document.getElementById('downloadCVLink');
if (downloadCVLink) {
  downloadCVLink.addEventListener('click', (e) => {
    e.preventDefault();
    

    const cvPath = 'mon_cv/CV_Pape_Oumar_Seck.pdf';
    
    // Créer un lien de téléchargement
    const link = document.createElement('a');
    link.href = cvPath;
    link.download = 'CV_Pape_Oumar_Seck.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}


// Formulaire de contact
const submitBtn = document.getElementById('submitContact');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
      alert(`Merci ${name} ! Votre message a bien été envoyé. Je vous répondrai dans les plus brefs délais.`);
      document.getElementById('name').value = '';
      document.getElementById('email').value = '';
      document.getElementById('message').value = '';
    } else {
      alert('Veuillez remplir tous les champs.');
    }
  });
}

// Menu burger
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
}

// Smooth scroll
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    if (this.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      if (navLinks) navLinks.classList.remove('active');
    }
  });
});
// Formulaire de contact avec AJAX (sans rechargement)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (!name || !email || !message) {
      formStatus.innerHTML = '<span style="color: #F59E0B;">❌ Veuillez remplir tous les champs.</span>';
      setTimeout(() => { formStatus.innerHTML = ''; }, 3000);
      return;
    }
    
    // Désactiver le bouton pendant l'envoi
    const submitBtn = document.getElementById('submitContact');
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Envoi en cours... <i class="fas fa-spinner fa-spin"></i>';
    formStatus.innerHTML = '<span style="color: #3B82F6;">📤 Envoi en cours...</span>';
    
    try {
      // Envoi vers FormSubmit via AJAX
      const response = await fetch('https://formsubmit.co/ajax/poumars123@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _captcha: false,
          _subject: 'Nouveau message depuis votre portfolio !'
        })
      });
      
      if (response.ok) {
        formStatus.innerHTML = '<span style="color: #10B981;">✅ Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.</span>';
        contactForm.reset();
      } else {
        throw new Error('Erreur réseau');
      }
    } catch (error) {
      formStatus.innerHTML = '<span style="color: #EF4444;">❌ Erreur lors de l\'envoi. Veuillez réessayer ou me contacter directement sur WhatsApp.</span>';
    } finally {
      // Réactiver le bouton
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Envoyer <i class="fas fa-paper-plane"></i>';
      
      // Effacer le message après 5 secondes
      setTimeout(() => { 
        if (formStatus.innerHTML.includes('succès') || formStatus.innerHTML.includes('Erreur')) {
          formStatus.innerHTML = '';
        }
      }, 5000);
    }
  });
}