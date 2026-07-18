
// Small helper: smooth scroll for nav links
document.addEventListener('click', function(e){
	const a = e.target.closest('a[href^="#"]');
	if(!a) return;
	const href = a.getAttribute('href');
	if(href === '#') return;
	e.preventDefault();
	const el = document.querySelector(href);
	if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
});

// Header scroll: add class when scrolled for glass effect
const header = document.querySelector('.site-header');
function onScroll(){
	if(window.scrollY > 18) header.classList.add('scrolled'); else header.classList.remove('scrolled');
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.getElementById('mainNav');
if(navToggle && mainNav){
	navToggle.addEventListener('click', ()=>{
		const open = mainNav.classList.toggle('open');
		navToggle.classList.toggle('open', open);
		navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
	});
	// close when link clicked
	mainNav.addEventListener('click', (e)=>{
		if(e.target.classList.contains('nav-link')){
			mainNav.classList.remove('open');
			navToggle.classList.remove('open');
			navToggle.setAttribute('aria-expanded','false');
		}
	});
}

// Reveal on scroll (prefers-reduced-motion respected)
if('IntersectionObserver' in window){
	const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if(!prefersReduced){
		const io = new IntersectionObserver((entries)=>{
			entries.forEach(ent=>{
				if(ent.isIntersecting) ent.target.classList.add('in-view');
			});
		},{threshold:0.12});
		document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
	} else {
		// if reduced motion, make reveals visible immediately
		document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in-view'));
	}
}

// Contact form handling (simple client-side demo)
const contactForm = document.getElementById('contactForm');
if(contactForm){
	contactForm.addEventListener('submit', function(e){
		e.preventDefault();
		const formStatus = contactForm.querySelector('.form-status');
		const name = contactForm.elements['name'].value.trim();
		const email = contactForm.elements['email'].value.trim();
		const message = contactForm.elements['message'].value.trim();
		if(!name || !email || !message){
			formStatus.textContent = 'Please fill all fields.';
			formStatus.style.color = '#ffcccb';
			return;
		}
		// Simulate sending
		formStatus.textContent = 'Sending...';
		formStatus.style.color = 'var(--muted)';
		setTimeout(()=>{
			contactForm.reset();
			formStatus.textContent = 'Message sent — I will reply soon.';
			formStatus.style.color = 'var(--teal)';
			setTimeout(()=> formStatus.textContent = '', 6000);
		}, 900);
	});
}

// Sticky header: add .scrolled when user scrolls down
(function(){
	const header = document.querySelector('.site-header');
	if(!header) return;
	const onScroll = () => {
		if(window.scrollY > 20) header.classList.add('scrolled');
		else header.classList.remove('scrolled');
	};
	window.addEventListener('scroll', onScroll, {passive:true});
	// init
	onScroll();
})();

// Theme toggle + footer year
(function(){
	const themeToggle = document.getElementById('themeToggle');
	const persisted = localStorage.getItem('site-theme');
	const body = document.body;
	if(persisted === 'alt'){
		body.classList.add('alt-theme');
		if(themeToggle) themeToggle.setAttribute('aria-pressed','true');
	}
	if(themeToggle){
		themeToggle.addEventListener('click', ()=>{
			const isAlt = body.classList.toggle('alt-theme');
			themeToggle.setAttribute('aria-pressed', isAlt ? 'true' : 'false');
			localStorage.setItem('site-theme', isAlt ? 'alt' : 'default');
		});
	}
	// footer year
	const y = document.getElementById('year');
	if(y) y.textContent = new Date().getFullYear();
})();
