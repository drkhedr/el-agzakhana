// Expert level: the patient check before dispensing, and prescriptions with a medicine that is contraindicated for that patient.
// Importing this file adds the new prescriptions to CASES and the new text to TX. Every contraindication and replacement was checked in December 2026:
// Augmentin (allergy, past jaundice) emc 281. Bisoprolol (severe asthma, slow pulse with symptoms) emc 12963. Diclofenac (heart disease, last trimester) emc 4333.
// Ibuprofen (past bleeding on an NSAID) emc 14364. Aspirin under 16: NHS low-dose aspirin. Ciprofloxacin with tizanidine: Bayer SmPC, HSE. Spironolactone (high potassium) emc 100453, HPRA PA2315/119/001.
// Replacements: azithromycin emc 6541, amlodipine emc 14677, Exforge emc 7771, furosemide emc 12129, cefixime HPRA PA22914/001/001, paracetamol NHS (adults, pregnancy, children).
// "emc N" is https://www.medicines.org.uk/emc/product/N/smpc
import { CASES, TX } from './data.js';

// Questions for the patient, in the same order as the answers below. The last one is only for women up to 55
export const SAFEQ = [
  ['Any allergy to a medicine?', 'فيه حساسية من أي دوا؟'],
  ['Any illness, now or in the past? Any recent tests?', 'فيه أي مرض حالي أو سابق أو تحاليل حديثة؟'],
  ['Any other medicines?', 'فيه أدوية تانية بتتاخد؟'],
  ['Are you pregnant or breastfeeding?', 'فيه حمل أو رضاعة؟'],
];
export const safeQs = c => (c.who === 'woman' || c.who === 'young') && c.age <= 55 ? [0, 1, 2, 3] : [0, 1, 2];
// Reasons to call. The list is always the same, so it gives nothing away
export const WHY = {
  al: ['Allergy to this medicine', 'حساسية من هذا الدواء'],
  dis: ['An illness, a past reaction or a test result', 'مرض أو رد فعل سابق أو نتيجة تحليل'],
  int: ['It clashes with another medicine', 'يتعارض مع دواء آخر'],
  preg: ['Pregnancy or breastfeeding', 'الحمل أو الرضاعة'],
  age: ['The patient\u2019s age', 'عمر المريض'],
};

const NO = ['No, none.', 'لا، مفيش.'], NOMEDS = ['No other medicines.', 'لا، مفيش أدوية تانية.'], NOTPREG = ['No, neither.', 'لا، مفيش حمل ولا رضاعة.'];
// Answers for the prescriptions that are right as written. Some patients do have an allergy or an illness that does not matter here.
const ANSWERS = {
  c1: [NO, ['An underactive thyroid and high blood pressure.', 'كسل في الغدة وضغط عالي.'], ['Only what is on this prescription.', 'اللي في الروشتة بس.']],
  c2: [['Penicillin gives me a rash.', 'البنسلين بيعمل لي طفح.'], ['An irregular heartbeat. My blood tests are fine.', 'عدم انتظام في ضربات القلب، وتحاليلي كويسة.'], ['No others, and no painkillers.', 'لا، ولا حتى مسكنات.'], , 'AF'],
  c3: [NO, ['Only diabetes. My kidney and liver tests are normal.', 'سكر بس. تحاليل الكلى والكبد سليمة.'], ['Glucophage.', 'جلوكوفاج.']],
  c4: [['No. She took Augmentin last year with no problem.', 'لا. أخدت أوجمنتين السنة اللي فاتت من غير مشاكل.'], ['No, she is a healthy child.', 'لا، صحتها كويسة.'], ['No other medicines today.', 'مفيش أدوية تانية النهارده.']],
  c5: [NO, ['Epilepsy, for three years.', 'صرع من تلات سنين.'], ['Nothing else, and no contraceptive pills.', 'مفيش، ومش باخد حبوب منع حمل.'], NOTPREG],
  c6: [NO, ['Diabetes. My kidney test last month was normal.', 'سكر. تحليل الكلى الشهر اللي فات كان سليم.'], ['Lipitor at night.', 'ليبيتور بالليل.']],
  c7: [NO, ['I had a stent last year, and my ankles swell.', 'ركبت دعامة السنة اللي فاتت ورجلي بتورم.'], ['Aspocid and Controloc.', 'أسبوسيد وكونترولوك.'], , 'Stent 2025'],
  c8: [['No. I have taken penicillin before.', 'لا، أخدت بنسلين قبل كده.'], ['An irregular heartbeat, and a chest infection this week.', 'عدم انتظام في ضربات القلب والتهاب في الصدر الأسبوع ده.'], NOMEDS, , 'AF, chest infection'],
  c9: [NO, ['Diabetes and gout. My kidney and liver tests are normal.', 'سكر ونقرس. تحاليل الكلى والكبد سليمة.'], ['I stopped Glucophage when he wrote this one.', 'وقفت الجلوكوفاج لما كتب لي ده.']],
  c10: [NO, ['Epilepsy. My liver tests are normal.', 'صرع، وتحاليل الكبد سليمة.'], NOMEDS],
  c11: [['Penicillin.', 'البنسلين.'], ['Diabetes, gout and weak kidneys. The doctor chose the doses for that.', 'سكر ونقرس وضعف في الكلى، والدكتور حدد الجرعات على كده.'], ['Norvasc 5 mg.', 'نورفاسك 5 مجم.'], , 'eGFR 38'],
  c12: [NO, ['Heart failure and an irregular heartbeat. My chest is fine.', 'ضعف في عضلة القلب وعدم انتظام في الضربات. صدري سليم.'], ['Lasix.', 'لازكس.'], , 'CHF, AF'],
  c13: [NO, ['Only high blood pressure.', 'ضغط عالي بس.'], ['I stopped Norvasc, because this one replaces it.', 'وقفت النورفاسك لأن ده بداله.']],
  c14: [['Only strawberries.', 'من الفراولة بس.'], ['Diabetes and high cholesterol. My kidney test is normal.', 'سكر وكوليسترول. تحليل الكلى سليم.'], NOMEDS],
  c15: [NO, ['Epilepsy.', 'صرع.'], ['Nothing else, and no contraceptive pills.', 'مفيش، ومش باخد حبوب منع حمل.'], NOTPREG],
  c16: [['No. I have taken antibiotics before with no trouble.', 'لا. أخدت مضادات حيوية قبل كده من غير مشاكل.'], ['Asthma, and bronchitis this week.', 'ربو، والتهاب شعبي الأسبوع ده.'], ['Singulair at night.', 'سينجولير بالليل.'], , 'Asthma'],
  c17: [['Only eggs.', 'من البيض بس.'], ['Mild asthma.', 'ربو خفيف.'], ['No other medicines today.', 'مفيش أدوية تانية النهارده.']],
  c18: [NO, ['Blood pressure and swollen ankles. No asthma.', 'ضغط وتورم في الرجلين. مفيش ربو.'], ['Aspocid.', 'أسبوسيد.'], , 'HTN, leg oedema'],
  c19: [['Penicillin.', 'البنسلين.'], ['Diabetes and high blood pressure. My kidneys are fine.', 'سكر وضغط. الكلى سليمة.'], ['Glucophage.', 'جلوكوفاج.'], , 'T2DM, HTN'],
  c20: [NO, ['Gout and high cholesterol. My liver test is normal.', 'نقرس وكوليسترول. تحليل الكبد سليم.'], ['Nothing else, and no blood thinners.', 'مفيش، ولا أدوية سيولة.']],
  c21: [['No. Aspirin is fine for me too.', 'لا، والأسبرين كمان مش بيتعبني.'], ['No ulcer, no asthma, and no heart or kidney disease.', 'مفيش قرحة ولا ربو ولا مرض في القلب أو الكلى.'], NOMEDS, , 'Acute back pain'],
};
for (const c of CASES) { const a = ANSWERS[c.id]; if (a) { c.sa = a.slice(0, 4); if (a[4]) c.hx = a[4]; } }
// Telling the doctor about warfarin with an antibiotic is right, although both medicines stay
CASES.find(c => c.id === 'c8').fine = { why: ['int'], dr: ['Good that you called. Give both, and she must check her INR in 3 days.', 'أحسنت بالاتصال. اصرف الاثنين، ولازم تعمل تحليل INR بعد 3 أيام.'] };

// bad.k = which line is contraindicated, why = accepted reasons, dr = the doctor's answer, fix = the new order
const I = (p, h, s, sig, names, st, en, ar) => ({ p, h, s, sig, names, st, t: { en, ar } });
const order = (p, sig) => ({ p, sig });
CASES.push(
  { id: 'k1', lv: 2, who: 'man', name: ['Khaled M.', 'خالد م.'], age: 40, dx: ['Ear, nose and throat', 'أنف وأذن وحنجرة'], hx: 'Acute sinusitis',
    sa: [['An injection of penicillin once. My face swelled and I could not breathe.', 'أخدت حقنة بنسلين مرة، وشي ورم ومقدرتش أتنفس.'], ['No, nothing else.', 'لا، مفيش حاجة تانية.'], NOMEDS],
    it: [I('aug1', 'Augmentin 1 g', '1 tab b.d. c. food x 7/7', { d: 't1', f: 'bid', w: 'food', n: 7 }, ['Antinal', 'Amaryl', 'Aspocid'], ['1 g', '625 mg', '10 g'],
      'Augmentin contains amoxicillin, a penicillin. It is contraindicated after a severe reaction to any penicillin.', 'أوجمنتين يحتوي على أموكسيسيلين وهو من البنسلينات. يُمنع بعد أي تفاعل شديد مع البنسلين.'),
    I('panA', 'Panadol Advance 500', '2 tabs q6h p.r.n. x 3/7', { d: 't2', f: 'qid', w: 'prn', n: 3 }, ['Panadol Extra', 'Plavix', 'Controloc'], ['500 mg', '50 mg', '500/65 mg'],
      'q6h means every 6 hours. 2 tablets are 1 g, and 8 tablets in 24 hours is the limit.', 'q6h تعني كل 6 ساعات. القرصان 1 جم، والحد الأقصى 8 أقراص في 24 ساعة.')],
    bad: { k: 0, why: ['al'], fix: order('xith', { d: 't1', f: 'od', n: 3 }), dr: ['You are right, no penicillin for him. Give Xithrone instead.', 'عندك حق، ممنوع عنه البنسلين. اصرف زيثرون بداله.'] } },
  { id: 'k2', lv: 2, who: 'man', name: ['Reda S.', 'رضا س.'], age: 46, dx: ['Internal medicine', 'باطنة'], hx: 'HTN',
    sa: [NO, ['Severe asthma. I was in hospital with it twice this year.', 'ربو شديد. دخلت المستشفى بسببه مرتين السنة دي.'], ['Ventolin, and a preventer inhaler.', 'فنتولين وبخاخ وقاية.']],
    it: [I('cor5', 'Concor 5 mg', '1 tab od mane x 30/7', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Controloc', 'Concor Plus', 'Crestor'], ['5 mg', '10 mg', '2.5 mg'],
      'Concor is a beta blocker and can narrow the airways. It is contraindicated in severe asthma.', 'كونكور من حاصرات بيتا وقد يضيّق الشعب الهوائية. يُمنع في الربو الشديد.'),
    I('lipi', 'Lipitor 20', '1 tab od x 28/7', { d: 't1', f: 'od', n: 28 }, ['Lasix', 'Crestor', 'Lanoxin'], ['20 mg', '10 mg', '200 mg'],
      '28/7 means 28 days, which is one pack.', '28/7 تعني 28 يومًا أي عبوة واحدة.')],
    bad: { k: 0, why: ['dis'], fix: order('norv', { d: 't1', f: 'od', n: 30 }), dr: ['He did not tell me about the asthma. Stop Concor and give Norvasc.', 'ماقاليش على الربو. بلاش كونكور واصرف نورفاسك.'] } },
  { id: 'k3', lv: 2, who: 'young', name: ['Heba F.', 'هبة ف.'], age: 30, dx: ['Orthopaedics', 'عظام'], hx: 'Low back pain',
    sa: [NO, ['No, I am healthy.', 'لا، صحتي كويسة.'], ['Only iron and vitamins.', 'حديد وفيتامينات بس.'], ['Yes, I am in my eighth month.', 'أيوه، أنا في الشهر التامن.']],
    it: [I('cat50', 'Cataflam 50', '1 tab t.d.s. p.c. x 5/7', { d: 't1', f: 'tid', w: 'pc', n: 5 }, ['Controloc', 'Concor', 'Cetal'], ['50 mg', '25 mg', '5 mg'],
      'Diclofenac and other NSAIDs are contraindicated in the last three months of pregnancy. They can harm the baby\u2019s heart and kidneys.', 'الديكلوفيناك ومضادات الالتهاب غير الستيرويدية ممنوعة في آخر 3 شهور من الحمل، لأنها قد تضر قلب الجنين وكليتيه.')],
    bad: { k: 0, why: ['preg'], fix: order('panA', { d: 't1', f: 'qid', w: 'prn', n: 3 }), dr: ['Then no Cataflam at all. Give Panadol, for a few days only.', 'يبقى بلاش كتافلام خالص. اصرف بانادول لأيام قليلة بس.'] } },
  { id: 'k4', lv: 2, who: 'woman', name: ['Karima L.', 'كريمة ل.'], age: 58, dx: ['Orthopaedics', 'عظام'], hx: 'Knee pain',
    sa: [NO, ['Painkillers gave me a bleeding ulcer two years ago.', 'المسكنات عملت لي قرحة ونزفت من سنتين.'], NOMEDS],
    it: [I('bruf', 'Brufen 400', '1 tab t.d.s. p.c. x 5/7', { d: 't1', f: 'tid', w: 'pc', n: 5 }, ['Buscopan', 'Plavix', 'Bisocard'], ['400 mg', '40 mg', '600 mg'],
      'Ibuprofen is contraindicated after stomach bleeding caused by an NSAID. Controloc beside it does not make it allowed.', 'الإيبوبروفين ممنوع بعد نزيف المعدة الناتج عن المسكنات. وجود كونترولوك معه لا يجعله مسموحًا.'),
    I('con20', 'Controloc 20', '1 tab od before bkfst x 14/7', { d: 't1', f: 'od', w: 'bb', n: 14 }, ['Concor', 'Cataflam', 'Crestor'], ['20 mg', '40 mg', '200 mg'],
      '14/7 means 14 days. Swallow the tablet whole.', '14/7 تعني 14 يومًا. يُبلع القرص كاملًا.')],
    bad: { k: 0, why: ['dis'], fix: order('panA', { d: 't2', f: 'qid', w: 'prn', n: 3 }), dr: ['A bleed? Then no Brufen. Give Panadol and keep Controloc.', 'نزيف؟ يبقى بلاش بروفين. اصرف بانادول وسيب كونترولوك.'] } },
  { id: 'k5', lv: 2, who: 'elder', name: ['Selim R.', 'سليم ر.'], age: 67, dx: ['General practice', 'ممارس عام'], hx: 'Acute back pain',
    sa: [NO, ['I had a heart attack last year.', 'جت لي جلطة في القلب السنة اللي فاتت.'], ['Aspocid, Concor and Lipitor.', 'أسبوسيد وكونكور وليبيتور.']],
    it: [I('volt', 'Voltaren 75 amp', '1 amp IM od x 2/7', { d: 'i1', f: 'od', n: 2 }, ['Ventolin Evohaler', 'Cataflam', 'Voltaren Emulgel'], ['75 mg/3 ml', '75 mg', '25 mg/3 ml'],
      'Diclofenac in any strength is contraindicated in ischaemic heart disease. His other medicines are the clue.', 'الديكلوفيناك بأي تركيز ممنوع مع قصور شرايين القلب. أدويته الأخرى هي الدليل.')],
    bad: { k: 0, why: ['dis'], fix: order('panA', { d: 't2', f: 'qid', w: 'prn', n: 3 }), dr: ['I did not know about his heart. No Voltaren. Give Panadol tablets.', 'ماكنتش أعرف موضوع القلب. بلاش فولتارين، اصرف أقراص بانادول.'] } },
  { id: 'k6', lv: 2, who: 'mother', name: ['Nada W. (23 kg)', 'ندى و. (23 كجم)'], age: 7, dx: ['General practice', 'ممارس عام'], hx: 'Flu, fever 38.6',
    sa: [NO, ['No, she is a healthy child.', 'لا، صحتها كويسة.'], ['Nothing yet.', 'لسه ما أخدتش حاجة.']],
    it: [I('aspo', 'Aspocid 75', '1 tab t.d.s. p.c. x 3/7', { d: 't1', f: 'tid', w: 'pc', n: 3 }, ['Antinal', 'Augmentin', 'Amaryl'], ['75 mg', '15 mg', '750 mg'],
      'Aspocid is aspirin. For fever it must not be given under 16, because it can cause Reye\u2019s syndrome.', 'أسبوسيد هو أسبرين. لا يُعطى للحرارة تحت 16 سنة لأنه قد يسبب متلازمة راي.')],
    bad: { k: 0, why: ['age'], fix: order('cetS', { d: 'm5', f: 'qid', w: 'prn', n: 3 }), dr: ['Yes, no aspirin at her age. Give Cetal suspension.', 'مظبوط، مفيش أسبرين في سنها. اصرف سيتال شراب.'] } },
  { id: 'k7', lv: 2, who: 'woman', name: ['Ghada E.', 'غادة إ.'], age: 41, dx: ['Urology', 'مسالك بولية'], hx: 'Acute cystitis',
    sa: [['No. I have taken penicillin and other antibiotics before.', 'لا. أخدت بنسلين ومضادات حيوية تانية قبل كده.'], ['Muscle spasm in my back.', 'شد في عضلات ضهري.'], ['Sirdalud (tizanidine) every night.', 'سيردالود (تيزانيدين) كل ليلة.'], NOTPREG],
    it: [I('cipr', 'Ciprofar 500', '1 tab b.d. x 3/7', { d: 't1', f: 'bid', n: 3 }, ['Cetal', 'Suprax', 'Controloc'], ['500 mg', '250 mg', '50 mg'],
      'Ciprofloxacin raises tizanidine about tenfold and can cause very low blood pressure and deep sleepiness. The two are contraindicated together.', 'السيبروفلوكساسين يرفع التيزانيدين نحو 10 أضعاف وقد يسبب هبوطًا شديدًا في الضغط ونعاسًا شديدًا. الجمع بينهما ممنوع.')],
    bad: { k: 0, why: ['int'], fix: order('supr', { d: 'c1', f: 'od', n: 3 }), dr: ['Well spotted. Not with tizanidine. Give Suprax for 3 days.', 'ملاحظة ممتازة. ماينفعش مع التيزانيدين. اصرف سوبراكس 3 أيام.'] } },
  { id: 'k8', lv: 2, who: 'elder', name: ['Talaat B.', 'طلعت ب.'], age: 70, dx: ['Cardiology', 'قلب وأوعية دموية'], hx: 'CHF, K 5.8 mmol/L',
    sa: [NO, ['Heart failure. The doctor wrote my blood test on the prescription.', 'ضعف في عضلة القلب. والدكتور كتب التحليل على الروشتة.'], NOMEDS],
    it: [I('cor25', 'Concor Cor 2.5', '1 tab od mane x 30/7', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Concor', 'Concor Plus', 'Controloc'], ['2.5 mg', '25 mg', '5 mg'],
      'Low-dose bisoprolol is used in stable heart failure.', 'البيسوبرولول بجرعة صغيرة يُستخدم في ضعف القلب المستقر.'),
    I('lasil', 'Lasilactone 50/20', '1 tab od mane x 30/7', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Lasix', 'Lanoxin', 'Plavix'], ['50/20 mg', '40 mg', '100/20 mg'],
      'Lasilactone contains spironolactone, which keeps potassium in the body. It is contraindicated when potassium is high, and 5.8 is high.', 'لازيلاكتون يحتوي على سبيرونولاكتون الذي يحبس البوتاسيوم. يُمنع عند ارتفاع البوتاسيوم، و5.8 مرتفع.')],
    bad: { k: 1, why: ['dis'], fix: order('lasix', { d: 't1', f: 'od', w: 'am', n: 30 }), dr: ['His potassium is too high for it. Give Lasix 40, and he repeats the blood test tomorrow.', 'البوتاسيوم عالي عليه. اصرف لازكس 40 ويعيد التحليل بكرة.'] } },
  { id: 'k9', lv: 2, who: 'woman', name: ['Fawzia D.', 'فوزية د.'], age: 62, dx: ['Internal medicine', 'باطنة'], hx: 'HTN 165/95, pulse 44',
    sa: [NO, ['My pulse is slow and I feel dizzy.', 'نبضي بطيء وبحس بدوخة.'], ['Norvasc 5 mg, and my pressure is still high.', 'نورفاسك 5 مجم والضغط لسه عالي.']],
    it: [I('cres', 'Crestor 10', '1 tab od nocte x 28/7', { d: 't1', f: 'od', w: 'eve', n: 28 }, ['Concor', 'Lipitor', 'Zyrtec'], ['10 mg', '1 mg', '20 mg'],
      'Crestor and Concor look alike in fast writing. Here both are on one prescription.', 'كريستور وكونكور يتشابهان في الكتابة السريعة، وهنا الاثنان في روشتة واحدة.'),
    I('cor5', 'Concor 5', '1 tab od mane x 30/7', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Controloc', 'Concor Plus', 'Crestor'], ['5 mg', '50 mg', '2.5 mg'],
      'Bisoprolol slows the heart. It is contraindicated when a slow pulse already causes symptoms.', 'البيسوبرولول يبطئ القلب. يُمنع إذا كان النبض بطيئًا ويسبب أعراضًا.')],
    bad: { k: 1, why: ['dis'], fix: order('exf5', { d: 't1', f: 'od', w: 'am', n: 28 }), dr: ['Not with a pulse of 44. Give Exforge 5/160 in place of her Norvasc, and send her to me today for an ECG.', 'مش مع نبض 44. اصرف إكسفورج 5/160 بدل النورفاسك، وخليها تيجي لي النهارده لرسم القلب.'] } },
  { id: 'k10', lv: 2, who: 'man', name: ['Mamdouh H.', 'ممدوح ح.'], age: 59, dx: ['Chest diseases', 'أمراض صدر'], hx: 'Chronic bronchitis, worse',
    sa: [NO, ['I turned yellow after Augmentin two years ago.', 'جالي صفار بعد أوجمنتين من سنتين.'], NOMEDS],
    it: [I('hib1', 'Hibiotic 1 g', '1 tab b.d. c. food x 7/7', { d: 't1', f: 'bid', w: 'food', n: 7 }, ['Augmentin', 'Antinal', 'Xithrone'], ['1 g', '625 mg', '10 g'],
      'Hibiotic has the same ingredients as Augmentin. It is contraindicated after jaundice caused by amoxicillin with clavulanic acid.', 'هاي بيوتك بنفس مكونات أوجمنتين. يُمنع بعد الصفراء الناتجة عن أموكسيسيلين مع حمض كلافولانيك.')],
    bad: { k: 0, why: ['dis', 'al'], fix: order('supr', { d: 'c1', f: 'od', n: 7 }), dr: ['The same medicine under another name. Thank you. Give Suprax for 7 days.', 'نفس الدوا باسم تاني. شكرًا ليك. اصرف سوبراكس 7 أيام.'] } },
);

Object.assign(TX, {
  callRead: ['Missing or unreadable: call the doctor', 'ناقص أو غير مقروء: اتصل بالطبيب'],
  drName: ['I wrote', 'أنا كاتب'], drSig: ['The directions are:', 'التعليمات هي:'], half: ['the doctor confirmed it (half marks, it was readable)', 'أكده الطبيب (نصف الدرجة، لأنه مقروء)'],
  toSafe: ['Check with the patient', 'راجع مع المريض'], safeT: ['Is this safe for the patient?', 'هل هذا آمن للمريض؟'], safeN: ['Ask, then decide. You can look at the prescription again.', 'اسأل ثم قرر. يمكنك مراجعة الروشتة مرة أخرى.'],
  asWritten: ['Dispense as written', 'اصرف كما هو مكتوب'], callChange: ['Call the doctor about a medicine', 'اتصل بالطبيب بخصوص دواء'],
  whichMed: ['Which medicine worries you?', 'أي دواء يقلقك؟'], whyMed: ['What is the problem?', 'ما المشكلة؟'], cancel: ['Back', 'رجوع'],
  drFine: ['I checked. It is right for this patient. Dispense it as written.', 'راجعته، وهو مناسب للمريض. اصرفه كما هو مكتوب.'],
  drAgain: ['I do not see that problem here. Look again and call me back.', 'مش شايف المشكلة دي هنا. راجع تاني وكلمني.'],
  drSelf: ['Let me read the whole prescription again myself.', 'خليني أراجع الروشتة كلها بنفسي.'],
  newOrder: ['New order. Repeat it back and write it down:', 'الطلب الجديد. كرره على الطبيب ودوّنه:'], instead: ['instead of', 'بدلًا من'],
  sChk: ['Patient check', 'مراجعة المريض'], chkAsk: ['Questions', 'الأسئلة'], chkDec: ['Decision', 'القرار'], chkAll: ['you asked everything', 'سألت كل الأسئلة'],
  dSpot: ['you found the contraindication and called', 'اكتشفت المانع واتصلت بالطبيب'], dLate: ['the doctor changed it, but not on your first call', 'غيّره الطبيب، لكن ليس من أول اتصال'], dMiss: ['a contraindicated medicine was dispensed', 'صُرف دواء ممنوع لهذا المريض'],
  dFine: ['right to dispense as written', 'الصرف كما هو مكتوب صحيح'], dTold: ['right to tell the doctor', 'إبلاغ الطبيب صحيح'], dOver: ['nothing was contraindicated, so the call was not needed', 'لا يوجد مانع، فلم يكن الاتصال ضروريًا'],
  changed: ['The doctor changed it to', 'غيّره الطبيب إلى'], needCall: ['Call the doctor. The change here is', 'اتصل بالطبيب. التغيير هنا إلى'],
});
TX.levelNotes[2] = ['Very bad handwriting, missing strengths, contraindications to catch, and OTC patients you may need to refer', 'خط سيئ جدًا وتركيزات ناقصة وموانع استعمال يجب اكتشافها ومرضى قد يحتاجون للتحويل'];
