// يضيف قسم «العروض» ونموذج طلب التجربة إلى الصفحة الرئيسية (يُعاد بلا تكرار)
// المصدر: D:\misbar-core-project\repo\cloud\landing\offers.html
'use strict';
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, '..', 'public', 'index.html');
const SRC = process.argv[2] || 'D:/misbar-core-project/repo/cloud/landing/offers.html';
let s = fs.readFileSync(F, 'utf8');
const live = fs.readFileSync('D:/misbar-core-project/logs/paltest/index.html', 'utf8');
console.log('repo == live:', s === live, s.length, live.length);
const offers = fs.readFileSync(SRC, 'utf8');
const A = '<!-- العروض وطلب التجربة', B = '})();</script>';
if (s.includes(A)) { const i = s.indexOf(A), j = s.indexOf(B, i) + B.length; s = s.slice(0, i) + s.slice(j) }
const must = (x, w) => { if (!s.includes(x)) throw new Error('مرساة غير موجودة: ' + w) };
const vi = s.indexOf('</section>', s.indexOf('id="videos"')); if (vi < 0) throw new Error('قسم الفيديو');
s = s.slice(0, vi + 10) + '\n' + offers.trim() + '\n' + s.slice(vi + 10);
if (!s.includes('<a href="#offers">العروض</a>')) { must('<a href="#videos">شاهد الشرح</a>', 'القائمة'); s = s.replace('<a href="#videos">شاهد الشرح</a>', '<a href="#offers">العروض</a><a href="#videos">شاهد الشرح</a>') }
const cta = '<div class="cta"><a class="btn gold" href="#research">جرّب عقل مسبار</a>';
if (s.includes(cta)) s = s.replace(cta, '<div class="cta"><a class="btn gold" href="#offers">العروض والتجربة المجانية</a><a class="btn ghost" href="#research">جرّب عقل مسبار</a>');
s = s.replace(/<details><summary>كم سعر المِسْبار؟<\/summary><p>[\s\S]*?<\/p><\/details>/, '<details><summary>كم سعر المِسْبار؟</summary><p>مسبار القانون 35$ شهرياً أو 350$ سنوياً، ومسبار + ميثاق 45$ شهرياً أو 450$ سنوياً، والشراء الدائم 550$ و100$ سنوياً للتحديثات. التفاصيل في <a href="#offers">العروض</a>.</p></details>');
s = s.replace(/<details><summary>هل أستطيع رؤية النظام قبل الشراء؟<\/summary><p>[\s\S]*?<\/p><\/details>/, '<details><summary>هل أستطيع رؤية النظام قبل الشراء؟</summary><p>نعم. اطلب <a href="#offers">تجربة مجانية ليوم كامل</a>، فنرسل لك رابط التنزيل على واتساب. تبدأ الساعات الـ24 من أول فتح للبرنامج، وإن اشتركت بعدها تبقى بياناتك كما هي.</p></details>');
fs.writeFileSync(F, s);
console.log('ok', s.length, 'offers:', s.split('id="offers"').length - 1, 'nav:', s.includes('href="#offers">العروض</a>'));
