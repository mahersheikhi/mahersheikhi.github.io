window.addEventListener('scroll', () => {
    const scrollBar = document.getElementById('scrollBar');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    scrollBar.style.width = ((scrollTop / scrollHeight) * 100) + '%';
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 300);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (scrollY >= (section.offsetTop - 120)) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href').slice(1) === current);
    });
});

const mobileToggle = document.getElementById('mobileToggle');
const navLinksContainer = document.getElementById('navLinks');
mobileToggle.addEventListener('click', () => navLinksContainer.classList.toggle('active'));

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        navLinksContainer.classList.remove('active');
        const target = document.getElementById(anchor.getAttribute('href').substring(1));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const certificateLink = document.getElementById('medicalCertificateLink');
const certificateLightbox = document.getElementById('certLightbox');
const certificateClose = document.getElementById('certificateClose');

certificateLink.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    certificateLightbox.classList.add('active');
    certificateClose.focus();
});

function closeLightbox() {
    certificateLightbox.classList.remove('active');
    certificateLink.focus();
}

certificateClose.addEventListener('click', closeLightbox);
certificateLightbox.addEventListener('click', (event) => {
    if (event.target === certificateLightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && certificateLightbox.classList.contains('active')) {
        closeLightbox();
    }
});
