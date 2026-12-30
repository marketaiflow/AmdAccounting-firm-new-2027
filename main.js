const SUBFOLDERS = [
  'about', 'ai-tools', 'consultation', 'contact', 'packages',
  'quickbooks', 'resources', 'services', 'tax-calendar', 'usa-tax',
  'xero', 'zoho'
];

function getFolderParts() {
  return location.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
}

function getCurrentFolder() {
  const parts = getFolderParts();
  const last = parts[parts.length - 1] || '';
  if (SUBFOLDERS.includes(last)) return last;
  if (/^index\.html?$/i.test(last) && parts.length >= 2) {
    const parent = parts[parts.length - 2];
    if (SUBFOLDERS.includes(parent)) return parent;
  }
  return '';
}

function isSubfolder() {
  return Boolean(getCurrentFolder());
}

function basePath() {
  return isSubfolder() ? '../' : './';
}

function cleanCurrentUrl() {
  if (/\/index\.html?$/i.test(location.pathname)) {
    const cleanPath = location.pathname.replace(/index\.html?$/i, '');
    history.replaceState(null, '', cleanPath + location.search + location.hash);
  }
}

function navigateTo(p) {
  const B = basePath();
  const map = {
    home: '',
    about: 'about/',
    services: 'services/',
    quickbooks: 'quickbooks/',
    zoho: 'zoho/',
    xero: 'xero/',
    'usa-tax': 'usa-tax/',
    packages: 'packages/',
    'ai-tools': 'ai-tools/',
    'tax-calendar': 'tax-calendar/',
    resources: 'resources/',
    consultation: 'consultation/',
    contact: 'contact/'
  };
  window.location.href = B + (map[p] !== undefined ? map[p] : '');
}

function curPage() {
  return getCurrentFolder() || 'home';
}

const TOPBAR = `<div class="bg-navy-900 text-slate-300 text-xs py-2 px-4 hidden sm:block border-b border-white/5"><div class="max-w-7xl mx-auto flex justify-between items-center"><div class="flex items-center space-x-6"><a href="tel:+15551234567" class="hover:text-emerald-400 transition flex items-center gap-1.5"><i class="fa-solid fa-phone text-emerald-500"></i> +1 (555) 123-4567</a><a href="mailto:info@marketaiflow.com" class="hover:text-emerald-400 transition flex items-center gap-1.5"><i class="fa-solid fa-envelope text-emerald-500"></i> info@marketaiflow.com</a></div><div class="flex items-center space-x-4"><span class="text-slate-400">2026 Tax Season Ready</span><a href="https://marketaiflow.com/" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:underline font-medium">marketaiflow.com</a></div></div></div>`;

function buildHeader(cur) {
  const B = basePath();
  const svc = ['services', 'quickbooks', 'zoho', 'xero', 'usa-tax'];
  const A = p => (p === 'services' ? (svc.includes(cur) ? ' active' : '') : (cur === p ? ' active' : ''));
  return `<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center h-20"><a href="${B}" class="flex items-center gap-3 group focus:outline-none"><div class="flex flex-col leading-tight"><span class="font-display font-extrabold text-xl text-navy-900 tracking-tight">AMD <span class="text-emerald-600">Accounting</span></span><span class="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Firm - Cloud & Tax</span></div></a><nav class="hidden lg:flex items-center space-x-1 text-sm font-medium text-slate-700"><a href="${B}" class="nav-link${A('home')} px-3 py-2 rounded-lg hover:text-emerald-600 hover:bg-emerald-50 transition">Home</a><a href="${B}about/" class="nav-link${A('about')} px-3 py-2 rounded-lg hover:text-emerald-600 hover:bg-emerald-50 transition">About</a><div class="relative dropdown"><a href="${B}services/" class="nav-link${A('services')} px-3 py-2 rounded-lg hover:text-emerald-600 hover:bg-emerald-50 transition flex items-center gap-1.5">Services <i class="fa-solid fa-chevron-down text-[10px]"></i></a><div class="dropdown-menu absolute left-0 top-full pt-2 w-72 z-50"><div class="bg-white rounded-2xl shadow-xl border border-slate-100 p-2"><div class="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">Bookkeeping & Tax Sub-Pages</div><a href="${B}services/" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition"><div class="w-8 h-8 rounded-lg bg-slate-100 text-navy-900 flex items-center justify-center"><i class="fa-solid fa-layer-group text-sm"></i></div><div><div class="font-semibold text-navy-900 text-sm">All Services Overview</div><div class="text-xs text-slate-500">Complete firm capabilities</div></div></a><a href="${B}quickbooks/" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-emerald-50 transition"><div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">QB</div><div><div class="font-semibold text-navy-900 text-sm">Bookkeeping - QuickBooks</div><div class="text-xs text-slate-500">Online & Desktop ProAdvisors</div></div></a><a href="${B}zoho/" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50 transition"><div class="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">ZB</div><div><div class="font-semibold text-navy-900 text-sm">Bookkeeping - Zoho</div><div class="text-xs text-slate-500">Zoho Books automation</div></div></a><a href="${B}xero/" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-cyan-50 transition"><div class="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-xs">XR</div><div><div class="font-semibold text-navy-900 text-sm">Bookkeeping - Xero</div><div class="text-xs text-slate-500">Real-time cloud reconciliation</div></div></a><a href="${B}usa-tax/" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-amber-50 transition"><div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center"><i class="fa-solid fa-landmark text-xs"></i></div><div><div class="font-semibold text-navy-900 text-sm">Bookkeeping - USA Tax</div><div class="text-xs text-slate-500">1040, 1120-S, 1065 & IRS filing</div></div></a></div></div></div><a href="${B}packages/" class="nav-link${A('packages')} px-3 py-2 rounded-lg hover:text-emerald-600 hover:bg-emerald-50 transition">Packages</a><a href="${B}ai-tools/" class="nav-link${A('ai-tools')} px-3 py-2 rounded-lg hover:text-emerald-600 hover:bg-emerald-50 transition">AI Tools</a><a href="${B}tax-calendar/" class="nav-link${A('tax-calendar')} px-3 py-2 rounded-lg hover:text-emerald-600 hover:bg-emerald-50 transition">Tax Calendar</a><a href="${B}resources/" class="nav-link${A('resources')} px-3 py-2 rounded-lg hover:text-emerald-600 hover:bg-emerald-50 transition">Resources</a><a href="${B}contact/" class="nav-link${A('contact')} px-3 py-2 rounded-lg hover:text-emerald-600 hover:bg-emerald-50 transition">Contact</a></nav><div class="hidden lg:flex items-center gap-3"><a href="${B}consultation/" class="bg-navy-900 hover:bg-emerald-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2">Free Consultation <i class="fa-solid fa-arrow-right text-xs"></i></a></div><button id="mobile-menu-btn" aria-label="Toggle Menu" class="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none"><i class="fa-solid fa-bars text-xl" id="mobile-menu-icon"></i></button></div></div><div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl"><a href="${B}" class="block px-3 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">Home</a><a href="${B}about/" class="block px-3 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">About</a><div class="border-l-2 border-emerald-500 pl-3 my-2 space-y-1"><div class="text-xs font-bold uppercase text-slate-400 px-3 py-1">Services & Sub-Pages</div><a href="${B}services/" class="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">All Services Overview</a><a href="${B}quickbooks/" class="block px-3 py-2 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50">Bookkeeping - QuickBooks</a><a href="${B}zoho/" class="block px-3 py-2 rounded-lg text-sm font-medium text-blue-700 hover:bg-blue-50">Bookkeeping - Zoho</a><a href="${B}xero/" class="block px-3 py-2 rounded-lg text-sm font-medium text-cyan-700 hover:bg-cyan-50">Bookkeeping - Xero</a><a href="${B}usa-tax/" class="block px-3 py-2 rounded-lg text-sm font-medium text-amber-700 hover:bg-amber-50">Bookkeeping - USA Tax</a></div><a href="${B}packages/" class="block px-3 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">Packages</a><a href="${B}ai-tools/" class="block px-3 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">AI Tools</a><a href="${B}tax-calendar/" class="block px-3 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">Tax Calendar 2026</a><a href="${B}resources/" class="block px-3 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">Resources & FAQs</a><a href="${B}contact/" class="block px-3 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">Contact</a><a href="${B}consultation/" class="block text-center bg-emerald-600 text-white font-semibold py-3 rounded-xl mt-3 shadow">Book Free Consultation</a></div>`;
}

function footerHtml() {
  const B = basePath();
  return `<footer class="bg-navy-950 text-slate-400 border-t border-white/10 mt-auto"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10"><div><div class="flex items-center gap-3 mb-4"><span class="font-display font-bold text-lg text-white">AMD Accounting Firm</span></div><p class="text-sm leading-relaxed">Modern cloud bookkeeping and USA Tax compliance specialists helping businesses scale with confidence.</p></div><div><h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Service Sub-Pages</h4><ul class="space-y-2.5 text-sm"><li><a href="${B}quickbooks/" class="hover:text-emerald-400 transition">Bookkeeping - QuickBooks</a></li><li><a href="${B}zoho/" class="hover:text-emerald-400 transition">Bookkeeping - Zoho</a></li><li><a href="${B}xero/" class="hover:text-emerald-400 transition">Bookkeeping - Xero</a></li><li><a href="${B}usa-tax/" class="hover:text-emerald-400 transition">Bookkeeping - USA Tax</a></li></ul></div><div><h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Company</h4><ul class="space-y-2.5 text-sm"><li><a href="${B}about/" class="hover:text-emerald-400 transition">About Us</a></li><li><a href="${B}packages/" class="hover:text-emerald-400 transition">Pricing Packages</a></li><li><a href="${B}ai-tools/" class="hover:text-emerald-400 transition">AI Tools</a></li><li><a href="${B}tax-calendar/" class="hover:text-emerald-400 transition">2026 Tax Calendar</a></li></ul></div><div><h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact Us</h4><ul class="space-y-2.5 text-sm"><li><i class="fa-solid fa-phone text-emerald-500 mr-2"></i><a href="tel:+15551234567" class="hover:text-white">+1 (555) 123-4567</a></li><li><i class="fa-solid fa-envelope text-emerald-500 mr-2"></i><a href="mailto:info@marketaiflow.com" class="hover:text-white">info@marketaiflow.com</a></li><li><i class="fa-solid fa-globe text-emerald-500 mr-2"></i><a href="https://marketaiflow.com/" target="_blank" rel="noopener noreferrer" class="hover:text-white">marketaiflow.com</a></li></ul></div></div><div class="border-t border-white/10 py-6 px-4 text-center text-xs text-slate-400">© 2026 AMD Accounting Firm. All Rights Reserved. Designed & Developed by <a href="https://marketaiflow.com/" target="_blank" rel="noopener noreferrer" class="text-emerald-400 font-semibold hover:underline">MarketAIFlow</a>.</div></footer>`;
}

function renderLayout() {
  cleanCurrentUrl();
  const c = curPage();
  const tb = document.querySelector('[data-include="topbar"]');
  const hd = document.querySelector('[data-include="header"]');
  const ft = document.querySelector('[data-include="footer"]');
  if (tb) tb.innerHTML = TOPBAR;
  if (hd) hd.innerHTML = buildHeader(c);
  if (ft) ft.innerHTML = footerHtml();

  const mb = document.getElementById('mobile-menu-btn');
  const mm = document.getElementById('mobile-menu');
  const mi = document.getElementById('mobile-menu-icon');
  if (mb && mm && mi && !mb.dataset.bound) {
    mb.dataset.bound = '1';
    mb.addEventListener('click', () => {
      mm.classList.toggle('hidden');
      mi.classList.toggle('fa-bars');
      mi.classList.toggle('fa-xmark');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderLayout();
  if (document.getElementById('home-tx-range')) updateHomeEstimator();
});

function updateHomeEstimator() { const tx = parseInt(document.getElementById('home-tx-range').value, 10); document.getElementById('home-tx-val').textContent = tx >= 1500 ? '1,500+' : tx; let p = 199, t = 'Starter Plan'; if (tx > 100 && tx <= 400) { p = 399; t = 'Growth Plan'; } else if (tx > 400 && tx <= 900) { p = 599; t = 'Growth Plus'; } else if (tx > 900) { p = 799; t = 'Enterprise Plan'; } document.getElementById('home-est-price').innerHTML = '$' + p + '<span class="text-lg text-slate-300 font-normal">/mo</span>'; document.getElementById('home-est-tier').textContent = 'Recommended: ' + t; }
function setBilling(m) { const mb = document.getElementById('bill-monthly'), ab = document.getElementById('bill-annual'); if (!mb || !ab) return; if (m === 'annual') { ab.className = 'px-5 py-2 rounded-xl text-sm font-bold bg-emerald-500 text-navy-950 transition'; mb.className = 'px-5 py-2 rounded-xl text-sm font-bold text-slate-300 hover:text-white transition'; document.getElementById('price-starter').textContent = '$169'; document.getElementById('price-growth').textContent = '$339'; document.getElementById('price-enterprise').textContent = '$679'; } else { mb.className = 'px-5 py-2 rounded-xl text-sm font-bold bg-emerald-500 text-navy-950 transition'; ab.className = 'px-5 py-2 rounded-xl text-sm font-bold text-slate-300 hover:text-white transition'; document.getElementById('price-starter').textContent = '$199'; document.getElementById('price-growth').textContent = '$399'; document.getElementById('price-enterprise').textContent = '$799'; } }
function calcMargin() { const r = parseFloat(document.getElementById('calc-rev').value) || 0, e = parseFloat(document.getElementById('calc-exp').value) || 0, n = r - e, m = r > 0 ? ((n / r) * 100).toFixed(1) : '0.0'; document.getElementById('margin-result').innerHTML = '<div class="text-xs uppercase font-bold text-emerald-700">Net Profit Margin</div><div class="font-display text-3xl font-extrabold text-emerald-700 mt-1">' + m + '% ($' + n.toLocaleString() + ')</div>'; }
function calcTax() { const p = parseFloat(document.getElementById('tax-profit').value) || 0, r = parseFloat(document.getElementById('tax-rate').value) || 0, q = Math.round((p * (r / 100)) / 4); document.getElementById('tax-result').innerHTML = '<div class="text-xs uppercase font-bold text-amber-800">Recommended Quarterly Payment</div><div class="font-display text-3xl font-extrabold text-amber-800 mt-1">$' + q.toLocaleString() + ' / quarter</div>'; }
function filterTax(c) { document.querySelectorAll('.tax-item').forEach(el => { el.style.display = (c === 'all' || el.dataset.cat === c) ? 'flex' : 'none'; }); }
function handleFormSubmit(e, id) { e.preventDefault(); e.target.reset(); document.getElementById(id).classList.remove('hidden'); }