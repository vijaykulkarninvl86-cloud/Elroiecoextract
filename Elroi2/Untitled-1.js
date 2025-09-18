// set footer year
document.getElementById('year').textContent = new Date().getFullYear();

// menu controls
const hamburgerBtn = document.getElementById('hamburgerBtn');
const menuOverlay = document.getElementById('menuOverlay');
const closeMenuBtn = document.getElementById('closeMenu');

function openMenu(){
  hamburgerBtn.classList.add('open');
  hamburgerBtn.setAttribute('aria-expanded', 'true');
  menuOverlay.classList.add('show');
  menuOverlay.setAttribute('aria-hidden', 'false');
  // trap focus - focus first menu item
  const first = menuOverlay.querySelector('.menu-item');
  if(first) first.focus();
}
function closeMenu(){
  hamburgerBtn.classList.remove('open');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  menuOverlay.classList.remove('show');
  menuOverlay.setAttribute('aria-hidden', 'true');
  hamburgerBtn.focus();
}

hamburgerBtn.addEventListener('click', ()=> {
  if(menuOverlay.classList.contains('show')) closeMenu(); else openMenu();
});
closeMenuBtn.addEventListener('click', closeMenu);

// close when clicking outside the card
menuOverlay.addEventListener('click', (e)=>{
  if(e.target === menuOverlay) closeMenu();
});

// smooth scroll helper (keeps header offset)
function scrollToId(id) {
  const el = document.getElementById(id);
  if(!el) return;
  const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 64;
  const top = el.getBoundingClientRect().top + window.pageYOffset;
  window.scrollTo({ top: top - headerHeight - 8, behavior: 'smooth' });
}

// wire up menu links
document.querySelectorAll('.menu-item').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const target = a.getAttribute('data-target');
    closeMenu();
    // allow menu close animation briefly before scrolling
    setTimeout(()=> {
      if(target === 'top') window.scrollTo({top:0, behavior:'smooth'});
      else scrollToId(target);
    }, 180);
  });
});

// also handle URL hash on load
if(location.hash){
  const id = location.hash.replace('#','');
  setTimeout(()=>{ if(id==='top') window.scrollTo({top:0, behavior:'smooth'}); else scrollToId(id); }, 120);
}

// close on Escape key
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && menuOverlay.classList.contains('show')) closeMenu();
});