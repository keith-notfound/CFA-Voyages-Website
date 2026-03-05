// Fade-in on view (micro interaction)
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show'); })
},{threshold:0.12});

document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));
});

// Index search helper (only runs if elements exist)
function filterPosts(){
  const input = document.getElementById('search');
  const grid = document.getElementById('postGrid');
  if(!input || !grid) return;

  const q=(input.value||'').toLowerCase().trim();
  const cards=[...grid.querySelectorAll('a[data-title]')];
  cards.forEach(c=>{
    const t=(c.dataset.title||'').toLowerCase();
    const visible = !q || t.includes(q) || c.textContent.toLowerCase().includes(q);
    c.style.display = visible ? 'block' : 'none';
  });
}

// Newsletter demo (you can replace with Google Form / API later)
function subscribe(){
  const emailEl = document.getElementById('email');
  const msg = document.getElementById('nlMsg');
  if(!emailEl || !msg) return;

  const email=(emailEl.value||'').trim();
  if(!email || !email.includes('@')){
    msg.textContent='Nhập email hợp lệ.';
    return;
  }
  msg.textContent='Đã ghi nhận. (Demo) — nối Google Form/API sau là xong.';
  emailEl.value='';
}

// Contact form demo submit (no backend)
// Replace later with fetch() to your API/Google Form/Email service.
function submitContact(){
  const name = document.getElementById('c_name')?.value?.trim() || '';
  const phone = document.getElementById('c_phone')?.value?.trim() || '';
  const email = document.getElementById('c_email')?.value?.trim() || '';
  const route = document.getElementById('c_route')?.value?.trim() || '';
  const dates = document.getElementById('c_dates')?.value?.trim() || '';
  const budget = document.getElementById('c_budget')?.value?.trim() || '';
  const msg = document.getElementById('c_message')?.value?.trim() || '';
  const out = document.getElementById('c_out');

  if(!out) return;

  if(!name || (!phone && !email) || !msg){
    out.textContent = 'Điền tối thiểu: Tên + (SĐT hoặc Email) + Nội dung.';
    return;
  }
  if(email && !email.includes('@')){
    out.textContent = 'Email chưa hợp lệ.';
    return;
  }

  // demo success
  out.textContent = 'Đã ghi nhận (demo). Bạn có thể nối Google Form/API để nhận lead thật.';
  out.style.color = 'rgba(15,23,42,.82)';

  // clear
  ['c_name','c_phone','c_email','c_route','c_dates','c_budget','c_message'].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.value='';
  });

  // Real implementation example:
  // fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name, phone, email, route, dates, budget, msg})})
}