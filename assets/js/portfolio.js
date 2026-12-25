const work = [
  ['LeadInteract', 'app.leadinteract.com/admin/login', 'lead', 'A sales CRM for assigning leads, making calls, scheduling follow-ups and tracking team performance.', true],
  ['Van Removals', 'vanremovals.bhaltech.com/', 'van', 'Customers can choose a move type, request a quote and book a van for a home, office or student move.'],
  ['SalesTrendz', 'www.salestrendz.com/', 'sales', 'Sales managers can follow field reps’ actual routes in real time and review attendance and customer visits.', true],
  ['iRestora PLUS', 'irestoraplus.bhaltech.com', 5, 'A restaurant point-of-sale system for managing orders and sales.'],
  ['Maati Crafts', 'www.maaticrafts.com/', 3, 'An online storefront for handcrafted clothing and textiles.'],
  ['Homely', 'www.homely.com.au/', 8, 'Australian property search with listings and neighbourhood reviews.'],
  ['SkinMedics', 'skinmedics.be', 4, 'A skincare store with product collections and beauty advice.'],
  ['PennyChat', 'www.pennychat.app', 6, 'A messaging platform where creators can earn money chatting with fans.'],
  ['Chefstoppe', 'chefstoppe.com', 7, 'A recipe search platform for discovering dishes and planning meals.'],
  ['DCBB', 'www.dcbb.be', 9, 'A company website showcasing timber and forestry services.'],
  ['Best-Mix', 'www.best-mix.be', 10, 'A product catalogue for horse feed and nutrition.'],
  ['Sparks Fitness', 'www.sparksfitness.net', 11, 'A fitness equipment store for home and commercial gyms.'],
  ['Inno Supps', 'www.innosupps.com', 12, 'A supplement store with product bundles and best-selling collections.'],
  ['Paloma', 'www.palomanv.be', 13, 'A catalogue of feed and care products for racing pigeons.']
];
const grid = document.querySelector('#projects');
const more = document.querySelector('#more');
const filters = document.querySelectorAll('.filters button');
function render(mobile, expanded = false) {
  const list = mobile ? work.filter(item => item[4]) : work;
  grid.innerHTML = list.slice(0, expanded ? list.length : 6).map(([name, url, image, description, both]) =>
    `<a class="project" href="https://${url}" target="_blank" rel="noopener">
      <div class="preview"><img loading="lazy" src="assets/img/work/${image}.jpg" alt=""></div>
      <div class="details"><small>${both ? 'Web + Mobile' : 'Web'}</small>
      <h3>${name} <i class="bi bi-arrow-up-right"></i></h3><p>${description}</p></div></a>`).join('');
  more.hidden = list.length <= 6;
  more.textContent = expanded ? 'Show fewer projects' : 'Show all ' + list.length + ' web projects';
  more.setAttribute('aria-expanded', expanded);
}
filters.forEach((btn, index) => btn.onclick = () => {
  filters.forEach(item => item.setAttribute('aria-pressed', item === btn));
  render(index === 1);
});
more.onclick = () => {
  const collapse = more.getAttribute('aria-expanded') === 'true';
  render(false, !collapse);
  if (collapse) document.querySelector('#portfolio').scrollIntoView();
  else grid.children[6].focus();
};
render(false);
const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function toggle(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
document.addEventListener('click', e => toggle(menu.contains(e.target) && !nav.classList.contains('open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});
function highlight() {
  const active = [...document.querySelectorAll('section,footer')].reverse().find(s => s.getBoundingClientRect().top <= 140);
  for (const link of nav.children) {
    if (active && link.hash === '#' + active.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();
