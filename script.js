const $ = (s, r = document) => r.querySelector(s);

// ---- The rescue: both sides of one job -------------------------------
const steps = [
  { t: 'The driver asks for help', d: 'Location fills in from GPS. The driver adds a landmark, the vehicle, the problem and an optional photo. Mechanics within 20 km see it appear in their queue.',
    a: ['Driver', 'create-request', 'Create help request form'], b: ['Mechanic', 'nearby-requests', 'Request appearing in the mechanic queue'] },
  { t: 'A mechanic accepts, the driver approves', d: 'The mechanic sees the distance and travel fee before accepting. Nothing is final until the driver agrees to that mechanic.',
    a: ['Driver', 'approve-mechanic', 'Driver choosing to accept or decline the mechanic'], b: ['Mechanic', 'request-details', 'Request details with estimated travel fee'] },
  { t: 'Help is on the way', d: 'The driver follows the mechanic on a map with Safety SOS one tap away. The mechanic can call, chat or navigate.',
    a: ['Driver', 'tracking-sos', 'Live map with Safety SOS'], b: ['Mechanic', 'active-job', 'Active job with call, chat and navigate buttons'] },
  { t: 'The code proves the work is done', d: 'The driver shares a six-digit code once the repair is finished. The mechanic has five attempts to enter it.',
    a: ['Driver', 'verification-code', 'Six-digit verification code'], b: ['Mechanic', 'enter-code', 'Verification code entry'] },
  { t: 'The bill adds up in front of both', d: 'Travel, parts and labour are totalled, cash is confirmed, and an invoice is ready to download or share.',
    a: ['Mechanic', 'cost-breakdown', 'Cost breakdown totalling 550 rupees'], b: ['Mechanic', 'job-completed', 'Job completed with invoice number'] }
];
const list = $('.steps'), pair = $('#pair');
steps.forEach((s, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.id = 'step' + i;
  b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'pair');
  b.innerHTML = `<i aria-hidden="true">${i + 1}</i><b>${s.t}</b><span>${s.d}</span>`;
  b.onclick = () => show(i);
  list.append(b);
});
function show(i, focus) {
  [...list.children].forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
  if (focus) list.children[i].focus();
  pair.setAttribute('aria-labelledby', 'step' + i);
  pair.querySelectorAll('figure').forEach((f, n) => {
    const [who, img, alt] = n ? steps[i].b : steps[i].a;
    const cap = $('figcaption', f), im = $('img', f);
    cap.textContent = who + '’s phone'; cap.className = who === 'Mechanic' ? 'm' : '';
    im.src = `img/${img}.webp`; im.alt = alt;
  });
}
list.onkeydown = e => {
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!d) return;
  e.preventDefault();
  const now = [...list.children].findIndex(b => b.tabIndex === 0);
  show((now + d + steps.length) % steps.length, true);
};
show(0);

// ---- Travel fee ------------------------------------------------------
$('#km').oninput = e => {
  const km = +e.target.value;
  $('#kmOut').textContent = km + ' km';
  $('#feeParts').textContent = `₹50 + ${km} × ₹20`;
  $('#feeOut').textContent = '₹' + (50 + km * 20);
};

// ---- Gallery ---------------------------------------------------------
const shots = [
  ['driver-home', 'Driver home'], ['driver-help', 'Pick an issue'], ['create-request', 'Create a request'],
  ['approve-mechanic', 'Approve the mechanic'], ['tracking-sos', 'Tracking and Safety SOS'], ['verification-code', 'Verification code'],
  ['nearby-requests', 'Nearby requests'], ['request-details', 'Request details'], ['active-job', 'Active job'],
  ['enter-code', 'Enter the code'], ['job-summary', 'Job summary'], ['cost-breakdown', 'Cost breakdown'],
  ['rate-customer', 'Rate the customer'], ['job-completed', 'Job completed'], ['platform-dues', 'Platform dues'],
  ['razorpay', 'Razorpay payment'], ['admin-dashboard', 'Admin dashboard']
];
const viewer = $('#viewer');
shots.forEach(([id, label]) => {
  const wide = id === 'admin-dashboard', b = document.createElement('button');
  b.type = 'button';
  b.innerHTML = `<img src="img/${id}.webp" width="${wide ? 1600 : 640}" height="${wide ? 875 : 1323}" loading="lazy" alt="">${label}`;
  b.setAttribute('aria-label', 'Enlarge: ' + label);
  b.onclick = () => { const im = $('img', viewer); im.src = `img/${id}.webp`; im.alt = label; $('p', viewer).textContent = label; viewer.showModal(); };
  $('#gallery').append(b);
});
$('#close').onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
