// সবগুলো পেজ জুড়ে শেয়ার করা ছোট সহায়ক ফাংশন
export const $ = (id) => document.getElementById(id);

export function showMsg(el, type, text){
  el.className = 'msg ' + type;
  el.textContent = text;
}
export function clearMsg(el){ el.className = 'msg'; el.textContent = ''; }

export const bn = (n) => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
export const en = (v) => String(v).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[^\d]/g, '');

export function fmtTime(ts){
  if (!ts) return 'এইমাত্র';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleString('bn-BD', { day:'numeric', month:'short', hour:'numeric', minute:'2-digit' });
}

export function renderBadge(el, status){
  el.classList.remove('wait','ok');
  const label = el.querySelector('.label');
  if (status === 'accepted'){ el.classList.add('ok'); label.textContent = 'এক্সেপ্ট'; }
  else { el.classList.add('wait'); label.textContent = 'ওয়েটিং'; }
}
export function makeBadge(status){
  const b = document.createElement('span');
  b.className = 'badge';
  b.innerHTML = '<span class="dot"></span><span class="label"></span>';
  renderBadge(b, status);
  return b;
}

export function wdBadge(status){
  const b = makeBadge('waiting');
  b.classList.remove('wait');
  const label = b.querySelector('.label');
  if (status === 'paid'){ b.classList.add('ok'); label.textContent = 'পেইড'; }
  else if (status === 'rejected'){ b.classList.add('no'); label.textContent = 'বাতিল'; }
  else { b.classList.add('wait'); label.textContent = 'পেন্ডিং'; }
  return b;
}

export const METHOD_NAME = { bkash:'বিকাশ', nagad:'নগদ' };
export const MIN_WITHDRAW = 50;

export function sortedIds(obj){
  const t = (d) => (d.createdAt && d.createdAt.toMillis) ? d.createdAt.toMillis() : Infinity;
  return Object.keys(obj).sort((x, y) => t(obj[y]) - t(obj[x]));
}

// এডমিন রেজিস্ট্রেশন ও লগইন দুই ফাইলেই অভিন্ন হতে হবে, তাই এখানে একবারই রাখা —
// পাসওয়ার্ড + দুটি কোড মিলিয়ে একটাই Firebase পাসওয়ার্ড তৈরি হয়।
export const combine = (pw, c1, c2) => pw + '::' + c1.trim() + '::' + c2.trim();
