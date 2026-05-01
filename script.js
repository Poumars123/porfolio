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

// Téléchargement CV (fichier PDF)
const downloadCVLink = document.getElementById('downloadCVLink');
if (downloadCVLink) {
  downloadCVLink.addEventListener('click', (e) => {
    e.preventDefault();
    
    const cvContent = `
PAPE OUMAR SECK
=================

CONTACT
📞 +221 76 185 01 04
📧 poumars123@gmail.com
📍 Dakar, Sénégal

PROFIL
Développeur Web Front-End & Security Tester passionné par la création d'expériences web modernes et sécurisées.

COMPÉTENCES
• Front-End : HTML5, CSS3, JavaScript, React, Tailwind
• Outils : Git, GitHub, VSCode, Figma
• Cybersécurité : Kali Linux, Wireshark, Nmap, VPN

EXPÉRIENCES
• Chef de service commercial - TABS (2022-Présent)
• Conseiller technico-commercial - K'SERV SARL (2021-2022)
• Chauffeur/Convoyeur - Paps (2020-2021)
• Co-fondateur - Digital Conceptor (2023-Présent)

FORMATION
• Licence Informatique de Gestion - ENSUP Afrique (2019-2022)
• Baccalauréat Littéraire (2019-2020)

CERTIFICATIONS
• Certification Informatique & Internet – Force-N
• Développement Web & IA – GOMYCODE
• Cyber Security Bootcamp – CompTIA Security+ 701

LANGUES
• Français : Courant
• Wolof : Langue maternelle
    `;
    
    const blob = new Blob([cvContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV_Pape_Oumar_Seck.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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