// Content of the game: products, prescriptions, abbreviations and interface text.
// Every brand, ingredient, strength and pack size here was found in two Egyptian listings (Dec 2026).

export const BAYS = [
  { en: 'Antibiotics and stomach', ar: 'مضادات حيوية ومعدة' },
  { en: 'Pain, allergy and chest', ar: 'مسكنات وحساسية وصدر' },
  { en: 'Heart and clotting', ar: 'قلب وسيولة' },
  { en: 'Blood pressure', ar: 'ضغط الدم' },
  { en: 'Diabetes', ar: 'السكر' },
  { en: 'Cholesterol, gout, thyroid, nerves', ar: 'كوليسترول ونقرس وغدة وأعصاب' },
  { en: 'Without prescription (OTC)', ar: 'بدون روشتة (OTC)' },
];
// Play money, value and colour
export const CASH = [[200, '#6b3f78'], [100, '#2c5f8a'], [50, '#a3472f'], [20, '#2f7551'], [10, '#a8681c'], [5, '#54606b'], [1, '#a07a2c']];

export const FORMS = {
  t: { en: 'tablets', ar: 'قرص' }, c: { en: 'capsules', ar: 'كبسولة' },
  susp: { en: 'ml suspension', ar: 'مل معلق' }, drops: { en: 'ml oral drops', ar: 'مل نقط بالفم' },
  gel: { en: 'g gel', ar: 'جم جل' }, nas: { en: 'ml nasal drops', ar: 'مل نقط للأنف' }, sach: { en: 'sachets', ar: 'كيس' }, syr: { en: 'ml syrup', ar: 'مل شراب' },
  amp: { en: 'ampoules', ar: 'أمبولات' }, inh: { en: 'doses, inhaler', ar: 'جرعة بخاخ' },
};

// id, brand, Arabic brand, strength, ingredient, Arabic ingredient, form, pack size, bay, colours, pattern
const P = [
  ['aug1', 'Augmentin', 'أوجمنتين', '1 g', 'Amoxicillin + clavulanic acid', 'أموكسيسيلين + حمض كلافولانيك', 't', 14, 0, '#ffffff', '#0b5c8a', '#e4572e', 0],
  ['aug625', 'Augmentin', 'أوجمنتين', '625 mg', 'Amoxicillin + clavulanic acid', 'أموكسيسيلين + حمض كلافولانيك', 't', 10, 0, '#ffffff', '#0b5c8a', '#f0a202', 0],
  ['aug457', 'Augmentin', 'أوجمنتين', '457 mg/5 ml', 'Amoxicillin + clavulanic acid', 'أموكسيسيلين + حمض كلافولانيك', 'susp', 70, 0, '#ffffff', '#0b5c8a', '#7ab648', 0],
  ['hib1', 'Hibiotic', 'هاي بيوتك', '1 g', 'Amoxicillin + clavulanic acid', 'أموكسيسيلين + حمض كلافولانيك', 't', 16, 0, '#f6f1e4', '#7b2d8b', '#e0a93b', 1],
  ['xith', 'Xithrone', 'زيثرون', '500 mg', 'Azithromycin', 'أزيثروميسين', 't', 3, 0, '#fff4ef', '#c0392b', '#2c3e50', 2],
  ['flag', 'Flagyl', 'فلاجيل', '500 mg', 'Metronidazole', 'ميترونيدازول', 't', 20, 0, '#eaf4fb', '#1b4f8f', '#58a6d6', 3],
  ['anti', 'Antinal', 'أنتينال', '200 mg', 'Nifuroxazide', 'نيفوروكسازيد', 'c', 24, 0, '#fffbe6', '#1d6f5c', '#f2b705', 4],
  ['con20', 'Controloc', 'كونترولوك', '20 mg', 'Pantoprazole', 'بانتوبرازول', 't', 14, 0, '#ffffff', '#3b3f8c', '#f5c518', 1],
  ['con40', 'Controloc', 'كونترولوك', '40 mg', 'Pantoprazole', 'بانتوبرازول', 't', 14, 0, '#ffffff', '#3b3f8c', '#e2711d', 1],
  ['cat25', 'Cataflam', 'كتافلام', '25 mg', 'Diclofenac potassium', 'ديكلوفيناك بوتاسيوم', 't', 20, 1, '#fff', '#b3261e', '#f29a94', 3],
  ['cat50', 'Cataflam', 'كتافلام', '50 mg', 'Diclofenac potassium', 'ديكلوفيناك بوتاسيوم', 't', 20, 1, '#fff', '#b3261e', '#5b1512', 3],
  ['volt', 'Voltaren', 'فولتارين', '75 mg/3 ml', 'Diclofenac sodium', 'ديكلوفيناك صوديوم', 'amp', 3, 1, '#eef1f7', '#22356f', '#f07f13', 0],
  ['bruf', 'Brufen', 'بروفين', '400 mg', 'Ibuprofen', 'إيبوبروفين', 't', 30, 1, '#fff0f3', '#c2185b', '#5e35b1', 2],
  ['cetS', 'Cetal', 'سيتال', '250 mg/5 ml', 'Paracetamol', 'باراسيتامول', 'susp', 60, 1, '#fff7ed', '#d1495b', '#edae49', 4],
  ['cetD', 'Cetal', 'سيتال', '100 mg/ml', 'Paracetamol', 'باراسيتامول', 'drops', 15, 1, '#fff7ed', '#d1495b', '#66a182', 4],
  ['panE', 'Panadol Extra', 'بانادول إكسترا', '500/65 mg', 'Paracetamol + caffeine', 'باراسيتامول + كافيين', 't', 24, 1, '#ffffff', '#14549c', '#d7263d', 1],
  ['tel120', 'Telfast', 'تلفاست', '120 mg', 'Fexofenadine', 'فيكسوفينادين', 't', 20, 1, '#f3eefb', '#54318c', '#ee9b00', 2],
  ['tel180', 'Telfast', 'تلفاست', '180 mg', 'Fexofenadine', 'فيكسوفينادين', 't', 20, 1, '#f3eefb', '#54318c', '#ca3c66', 2],
  ['vent', 'Ventolin Evohaler', 'فنتولين بخاخ', '100 mcg', 'Salbutamol', 'سالبوتامول', 'inh', 200, 1, '#e8f3fa', '#1e6091', '#34a0a4', 3],
  ['cor25', 'Concor Cor', 'كونكور كور', '2.5 mg', 'Bisoprolol', 'بيسوبرولول', 't', 30, 3, '#ffffff', '#8a1c4a', '#d8d2c4', 0],
  ['cor5', 'Concor', 'كونكور', '5 mg', 'Bisoprolol', 'بيسوبرولول', 't', 30, 3, '#ffffff', '#8a1c4a', '#f3c13a', 0],
  ['cor10', 'Concor', 'كونكور', '10 mg', 'Bisoprolol', 'بيسوبرولول', 't', 30, 3, '#ffffff', '#8a1c4a', '#e07a3f', 0],
  ['corP', 'Concor Plus', 'كونكور بلس', '5/12.5 mg', 'Bisoprolol + hydrochlorothiazide', 'بيسوبرولول + هيدروكلوروثيازيد', 't', 30, 3, '#ffffff', '#8a1c4a', '#4a7fb5', 0],
  ['lasix', 'Lasix', 'لازكس', '40 mg', 'Furosemide', 'فوروسيميد', 't', 24, 2, '#fffdf5', '#1f5f8b', '#f4b942', 1],
  ['lasil', 'Lasilactone', 'لازيلاكتون', '50/20 mg', 'Spironolactone + furosemide', 'سبيرونولاكتون + فوروسيميد', 't', 30, 2, '#fffdf5', '#1f5f8b', '#d1603d', 1],
  ['lanox', 'Lanoxin', 'لانوكسين', '0.25 mg', 'Digoxin', 'ديجوكسين', 't', 100, 2, '#edf5ee', '#2f5d3a', '#a7c957', 3],
  ['plav', 'Plavix', 'بلافيكس', '75 mg', 'Clopidogrel', 'كلوبيدوجريل', 't', 28, 2, '#fff1f0', '#a4243b', '#d8973c', 2],
  ['aspo', 'Aspocid', 'أسبوسيد', '75 mg', 'Acetylsalicylic acid', 'حمض أسيتيل ساليسيليك', 't', 30, 2, '#fff', '#d35400', '#f7c59f', 4],
  ['mar1', 'Marevan', 'ماريفان', '1 mg', 'Warfarin', 'وارفارين', 't', 102, 2, '#fbfaf5', '#333333', '#a9714b', 1],
  ['mar3', 'Marevan', 'ماريفان', '3 mg', 'Warfarin', 'وارفارين', 't', 102, 2, '#fbfaf5', '#333333', '#3b78b8', 1],
  ['mar5', 'Marevan', 'ماريفان', '5 mg', 'Warfarin', 'وارفارين', 't', 102, 2, '#fbfaf5', '#333333', '#e58fa7', 1],
  ['am2', 'Amaryl', 'أماريل', '2 mg', 'Glimepiride', 'جليمبيريد', 't', 30, 4, '#f2fbf6', '#00695c', '#9ccc65', 2],
  ['am4', 'Amaryl', 'أماريل', '4 mg', 'Glimepiride', 'جليمبيريد', 't', 30, 4, '#f2fbf6', '#00695c', '#4fc3f7', 2],
  ['amM', 'Amaryl M', 'أماريل إم', '2/500 mg', 'Glimepiride + metformin', 'جليمبيريد + ميتفورمين', 't', 30, 4, '#f2fbf6', '#00695c', '#ff8a65', 2],
  ['glu', 'Glucophage', 'جلوكوفاج', '1000 mg', 'Metformin', 'ميتفورمين', 't', 30, 4, '#ffffff', '#264653', '#2a9d8f', 0],
  ['gluX', 'Glucophage XR', 'جلوكوفاج XR', '1000 mg', 'Metformin, extended release', 'ميتفورمين ممتد المفعول', 't', 30, 4, '#ffffff', '#264653', '#e76f51', 0],
  ['elt50', 'Eltroxin', 'إلتروكسين', '50 mcg', 'Levothyroxine', 'ليفوثيروكسين', 't', 100, 5, '#f7f3fb', '#4a2c7a', '#80cbc4', 3],
  ['elt100', 'Eltroxin', 'إلتروكسين', '100 mcg', 'Levothyroxine', 'ليفوثيروكسين', 't', 100, 5, '#f7f3fb', '#4a2c7a', '#ffb74d', 3],
  ['teg', 'Tegretol', 'تجريتول', '200 mg', 'Carbamazepine', 'كاربامازيبين', 't', 30, 5, '#f4f6f8', '#37474f', '#c62828', 4],
  ['tegC', 'Tegretol CR', 'تجريتول CR', '200 mg', 'Carbamazepine, controlled release', 'كاربامازيبين ممتد المفعول', 't', 20, 5, '#f4f6f8', '#37474f', '#ef8e19', 4],
  ['supr', 'Suprax', 'سوبراكس', '400 mg', 'Cefixime', 'سيفيكسيم', 'c', 5, 0, '#ffffff', '#0f6e84', '#f2a93b', 2],
  ['cipr', 'Ciprofar', 'سيبروفار', '500 mg', 'Ciprofloxacin', 'سيبروفلوكساسين', 't', 10, 0, '#f3f8ff', '#23408e', '#e4572e', 4],
  ['sing', 'Singulair', 'سينجولير', '10 mg', 'Montelukast', 'مونتيلوكاست', 't', 14, 1, '#ffffff', '#2c6e49', '#f4a259', 1],
  ['norv', 'Norvasc', 'نورفاسك', '5 mg', 'Amlodipine', 'أملوديبين', 't', 30, 3, '#f5f8ff', '#28478f', '#e2b13c', 2],
  ['exf5', 'Exforge', 'إكسفورج', '5/160 mg', 'Amlodipine + valsartan', 'أملوديبين + فالسارتان', 't', 14, 3, '#fffaf0', '#9a3412', '#f2c14e', 0],
  ['exf10', 'Exforge', 'إكسفورج', '10/160 mg', 'Amlodipine + valsartan', 'أملوديبين + فالسارتان', 't', 14, 3, '#fffaf0', '#9a3412', '#8aa9c9', 0],
  ['jan50', 'Januvia', 'جانوفيا', '50 mg', 'Sitagliptin', 'سيتاجلبتين', 't', 28, 4, '#ffffff', '#1c6b57', '#e9a23b', 1],
  ['dia30', 'Diamicron MR', 'دياميكرون MR', '30 mg', 'Gliclazide, modified release', 'جليكلازيد ممتد المفعول', 't', 30, 4, '#eef7f7', '#145c74', '#f6c445', 3],
  ['dia60', 'Diamicron MR', 'دياميكرون MR', '60 mg', 'Gliclazide, modified release', 'جليكلازيد ممتد المفعول', 't', 30, 4, '#eef7f7', '#145c74', '#e76f51', 3],
  ['galM', 'Galvus Met', 'جالفس ميت', '50/1000 mg', 'Vildagliptin + metformin', 'فيلداجلبتين + ميتفورمين', 't', 30, 4, '#fff8f0', '#6b2d5c', '#f0a35e', 4],
  ['lipi', 'Lipitor', 'ليبيتور', '20 mg', 'Atorvastatin', 'أتورفاستاتين', 't', 28, 5, '#ffffff', '#1f4e8c', '#d9534f', 0],
  ['cres', 'Crestor', 'كريستور', '10 mg', 'Rosuvastatin', 'روسوفاستاتين', 't', 28, 5, '#fff7ef', '#8f3b1b', '#f2b264', 2],
  ['zyl100', 'Zyloric', 'زيلوريك', '100 mg', 'Allopurinol', 'ألوبيورينول', 't', 30, 5, '#f8f6ff', '#3f3d7a', '#9fd3c7', 1],
  ['zyl300', 'Zyloric', 'زيلوريك', '300 mg', 'Allopurinol', 'ألوبيورينول', 't', 30, 5, '#f8f6ff', '#3f3d7a', '#f38b6b', 1],
  ['depC', 'Depakine Chrono', 'ديباكين كرونو', '500 mg', 'Valproate, prolonged release', 'فالبروات ممتد المفعول', 't', 30, 5, '#ffffff', '#5a2a83', '#c9b037', 3],
  ['panA', 'Panadol Advance', 'بانادول أدفانس', '500 mg', 'Paracetamol', 'باراسيتامول', 't', 24, 6, '#ffffff', '#14549c', '#5ec2e8', 1],
  ['panC', 'Panadol Cold & Flu Day', 'بانادول كولد آند فلو', '500/25/5 mg', 'Paracetamol + caffeine + phenylephrine', 'باراسيتامول + كافيين + فينيل إفرين', 't', 24, 6, '#ffffff', '#14549c', '#f28f3b', 1],
  ['busc', 'Buscopan', 'بسكوبان', '10 mg', 'Hyoscine butylbromide', 'هيوسين بوتيل بروميد', 't', 20, 6, '#f1fbf4', '#1d7a46', '#f7d154', 2],
  ['gavi', 'Gaviscon Double Action', 'جافيسكون دبل أكشن', '150 ml', 'Alginate + bicarbonate + calcium carbonate', 'ألجينات + بيكربونات + كربونات كالسيوم', 'susp', 150, 6, '#fff3f6', '#c2185b', '#59b7c9', 1],
  ['maal', 'Maalox Plus', 'مالوكس بلس', '180 ml', 'Aluminium + magnesium hydroxide + simethicone', 'هيدروكسيد ألومنيوم ومغنيسيوم + سيميثيكون', 'susp', 180, 6, '#f2f9ff', '#1565a5', '#ffd23f', 4],
  ['lact', 'Lactulose HEK', 'لاكتيولوز', '67 g/100 ml', 'Lactulose', 'لاكتيولوز', 'syr', 120, 6, '#fffdf2', '#8a5a00', '#9ccc65', 2],
  ['zyrt', 'Zyrtec', 'زيرتك', '10 mg', 'Cetirizine', 'سيتريزين', 't', 20, 6, '#ffffff', '#2f7d32', '#ffca3a', 0],
  ['otrA', 'Otrivin Adult', 'أوتريفين للكبار', '0.1%', 'Xylometazoline', 'زيلوميتازولين', 'nas', 15, 6, '#eef8ff', '#0b4f8a', '#e63946', 1],
  ['otrB', 'Otrivin Baby Saline', 'أوتريفين بيبي محلول ملحي', '7.4 mg/ml', 'Sodium chloride', 'كلوريد صوديوم', 'nas', 15, 6, '#eef8ff', '#0b4f8a', '#9bdeac', 1],
  ['volG', 'Voltaren Emulgel', 'فولتارين إيمولجيل', '1%', 'Diclofenac gel', 'ديكلوفيناك جل', 'gel', 50, 6, '#eef1f7', '#22356f', '#f07f13', 0],
  ['hydS', 'Hydro-Safe', 'هيدروسيف', '10 sachets', 'Oral rehydration salts', 'أملاح معالجة الجفاف', 'sach', 10, 6, '#f0fbff', '#00798c', '#edae49', 4],
  ['cipB', 'Ciprobay', 'سيبروباي', '500 mg', 'Ciprofloxacin', 'سيبروفلوكساسين', 't', 10, 0, '#ffffff', '#00617f', '#7bc043', 0],
  ['fexo', 'Fexon', 'فيكسون', '120 mg', 'Fexofenadine', 'فيكسوفينادين', 't', 10, 1, '#f4f9ff', '#4a5fa5', '#f6a6b2', 2],
  ['furo', 'Furosemide-Alex', 'فوروسيميد', '40 mg', 'Furosemide', 'فوروسيميد', 't', 20, 2, '#fffdf5', '#7d5a00', '#7fb7be', 1],
  ['myoG', 'Myogrel', 'ميوجريل', '75 mg', 'Clopidogrel', 'كلوبيدوجريل', 't', 30, 2, '#ffffff', '#87304b', '#f3b61f', 4],
  ['myoP', 'Myogrel Plus', 'ميوجريل بلس', '75/75 mg', 'Clopidogrel + aspirin', 'كلوبيدوجريل + أسبرين', 't', 30, 2, '#ffffff', '#87304b', '#5aa9a3', 4],
  ['bis5', 'Bisocard', 'بيسوكارد', '5 mg', 'Bisoprolol', 'بيسوبرولول', 't', 30, 3, '#f4fbf7', '#2b6a5b', '#f2c14e', 2],
  ['bis10', 'Bisocard', 'بيسوكارد', '10 mg', 'Bisoprolol', 'بيسوبرولول', 't', 30, 3, '#f4fbf7', '#2b6a5b', '#e98a6d', 2],
  ['bisP', 'Bisocard Plus', 'بيسوكارد بلس', '5/12.5 mg', 'Bisoprolol + hydrochlorothiazide', 'بيسوبرولول + هيدروكلوروثيازيد', 't', 30, 3, '#f4fbf7', '#2b6a5b', '#9db8f2', 2],
  ['blo5', 'Blokatens', 'بلوكاتنس', '5/160 mg', 'Amlodipine + valsartan', 'أملوديبين + فالسارتان', 't', 28, 3, '#ffffff', '#3b3f8f', '#f6bd60', 3],
  ['blo10', 'Blokatens', 'بلوكاتنس', '10/160 mg', 'Amlodipine + valsartan', 'أملوديبين + فالسارتان', 't', 28, 3, '#ffffff', '#3b3f8f', '#84cbb4', 3],
  ['janG', 'Janaglip', 'جاناجليب', '50 mg', 'Sitagliptin', 'سيتاجلبتين', 't', 28, 4, '#fffaf6', '#a24a1e', '#7cc6c3', 0],
  ['dmz60', 'Diamedizen MR', 'دياميدزين MR', '60 mg', 'Gliclazide, modified release', 'جليكلازيد ممتد المفعول', 't', 30, 4, '#ffffff', '#5b3a86', '#f4b860', 1],
  ['glpP', 'Gliptus Plus', 'جليبتس بلس', '50/1000 mg', 'Vildagliptin + metformin', 'فيلداجلبتين + ميتفورمين', 't', 30, 4, '#f3fbff', '#0d6386', '#f28482', 2],
  ['creL', 'Crestolip', 'كريستوليب', '10 mg', 'Rosuvastatin', 'روسوفاستاتين', 't', 30, 5, '#ffffff', '#256d3f', '#f4a742', 3],
  ['carC', 'Carbapex CR', 'كاربابكس CR', '200 mg', 'Carbamazepine, controlled release', 'كاربامازيبين ممتد المفعول', 't', 30, 5, '#fff9f3', '#99401b', '#7da7d9', 1],
];
export const PRODUCTS = P.map(([id, b, a, s, g, ga, f, n, bay, bg, ink, acc, pat]) => ({ id, b, a, s, g, ga, f, n, bay, bg, ink, acc, pat }));
// Public prices in Egyptian pounds from an open listing dated June 2026. Prices change often.
const EGP = { aug1: 210, aug625: 117, aug457: 137, hib1: 173, xith: 63, flag: 34, anti: 52, con20: 100, con40: 188, cat25: 34, cat50: 86, volt: 51, bruf: 78, cetS: 31, cetD: 23, panE: 54, tel120: 116, tel180: 160, vent: 86, cor25: 60, cor5: 72, cor10: 99, corP: 72, lasix: 30, lasil: 126, lanox: 119, plav: 311, aspo: 33, mar1: 39, mar3: 60, mar5: 78, am2: 78, am4: 108, amM: 102, glu: 54, gluX: 150, elt50: 78, elt100: 115, teg: 89, tegC: 61, supr: 159, cipr: 69, sing: 192, norv: 162, exf5: 218, exf10: 218, jan50: 290, dia30: 80, dia60: 156, galM: 315, lipi: 348, cres: 368, zyl100: 39, zyl300: 65, depC: 144, panA: 46, panC: 76, busc: 56, gavi: 144, maal: 76, lact: 83, zyrt: 100, otrA: 24, otrB: 20, volG: 68, hydS: 40, cipB: 69, fexo: 33, furo: 19, myoG: 120, myoP: 207, bis5: 63, bis10: 84, bisP: 63, blo5: 150, blo10: 160, janG: 162, dmz60: 72, glpP: 192, creL: 108, carC: 81 };
PRODUCTS.forEach(p => { p.egp = EGP[p.id]; });
// An equivalent has the same active ingredients, strength and form. These should stay on one maker's product, so the prescriber decides
export const KEEP = {
  tegC: ['Carbamazepine has a narrow safety margin. A patient with epilepsy should stay on the same maker\u2019s product, so do not swap it yourself.', 'الكاربامازيبين هامش أمانه ضيق. مريض الصرع يجب أن يستمر على منتج نفس الشركة، فلا تبدّله من نفسك.'],
  depC: ['With valproate, changing the maker is a clinical decision to make with the doctor and the patient.', 'في الفالبروات تغيير الشركة المنتجة قرار إكلينيكي يُتخذ مع الطبيب والمريض.'],
};
export const same = (a, b) => a.id !== b.id && a.g === b.g && a.s === b.s && a.f === b.f;
export const equals = id => PRODUCTS.filter(p => same(p, PRODUCTS.find(q => q.id === id)));
export const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

const DOSE = { t1: [1, '1 tablet', 'قرص واحد'], t2: [2, '2 tablets', 'قرصان'], c1: [1, '1 capsule', 'كبسولة واحدة'], m5: [5, '5 ml', '5 مل'], m10: [10, '10 ml', '10 مل'], m75: [7.5, '7.5 ml', '7.5 مل'], d6: [.6, '0.6 ml', '0.6 مل'], h1: [.5, 'half a tablet', 'نصف قرص'], i1: [1, '1 ampoule by deep injection into the muscle', 'أمبول واحد حقنًا عميقًا في العضل'], p2: [2, '2 puffs', 'بختان'] };
const FREQ = { od: [1, 'once a day', 'مرة يوميًا'], bid: [2, 'twice a day', 'مرتين يوميًا'], tid: [3, '3 times a day', '3 مرات يوميًا'], qid: [4, '4 times a day', '4 مرات يوميًا'], qod: [.5, 'every other day', 'يومًا بعد يوم'] };
const WHEN = {
  '': ['', ''], ac: ['before food', 'قبل الأكل'], pc: ['after food', 'بعد الأكل'], food: ['with food', 'مع الأكل'],
  fast: ['30 minutes before breakfast', 'قبل الإفطار بنصف ساعة'], bb: ['before breakfast', 'قبل الإفطار'], bf: ['with breakfast', 'مع الإفطار'],
  am: ['in the morning', 'صباحًا'], hs: ['at bedtime', 'قبل النوم'], eve: ['in the evening', 'مساءً'], din: ['with the evening meal', 'مع العشاء'], prn: ['when needed', 'عند اللزوم'],
};
const daysAr = n => n === 2 ? 'يومين' : n <= 10 ? `${n} أيام` : `${n} يومًا`;
export const sigText = (s, l) => l === 'ar'
  ? [`${DOSE[s.d][2]} ${FREQ[s.f][2]}`, WHEN[s.w || ''][1], `لمدة ${daysAr(s.n)}`].filter(Boolean).join('، ')
  : [`${DOSE[s.d][1]} ${FREQ[s.f][1]}`, WHEN[s.w || ''][0], `for ${s.n} days`].filter(Boolean).join(', ');
export const unitsNeeded = s => Math.ceil(DOSE[s.d][0] * FREQ[s.f][0] * s.n);
export const packsNeeded = (s, p) => Math.ceil(unitsNeeded(s) / p.n);
const ALTF = { od: ['bid', 'qod'], bid: ['tid', 'od'], tid: ['bid', 'qid'], qid: ['od', 'tid'], qod: ['od', 'qid'] };
const ALTW = { ac: 'pc', pc: 'ac', food: 'ac', fast: 'hs', bb: 'hs', bf: 'hs', am: 'hs', hs: 'am', eve: 'am', din: 'am', prn: 'pc', '': 'hs' };
export const sigOptions = (s, qd) => [s, { ...s, f: qd ? 'qid' : ALTF[s.f][0] }, qd ? { ...s, f: 'qod' } : { ...s, w: ALTW[s.w || ''] }, { ...s, f: ALTF[s.f][1], w: ALTW[s.w || ''] }];

export const strAr = s => s.replace(/mcg/g, 'ميكروجرام').replace(/mg/g, 'مجم').replace(/\bg\b/g, 'جم').replace(/\bml\b/g, 'مل');

// Prescriptions. Patients and prescribers are invented.
// it: p product, w lines as written (h = main, s = directions, ar = directions written in Arabic), sig, names, st = strengths offered, t = teaching point
const I = (p, h, s, sig, names, st, en, ar, x = {}) => ({ p, h, s, sig, names, st, t: { en, ar }, ...x });
export const CASES = [
  // Level 1
  { id: 'a1', lv: 0, who: 'man', name: ['Hany S.', 'هاني س.'], age: 34, dx: ['Ear, nose and throat', 'أنف وأذن وحنجرة'], it: [
    I('aug1', 'Augmentin 1 g tab', '1 tab every 12 hours with food, 7 days', { d: 't1', f: 'bid', w: 'food', n: 7 }, ['Antinal', 'Amaryl', 'Aspocid'], ['1 g', '625 mg', '457 mg/5 ml'],
      'Take it at the start of a meal to reduce stomach upset, and finish the course. Always ask about penicillin allergy.', 'يؤخذ في بداية الأكل لتقليل اضطراب المعدة، مع إكمال الكورس. اسأل دائمًا عن حساسية البنسلين.')] },
  { id: 'a2', lv: 0, who: 'woman', name: ['Mona A.', 'منى أ.'], age: 29, dx: ['Internal medicine', 'باطنة'], it: [
    I('anti', 'Antinal 200 mg cap', '1 cap 4 times daily, 3 days', { d: 'c1', f: 'qid', n: 3 }, ['Augmentin', 'Amaryl', 'Aspocid'], ['200 mg', '20 mg', '2000 mg'],
      'Fluids and oral rehydration matter most in diarrhoea. Refer if there is fever or blood, or if it has not improved after 2 days.', 'السوائل ومحلول معالجة الجفاف هما الأهم في الإسهال. يُحال المريض عند وجود حرارة أو دم أو عدم التحسن بعد يومين.')] },
  { id: 'a3', lv: 0, who: 'elder', name: ['Fathy M.', 'فتحي م.'], age: 66, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('cor5', 'Concor 5 mg tab', '1 tab once daily in the morning, 30 days', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Controloc', 'Concor Plus', 'Cataflam'], ['5 mg', '2.5 mg', '10 mg'],
      'Do not stop bisoprolol suddenly. Concor Plus also contains a diuretic, so it is not a substitute for Concor.', 'لا يوقف البيسوبرولول فجأة. كونكور بلس يحتوي أيضًا على مدر للبول، فلا يصلح بديلًا لكونكور.')] },
  { id: 'a4', lv: 0, who: 'mother', kid: 'boy', name: ['Yassin K.', 'ياسين ك.'], age: 7, dx: ['Paediatrics', 'أطفال'], it: [
    I('cetS', 'Cetal susp 250 mg / 5 ml', '5 ml every 6 hours when needed, 3 days', { d: 'm5', f: 'qid', w: 'prn', n: 3 }, ['Cataflam', 'Controloc', 'Concor'], ['250 mg/5 ml', '100 mg/ml', '125 mg/5 ml'],
      'Measure with the supplied measure, not a kitchen spoon. Drops are 100 mg in each 1 ml, twice as strong per ml as this suspension.', 'تُقاس الجرعة بالمكيال المرفق وليس بملعقة المطبخ. النقط تركيزها 100 مجم لكل 1 مل، أي ضعف تركيز هذا المعلق لكل مل.')] },
  { id: 'a5', lv: 0, who: 'young', name: ['Salma R.', 'سلمى ر.'], age: 25, dx: ['Gastroenterology', 'جهاز هضمي'], it: [
    I('con40', 'Controloc 40 mg tab', '1 tab once daily before breakfast, 14 days', { d: 't1', f: 'od', w: 'bb', n: 14 }, ['Concor', 'Cataflam', 'Cetal'], ['40 mg', '20 mg', '4 mg'],
      'Swallow the tablet whole about an hour before food. It is gastro-resistant and must not be crushed.', 'يُبلع القرص كاملًا قبل الأكل بحوالي ساعة. القرص مقاوم للحمض ولا يُطحن.')] },
  { id: 'a6', lv: 0, who: 'man', name: ['Tarek N.', 'طارق ن.'], age: 41, dx: ['General practice', 'ممارس عام'], it: [
    I('panE', 'Panadol Extra tab', '2 tabs every 6 hours when needed, 3 days', { d: 't2', f: 'qid', w: 'prn', n: 3 }, ['Plavix', 'Brufen', 'Cetal'], ['500/65 mg', '1000 mg', '250 mg/5 ml'],
      'No more than 8 tablets (4 g of paracetamol) in 24 hours. Check that no other cold remedy contains paracetamol.', 'بحد أقصى 8 أقراص (4 جم باراسيتامول) في 24 ساعة. تأكد من عدم وجود باراسيتامول في أدوية البرد الأخرى.')] },
  { id: 'a7', lv: 0, who: 'woman', name: ['Nadia F.', 'نادية ف.'], age: 48, dx: ['Allergy clinic', 'حساسية'], it: [
    I('tel180', 'Telfast 180 mg tab', '1 tab once daily, 20 days', { d: 't1', f: 'od', n: 20 }, ['Tegretol', 'Plavix', 'Cetal'], ['180 mg', '120 mg', '80 mg'],
      'Take it with water. Fruit juice can reduce the absorption of fexofenadine.', 'يؤخذ مع الماء. عصير الفاكهة قد يقلل امتصاص الفيكسوفينادين.')] },
  { id: 'a8', lv: 0, who: 'elder', name: ['Saad P.', 'سعد ب.'], age: 61, dx: ['Internal medicine', 'باطنة'], it: [
    I('zyl300', 'Zyloric 300 mg tab', '1 tab once daily after food, 30 days', { d: 't1', f: 'od', w: 'pc', n: 30 }, ['Zyrtec', 'Xithrone', 'Glucophage'], ['300 mg', '100 mg', '30 mg'],
      'Drink plenty of water. Stop it and see the doctor at once if a skin rash appears.', 'اشرب ماءً كثيرًا. أوقفه وراجع الطبيب فورًا إذا ظهر طفح جلدي.')] },
  { id: 'a9', lv: 0, who: 'young', name: ['Laila C.', 'ليلى س.'], age: 30, dx: ['Internal medicine', 'باطنة'], it: [
    I('supr', 'Suprax 400 mg cap', '1 cap once daily, 5 days', { d: 'c1', f: 'od', n: 5 }, ['Singulair', 'Xithrone', 'Plavix'], ['400 mg', '40 mg', '200 mg'],
      'Suprax is cefixime, a cephalosporin. Ask about penicillin and cephalosporin allergy first.', 'سوبراكس هو سيفيكسيم من السيفالوسبورينات. اسأل أولًا عن حساسية البنسلين والسيفالوسبورين.')] },
  { id: 'a10', lv: 0, who: 'man', name: ['Gamal Y.', 'جمال ي.'], age: 52, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('norv', 'Norvasc 5 mg tab', '1 tab once daily, 30 days', { d: 't1', f: 'od', n: 30 }, ['Lanoxin', 'Marevan', 'Januvia'], ['5 mg', '10 mg', '50 mg'],
      'Norvasc is amlodipine, for blood pressure and angina. Swollen ankles are a common side effect, so ask the patient to report them.', 'نورفاسك هو أملوديبين للضغط والذبحة الصدرية. تورم الكاحلين من آثاره الشائعة، فاطلب من المريض الإبلاغ عنه.')] },
  { id: 'a11', lv: 0, who: 'young', name: ['Habiba S.', 'حبيبة س.'], age: 23, dx: ['Chest diseases', 'أمراض صدر'], it: [
    I('sing', 'Singulair 10 mg tab', '1 tab once daily in the evening, 28 days', { d: 't1', f: 'od', w: 'eve', n: 28 }, ['Suprax', 'Zyrtec', 'Crestor'], ['10 mg', '100 mg', '1 mg'],
      'Montelukast prevents asthma symptoms and does not treat an attack. Ask her to call the doctor about nightmares or mood changes. A pack holds 14, so give 2.', 'مونتيلوكاست يمنع أعراض الربو ولا يعالج الأزمة. اطلب منها الاتصال بالطبيب عند ظهور كوابيس أو تغير في المزاج. العبوة 14 قرصًا، فتُصرف عبوتان.')] },
  { id: 'a12', lv: 0, who: 'man', name: ['Ramy O.', 'رامي ع.'], age: 37, dx: ['Dentistry', 'أسنان'], it: [
    I('cat25', 'Cataflam 25 mg tab', '1 tab 3 times daily after food, 5 days', { d: 't1', f: 'tid', w: 'pc', n: 5 }, ['Controloc', 'Concor', 'Cetal'], ['25 mg', '50 mg', '250 mg'],
      'Cataflam comes as 25 mg and 50 mg tablets, so read the strength on the box. Ask about ulcers, asthma and heart disease first.', 'كتافلام يتوفر 25 و50 مجم، فاقرأ التركيز على العلبة. اسأل أولًا عن القرحة والربو وأمراض القلب.')] },
  { id: 'a13', lv: 0, who: 'man', name: ['Maged L.', 'ماجد ل.'], age: 44, dx: ['Ear, nose and throat', 'أنف وأذن وحنجرة'], it: [
    I('xith', 'Xithrone 500 mg tab', '1 tab once daily, 3 days', { d: 't1', f: 'od', n: 3 }, ['Zyloric', 'Eltroxin', 'Suprax'], ['500 mg', '50 mg', '250 mg'],
      'Once a day for 3 days is a full course. Leave 2 hours between azithromycin and an antacid.', 'مرة يوميًا لمدة 3 أيام كورس كامل. اترك ساعتين بين الأزيثروميسين ومضاد الحموضة.')] },
  { id: 'a14', lv: 0, who: 'woman', name: ['Iman Z.', 'إيمان ز.'], age: 55, dx: ['Internal medicine', 'باطنة'], it: [
    I('lipi', 'Lipitor 20 mg tab', '1 tab once daily, 28 days', { d: 't1', f: 'od', n: 28 }, ['Lasix', 'Lanoxin', 'Plavix'], ['20 mg', '40 mg', '2 mg'],
      'Lipitor lowers cholesterol. Ask her to report unexplained muscle pain and to avoid large amounts of grapefruit juice.', 'ليبيتور يخفض الكوليسترول. اطلب منها الإبلاغ عن ألم العضلات غير المبرر وتجنب كميات كبيرة من عصير الجريب فروت.')] },
  { id: 'a15', lv: 0, who: 'elder', name: ['Mounir T.', 'منير ت.'], age: 67, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('plav', 'Plavix 75 mg tab', '1 tab once daily, 28 days', { d: 't1', f: 'od', n: 28 }, ['Panadol Advance', 'Lasix', 'Flagyl'], ['75 mg', '7.5 mg', '300 mg'],
      'Clopidogrel helps to prevent clots. He should tell every dentist and doctor that he takes it, and never stop it on his own.', 'الكلوبيدوجريل يساعد على منع الجلطات. يجب أن يخبر كل طبيب أو طبيب أسنان أنه يتناوله، وألا يوقفه من نفسه.')] },
  { id: 'a16', lv: 0, who: 'mother', name: ['Lina M.', 'لينا م.'], age: 8, dx: ['Paediatrics', 'أطفال'], it: [
    I('cetS', 'Cetal susp 250 mg / 5 ml', '7.5 ml every 6 hours when needed, 3 days', { d: 'm75', f: 'qid', w: 'prn', n: 3 }, ['Zyrtec', 'Cataflam', 'Concor'], ['250 mg/5 ml', '100 mg/ml', '25 mg/5 ml'],
      '7.5 ml is 375 mg, the usual dose at 8 to 9 years. 12 doses need 90 ml, so one 60 ml bottle is not enough.', '7.5 مل تساوي 375 مجم وهي الجرعة المعتادة لعمر 8 إلى 9 سنوات. 12 جرعة تحتاج 90 مل، فلا تكفي زجاجة واحدة 60 مل.')] },
  { id: 'a17', lv: 0, who: 'woman', name: ['Soheir D.', 'سهير د.'], age: 50, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('glu', 'Glucophage 1000 mg tab', '1 tab twice daily with food, 30 days', { d: 't1', f: 'bid', w: 'food', n: 30 }, ['Glucophage XR', 'Galvus Met', 'Gaviscon Double Action'], ['1000 mg', '500 mg', '100 mg'],
      'Metformin with food is easier on the stomach. Glucophage XR is a different, slow-release tablet. 60 tablets need 2 packs.', 'الميتفورمين مع الأكل أخف على المعدة. جلوكوفاج XR قرص مختلف ممتد المفعول. 60 قرصًا تحتاج عبوتين.')] },
  { id: 'a18', lv: 0, who: 'elder', name: ['Botros A.', 'بطرس أ.'], age: 64, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('dia30', 'Diamicron MR 30 mg tab', '1 tab once daily with breakfast, 30 days', { d: 't1', f: 'od', w: 'bf', n: 30 }, ['Depakine Chrono', 'Amaryl', 'Januvia'], ['30 mg', '60 mg', '300 mg'],
      'Diamicron MR comes as 30 mg and 60 mg. It can cause low blood sugar, so explain shaking, sweating and hunger as warning signs.', 'دياميكرون MR يتوفر 30 و60 مجم. قد يسبب هبوط السكر، فاشرح علامات الإنذار: الرعشة والعرق والجوع.')] },
  { id: 'a19', lv: 0, who: 'man', name: ['Khaled B.', 'خالد ب.'], age: 32, dx: ['Dentistry', 'أسنان'], it: [
    I('hib1', 'Hibiotic 1 g tab', '1 tab every 12 hours with food, 7 days', { d: 't1', f: 'bid', w: 'food', n: 7 }, ['Antinal', 'Hydro-Safe', 'Xithrone'], ['1 g', '625 mg', '100 mg'],
      'Hibiotic is amoxicillin with clavulanic acid, the same as Augmentin. Ask about penicillin allergy before you hand it over.', 'هاي بيوتك هو أموكسيسيلين مع حمض كلافولانيك مثل أوجمنتين. اسأل عن حساسية البنسلين قبل صرفه.')] },
  // Level 2
  { id: 'b1', lv: 1, who: 'elder', name: ['Ragab H.', 'رجب ح.'], age: 71, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('cor10', 'Concor 10 mg tab', '1 tab OD mane x 30 d', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Controloc', 'Concor Cor', 'Concor Plus'], ['10 mg', '1 mg', '5 mg'],
      'OD is used here for once daily, but it can also be read as "right eye". Mane means in the morning.', 'OD هنا تعني مرة يوميًا، لكنها قد تُقرأ أيضًا "العين اليمنى". وMane تعني صباحًا.'),
    I('aspo', 'Aspocid 75 mg', '1 x 1 p.c. x 30 d', { d: 't1', f: 'od', w: 'pc', n: 30 }, ['Antinal', 'Augmentin', 'Amaryl'], ['75 mg', '15 mg', '300 mg'],
      '1 x 1 means one tablet once a day. p.c. means after food.', '1 × 1 تعني قرصًا واحدًا مرة يوميًا. وp.c. تعني بعد الأكل.')] },
  { id: 'b2', lv: 1, who: 'woman', name: ['Hoda T.', 'هدى ت.'], age: 52, dx: ['Endocrinology', 'غدد صماء وسكر'], it: [
    I('amM', 'Amaryl M 2/500 tab', '1 x 1 with breakfast x 30 d', { d: 't1', f: 'od', w: 'bf', n: 30 }, ['Amaryl', 'Aspocid', 'Antinal'], ['2/500 mg', '2 mg', '4 mg'],
      'Amaryl M contains glimepiride and metformin. Plain Amaryl contains glimepiride only. Explain the signs of low blood sugar.', 'أماريل إم يحتوي على جليمبيريد وميتفورمين، بينما أماريل يحتوي على جليمبيريد فقط. اشرح علامات هبوط السكر.'),
    I('elt50', 'Eltroxin 50 mcg', '1 tab OD, 30 min before breakfast x 90 d', { d: 't1', f: 'od', w: 'fast', n: 90 }, ['Glucophage', 'Tegretol', 'Lanoxin'], ['50 mcg', '50 mg', '100 mcg'],
      'Take it on an empty stomach with water, and leave at least 4 hours before calcium, iron or antacids.', 'يؤخذ على معدة فارغة مع الماء، ويُفصل 4 ساعات على الأقل عن الكالسيوم أو الحديد أو مضادات الحموضة.')] },
  { id: 'b3', lv: 1, who: 'young', name: ['Farida L.', 'فريدة ل.'], age: 31, dx: ['Chest diseases', 'أمراض صدر'], it: [
    I('xith', 'Xithrone 500 tab', '1 tab OD x 3 d', { d: 't1', f: 'od', n: 3 }, ['Eltroxin', 'Ventolin Evohaler', 'Flagyl'], ['500 mg', '50 mg', '250 mg'],
      'Azithromycin is taken once a day. A 3-day course is one pack of 3.', 'الأزيثروميسين يؤخذ مرة واحدة يوميًا. كورس 3 أيام يساوي عبوة واحدة بها 3 أقراص.'),
    I('tel120', 'Telfast 120', '1 tab OD x 10 d', { d: 't1', f: 'od', n: 10 }, ['Tegretol', 'Plavix', 'Cetal'], ['120 mg', '180 mg', '12 mg'],
      'No unit was written. Telfast comes as 120 mg and 180 mg tablets in this pharmacy, so 120 is clear here.', 'لم تُكتب الوحدة. يوجد تلفاست في هذه الصيدلية بتركيز 120 و180 مجم، لذلك الرقم 120 واضح هنا.')] },
  { id: 'b4', lv: 1, who: 'man', name: ['Amr W.', 'عمرو و.'], age: 38, dx: ['Orthopaedics', 'عظام'], it: [
    I('cat50', 'Cataflam 50 mg', '1 tab t.d.s. x 5 d', { d: 't1', f: 'tid', n: 5 }, ['Controloc', 'Concor', 'Voltaren'], ['50 mg', '25 mg', '500 mg'],
      't.d.s. and t.i.d. both mean three times a day. Ask about ulcers, kidney disease and blood thinners before any NSAID.', 't.d.s وt.i.d كلاهما يعني 3 مرات يوميًا. اسأل عن القرحة وأمراض الكلى ومسيلات الدم قبل أي مضاد التهاب غير ستيرويدي.'),
    I('con20', 'Controloc 20', '1 x 1 before breakfast x 14 d', { d: 't1', f: 'od', w: 'bb', n: 14 }, ['Concor', 'Cataflam', 'Glucophage'], ['20 mg', '40 mg', '200 mg'],
      'Controloc and Concor start alike. One is for the stomach and the other for the heart.', 'كونترولوك وكونكور متشابهان في البداية، لكن الأول للمعدة والثاني للقلب.')] },
  { id: 'b5', lv: 1, who: 'man', name: ['Sherif G.', 'شريف ج.'], age: 27, dx: ['Gastroenterology', 'جهاز هضمي'], it: [
    I('flag', 'Flagyl 500 tab', '1 tab t.i.d. p.c. x 7 d', { d: 't1', f: 'tid', w: 'pc', n: 7 }, ['Plavix', 'Glucophage', 'Telfast'], ['500 mg', '50 mg', '250 mg'],
      '3 tablets x 7 days is 21 tablets, and a pack holds 20, so one pack is a tablet short. Alcohol must be avoided during treatment.', '3 أقراص × 7 أيام = 21 قرصًا والعبوة بها 20، فعبوة واحدة ينقصها قرص. يُمنع الكحول أثناء العلاج.'),
    I('anti', 'Antinal cap 200', '1 cap q.i.d. x 3 d', { d: 'c1', f: 'qid', n: 3 }, ['Amaryl', 'Augmentin', 'Aspocid'], ['200 mg', '20 mg', '2000 mg'],
      'q.i.d. means four times a day. It is easily confused with q.d., once daily.', 'q.i.d تعني 4 مرات يوميًا، ويسهل الخلط بينها وبين q.d أي مرة واحدة يوميًا.')] },
  { id: 'b6', lv: 1, who: 'elder', name: ['Kamal D.', 'كمال د.'], age: 69, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('lasil', 'Lasilactone 50 tab', '1 tab OD mane x 30 d', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Lasix', 'Lanoxin', 'Plavix'], ['50/20 mg', '40 mg', '100/20 mg'],
      'Lasilactone is spironolactone with furosemide, and Lasix is furosemide alone. Avoid potassium supplements unless the doctor asks for them.', 'لازيلاكتون يحتوي على سبيرونولاكتون مع فوروسيميد، ولازكس فوروسيميد فقط. تُتجنب مكملات البوتاسيوم إلا بطلب الطبيب.'),
    I('cor25', 'Concor Cor 2.5', '1 x 1 mane x 30 d', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Concor', 'Controloc', 'Concor Plus'], ['2.5 mg', '25 mg', '5 mg'],
      'Watch the decimal point: 2.5, not 25.', 'انتبه للعلامة العشرية: 2.5 وليس 25.')] },
  { id: 'b7', lv: 1, who: 'woman', name: ['Dina B.', 'دينا ب.'], age: 36, dx: ['Dentistry', 'أسنان'], it: [
    I('aug625', 'Augmentin 625 mg', 'قرص كل ٨ ساعات مع الأكل لمدة ٧ أيام', { d: 't1', f: 'tid', w: 'food', n: 7 }, ['Hibiotic', 'Antinal', 'Aspocid'], ['625 mg', '1 g', '62.5 mg'],
      'Every 8 hours is 3 a day, so 7 days need 21 tablets. Packs hold 10, so give 3 packs.', 'كل 8 ساعات تعني 3 أقراص يوميًا، أي 21 قرصًا في 7 أيام. العبوة بها 10 أقراص، لذلك تُصرف 3 عبوات.', { arw: 1 }),
    I('bruf', 'Brufen 400', 'قرص ٣ مرات يوميا بعد الأكل لمدة ٥ أيام', { d: 't1', f: 'tid', w: 'pc', n: 5 }, ['Plavix', 'Panadol Extra', 'Flagyl'], ['400 mg', '40 mg', '600 mg'],
      'Taking ibuprofen after food makes it easier on the stomach.', 'تناول الإيبوبروفين بعد الأكل أخف على المعدة.', { arw: 1 })] },
  { id: 'b8', lv: 1, who: 'man', name: ['Nabil R.', 'نبيل ر.'], age: 58, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('dia60', 'Diamicron MR 60', '1 x 1 with breakfast x 30 d', { d: 't1', f: 'od', w: 'bf', n: 30 }, ['Amaryl', 'Depakine Chrono', 'Januvia'], ['60 mg', '30 mg', '600 mg'],
      'MR is modified release: do not crush or chew. Do not skip breakfast, because blood sugar may fall.', 'MR تعني ممتد المفعول: لا يُطحن ولا يُمضغ. لا تُهمل الإفطار حتى لا يهبط السكر.'),
    I('lipi', 'Lipitor 20 mg', '1 tab OD x 28 d', { d: 't1', f: 'od', n: 28 }, ['Lasix', 'Crestor', 'Lanoxin'], ['20 mg', '10 mg', '200 mg'],
      'Report unexplained muscle pain or weakness. It can be taken at any time of day.', 'أبلغ عن أي ألم أو ضعف غير مبرر في العضلات. يمكن تناوله في أي وقت من اليوم.')] },
  { id: 'b9', lv: 1, who: 'woman', name: ['Samar I.', 'سمر إ.'], age: 56, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('exf5', 'Exforge 5/160 tab', '1 tab OD mane x 28 d', { d: 't1', f: 'od', w: 'am', n: 28 }, ['Norvasc', 'Concor Plus', 'Crestor'], ['5/160 mg', '10/160 mg', '5/12.5 mg'],
      'Exforge joins amlodipine and valsartan. A pack holds 14, so 28 days need 2 packs. Not for use in pregnancy.', 'إكسفورج يجمع أملوديبين وفالسارتان. العبوة 14 قرصًا، لذلك 28 يومًا تحتاج عبوتين. لا يُستخدم أثناء الحمل.'),
    I('cres', 'Crestor 10 mg', '1 tab nocte x 28 d', { d: 't1', f: 'od', w: 'eve', n: 28 }, ['Concor', 'Lipitor', 'Zyloric'], ['10 mg', '20 mg', '1 mg'],
      'Crestor is for cholesterol and Concor is for the heart. Leave 2 hours after Crestor before an antacid.', 'كريستور للكوليسترول وكونكور للقلب. اترك ساعتين بعد كريستور قبل تناول مضاد الحموضة.')] },
  { id: 'b10', lv: 1, who: 'man', name: ['Wael F.', 'وائل ف.'], age: 45, dx: ['Urology', 'مسالك بولية'], it: [
    I('cipr', 'Ciprofar 500 mg', '1 tab b.d. x 7 d', { d: 't1', f: 'bid', n: 7 }, ['Cetal', 'Suprax', 'Controloc'], ['500 mg', '250 mg', '50 mg'],
      'Keep it away from milk, antacids, iron and calcium. Stop and seek advice if a tendon becomes painful. 14 tablets need 2 packs of 10.', 'يُبعد عن اللبن ومضادات الحموضة والحديد والكالسيوم. أوقفه واستشر عند ألم الأوتار. 14 قرصًا تحتاج عبوتين × 10.')] },
  { id: 'b11', lv: 1, who: 'man', name: ['Bassem K.', 'باسم ك.'], age: 26, dx: ['Chest diseases', 'أمراض صدر'], it: [
    I('vent', 'Ventolin inh 100 mcg', '2 puffs q.i.d. p.r.n. x 14 d', { d: 'p2', f: 'qid', w: 'prn', n: 14 }, ['Voltaren', 'Eltroxin', 'Otrivin Adult'], ['100 mcg', '100 mg', '10 mcg'],
      'Show how to use the inhaler. If he needs it 3 or more days a week, his asthma is not controlled and he should see the doctor.', 'اشرح طريقة استخدام البخاخ. إذا احتاجه 3 أيام أو أكثر في الأسبوع فالربو غير منضبط ويجب أن يراجع الطبيب.'),
    I('sing', 'Singulair 10', '1 tab nocte x 28 d', { d: 't1', f: 'od', w: 'eve', n: 28 }, ['Suprax', 'Zyrtec', 'Crestor'], ['10 mg', '100 mg', '1 mg'],
      'Ventolin relieves and Singulair prevents. He should not stop Singulair when he feels well.', 'فنتولين للإسعاف وسينجولير للوقاية. لا يوقف سينجولير عند الشعور بالتحسن.')] },
  { id: 'b12', lv: 1, who: 'woman', name: ['Magda R.', 'ماجدة ر.'], age: 60, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('corP', 'Concor Plus 5/12.5', '1 x 1 mane x 30 d', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Concor', 'Controloc', 'Concor Cor'], ['5/12.5 mg', '5 mg', '5/160 mg'],
      'The 12.5 mg part is hydrochlorothiazide, a diuretic, so the morning is the best time.', 'جزء 12.5 مجم هو هيدروكلوروثيازيد وهو مدر للبول، لذلك الصباح أنسب وقت.'),
    I('norv', 'Norvasc 5', '1 x 1 x 30 d', { d: 't1', f: 'od', n: 30 }, ['Lanoxin', 'Marevan', 'Januvia'], ['5 mg', '10 mg', '50 mg'],
      'Both lower blood pressure. Tell her to stand up slowly in the first days.', 'كلاهما يخفض الضغط. انصحها بالوقوف ببطء في الأيام الأولى.')] },
  { id: 'b13', lv: 1, who: 'elder', name: ['Refaat N.', 'رفعت ن.'], age: 66, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('exf10', 'Exforge 10/160 tab', '1 tab OD mane x 28 d', { d: 't1', f: 'od', w: 'am', n: 28 }, ['Norvasc', 'Concor Plus', 'Crestor'], ['10/160 mg', '5/160 mg', '10 mg'],
      'The first number is amlodipine, 10 mg here. The 5/160 box looks alike, so read both numbers.', 'الرقم الأول هو الأملوديبين وهو هنا 10 مجم. علبة 5/160 تشبهها، فاقرأ الرقمين.'),
    I('aspo', 'Aspocid 75', '1 x 1 p.c. x 30 d', { d: 't1', f: 'od', w: 'pc', n: 30 }, ['Antinal', 'Augmentin', 'Amaryl'], ['75 mg', '7.5 mg', '300 mg'],
      'Low-dose aspirin helps to prevent clots. He should not add ibuprofen for pain without asking.', 'الأسبرين بجرعة صغيرة يساعد على منع الجلطات. لا يضيف إيبوبروفين للألم دون سؤال.')] },
  { id: 'b14', lv: 1, who: 'woman', name: ['Zeinab H.', 'زينب ح.'], age: 54, dx: ['Neurology', 'مخ وأعصاب'], it: [
    I('teg', 'Tegretol 200 tab', '1 tab b.d. p.c. x 30 d', { d: 't1', f: 'bid', w: 'pc', n: 30 }, ['Tegretol CR', 'Telfast', 'Plavix'], ['200 mg', '20 mg', '400 mg'],
      'No CR is written, so give plain Tegretol. Rash, fever or mouth ulcers need a doctor at once. 60 tablets need 2 packs.', 'لم تُكتب CR، لذلك يُصرف تجريتول العادي. الطفح أو الحرارة أو قرح الفم تحتاج طبيبًا فورًا. 60 قرصًا تحتاج عبوتين.')] },
  { id: 'b15', lv: 1, who: 'man', name: ['Osama V.', 'أسامة ف.'], age: 39, dx: ['Orthopaedics', 'عظام'], it: [
    I('volt', 'Voltaren 75 amp', '1 amp IM OD x 2 d', { d: 'i1', f: 'od', n: 2 }, ['Ventolin Evohaler', 'Cataflam', 'Voltaren Emulgel'], ['75 mg/3 ml', '25 mg/3 ml', '75 mcg'],
      'IM means into the muscle. Diclofenac injection is for 2 days at most and must not be used with a stomach ulcer or heart disease.', 'IM تعني في العضل. حقن الديكلوفيناك بحد أقصى يومين، ولا تُستخدم مع قرحة المعدة أو أمراض القلب.'),
    I('con40', 'Controloc 40', '1 x 1 before breakfast x 14 d', { d: 't1', f: 'od', w: 'bb', n: 14 }, ['Concor', 'Cataflam', 'Cetal'], ['40 mg', '20 mg', '4 mg'],
      'It lowers stomach acid while he uses an NSAID.', 'يقلل حمض المعدة أثناء استخدام مضاد الالتهاب.')] },
  { id: 'b16', lv: 1, who: 'man', name: ['Essam G.', 'عصام ج.'], age: 57, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('glu', 'Glucophage 1 g', '1 tab b.d. with food x 30 d', { d: 't1', f: 'bid', w: 'food', n: 30 }, ['Glucophage XR', 'Galvus Met', 'Gaviscon Double Action'], ['1000 mg', '100 mg', '500 mg'],
      '1 g is 1000 mg. XR is not written, so give the plain tablet.', '1 جم يساوي 1000 مجم. لم تُكتب XR، لذلك يُصرف القرص العادي.'),
    I('dia30', 'Diamicron MR 30', '1 x 1 with breakfast x 30 d', { d: 't1', f: 'od', w: 'bf', n: 30 }, ['Depakine Chrono', 'Amaryl', 'Januvia'], ['30 mg', '60 mg', '3 mg'],
      'Metformin alone rarely causes low blood sugar, but gliclazide can. He should not skip meals.', 'الميتفورمين وحده نادرًا ما يسبب هبوط السكر، لكن الجليكلازيد قد يسببه. لا يُهمل الوجبات.')] },
  { id: 'b17', lv: 1, who: 'mother', name: ['Baby Adam', 'الرضيع آدم'], age: 0, ag: ['4 months', '4 شهور'], dx: ['Paediatrics', 'أطفال'], it: [
    I('cetD', 'Cetal drops 100 mg/ml', '0.6 ml q.i.d. p.r.n. x 2 d', { d: 'd6', f: 'qid', w: 'prn', n: 2 }, ['Otrivin Baby Saline', 'Cataflam', 'Concor'], ['100 mg/ml', '250 mg/5 ml', '10 mg/ml'],
      '0.6 ml is 60 mg, the usual dose at 3 to 5 months. Mark 0.6 ml on the dropper with the mother, because 6 ml would be ten times too much.', '0.6 مل تساوي 60 مجم وهي الجرعة المعتادة لعمر 3 إلى 5 شهور. حدد 0.6 مل على القطارة مع الأم، لأن 6 مل عشرة أضعاف الجرعة.')] },
  { id: 'b18', lv: 1, who: 'man', name: ['Hossam E.', 'حسام إ.'], age: 35, dx: ['Urology', 'مسالك بولية'], it: [
    I('cat50', 'Cataflam 50', 'قرص ٣ مرات يوميا بعد الأكل لمدة ٥ أيام', { d: 't1', f: 'tid', w: 'pc', n: 5 }, ['Controloc', 'Concor', 'Cetal'], ['50 mg', '25 mg', '5 mg'],
      'Directions in Arabic are common. Eastern digits look different: ٥ is five, and a dot ٠ is zero.', 'التعليمات بالعربية شائعة. انتبه للأرقام: ٥ خمسة و٠ صفر.', { arw: 1 }),
    I('busc', 'Buscopan 10', 'قرص ٣ مرات يوميا عند اللزوم لمدة ٥ أيام', { d: 't1', f: 'tid', w: 'prn', n: 5 }, ['Brufen', 'Plavix', 'Bisocard'], ['10 mg', '100 mg', '20 mg'],
      'Buscopan relaxes cramps. Ask about glaucoma, difficulty passing urine and a fast heartbeat.', 'بسكوبان يخفف التقلصات. اسأل عن الجلوكوما وصعوبة التبول وسرعة ضربات القلب.', { arw: 1 })] },
  { id: 'b19', lv: 1, who: 'elder', name: ['Shawky F.', 'شوقي ف.'], age: 69, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('cres', 'Crestor 10', '1 tab nocte x 28 d', { d: 't1', f: 'od', w: 'eve', n: 28 }, ['Concor', 'Lipitor', 'Zyrtec'], ['10 mg', '20 mg', '1 mg'],
      'Check that he is not also taking Lipitor. Both are statins.', 'تأكد أنه لا يتناول ليبيتور أيضًا، فكلاهما من الستاتينات.'),
    I('plav', 'Plavix 75', '1 x 1 x 28 d', { d: 't1', f: 'od', n: 28 }, ['Lasix', 'Flagyl', 'Panadol Advance'], ['75 mg', '15 mg', '300 mg'],
      'He should report black stools or bleeding that does not stop.', 'يبلغ عن البراز الأسود أو أي نزيف لا يتوقف.')] },
  { id: 'b20', lv: 1, who: 'young', name: ['Malak W.', 'ملك و.'], age: 21, dx: ['Allergy clinic', 'حساسية'], it: [
    I('zyrt', 'Zyrtec 10 tab', '1 tab h.s. x 20 d', { d: 't1', f: 'od', w: 'hs', n: 20 }, ['Zyloric', 'Xithrone', 'Crestor'], ['10 mg', '100 mg', '1 mg'],
      'h.s. means at bedtime. Zyrtec is for allergy, and Zyloric is for gout.', 'h.s. تعني قبل النوم. زيرتك للحساسية وزيلوريك للنقرس.')] },
  // Level 3
  { id: 'c1', lv: 2, who: 'woman', name: ['Samia Y.', 'سامية ي.'], age: 57, dx: ['Internal medicine', 'باطنة'], it: [
    I('elt100', 'Eltroxin 100 \u00b5g', '1 tab od, 30 min before bkfst x 90/7', { d: 't1', f: 'od', w: 'fast', n: 90 }, ['Lanoxin', 'Tegretol', 'Xithrone'], ['100 mcg', '100 mg', '10 mcg'],
      'The \u00b5g symbol is easily misread as mg, a thousand times more. Safer writing is "mcg". 90/7 means 90 days.', 'الرمز \u00b5g يسهل أن يُقرأ mg، أي أكثر ألف مرة. الأكثر أمانًا كتابة mcg. و90/7 تعني 90 يومًا.'),
    I('cor5', 'Concor 5.0 mg', '1 tab od mane x 90/7', { d: 't1', f: 'od', w: 'am', n: 90 }, ['Controloc', 'Concor Plus', 'Concor Cor'], ['5 mg', '50 mg', '2.5 mg'],
      'A trailing zero is risky: 5.0 can be read as 50. 90 days need 3 packs of 30.', 'الصفر بعد العلامة العشرية خطر: 5.0 قد تُقرأ 50. و90 يومًا تحتاج 3 عبوات × 30 قرصًا.')] },
  { id: 'c2', lv: 2, who: 'elder', name: ['Ibrahim Z.', 'إبراهيم ز.'], age: 74, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('mar3', 'Marevan 3 mg', '1 tab od nocte x 30/7, INR', { d: 't1', f: 'od', w: 'eve', n: 30 }, ['Amaryl', 'Aspocid', 'Tegretol'], ['3 mg', '5 mg', '1 mg'],
      'Warfarin is a high-alert medicine. Check the strength twice, and confirm the INR follow-up date. Nocte means at night.', 'الوارفارين دواء عالي الخطورة. راجع التركيز مرتين وتأكد من موعد متابعة INR. وNocte تعني ليلًا.'),
    I('lanox', 'Lanoxin .25 mg', '1 tab od x 30/7', { d: 't1', f: 'od', n: 30 }, ['Eltroxin', 'Lasix', 'Plavix'], ['0.25 mg', '25 mg', '2.5 mg'],
      'A missing leading zero is risky: .25 can be read as 25. Digoxin has a narrow safety margin.', 'غياب الصفر قبل العلامة العشرية خطر: .25 قد تُقرأ 25. والديجوكسين هامش أمانه ضيق.')] },
  { id: 'c3', lv: 2, who: 'man', name: ['Magdy E.', 'مجدي إ.'], age: 59, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('am2', 'Amaryl tab', '1 x 1 before bkfst x 60/7', { d: 't1', f: 'od', w: 'bb', n: 60 }, ['Amaryl M', 'Antinal', 'Marevan'], ['1 mg', '2 mg', '4 mg'],
      'No strength was written. Glimepiride is a high-alert medicine, so call the doctor and never guess.', 'لم يُكتب التركيز. الجليمبيريد دواء عالي الخطورة، لذلك اتصل بالطبيب ولا تخمّن أبدًا.', { call: 1 })] },
  { id: 'c4', lv: 2, who: 'mother', name: ['Jana O. (20 kg)', 'جنى ع. (20 كجم)'], age: 6, dx: ['Paediatrics', 'أطفال'], it: [
    I('aug457', 'Augmentin 457 susp', '5 ml b.d. c. food x 7/7', { d: 'm5', f: 'bid', w: 'food', n: 7 }, ['Antinal', 'Hibiotic', 'Aspocid'], ['457 mg/5 ml', '1 g', '625 mg'],
      '457 means 400 mg amoxicillin with 57 mg clavulanic acid in 5 ml. Shake the bottle, keep it in the fridge once mixed, and discard what is left after 7 days.', '457 تعني 400 مجم أموكسيسيلين + 57 مجم حمض كلافولانيك في 5 مل. تُرج الزجاجة وتُحفظ في الثلاجة بعد الحل ويُتخلص من المتبقي بعد 7 أيام.'),
    I('cetS', 'Cetal susp 250/5', '5 ml q6h p.r.n. x 3/7', { d: 'm5', f: 'qid', w: 'prn', n: 3 }, ['Controloc', 'Cataflam', 'Concor'], ['250 mg/5 ml', '100 mg/ml', '25 mg/5 ml'],
      'q6h means every 6 hours, and p.r.n. means when needed. Giving the drops by mistake would double the dose per ml.', 'q6h تعني كل 6 ساعات وp.r.n. تعني عند اللزوم. صرف النقط بالخطأ يضاعف الجرعة لكل مل.')] },
  { id: 'c5', lv: 2, who: 'young', name: ['Mariam Q.', 'مريم ق.'], age: 28, dx: ['Neurology', 'مخ وأعصاب'], it: [
    I('tegC', 'Tegretol CR 200', '1 tab b.d. p.c. x 30/7', { d: 't1', f: 'bid', w: 'pc', n: 30 }, ['Tegretol', 'Telfast', 'Glucophage XR'], ['200 mg', '20 mg', '400 mg'],
      'CR is controlled release and is not the same as plain Tegretol. 60 tablets need 3 packs of 20. Do not switch between them without the doctor.', 'CR تعني ممتد المفعول وتختلف عن تجريتول العادي. 60 قرصًا تحتاج 3 عبوات × 20. لا تُبدَّل بينهما دون الطبيب.')] },
  { id: 'c6', lv: 2, who: 'man', name: ['Ashraf J.', 'أشرف ج.'], age: 55, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('gluX', 'Glucophage XR 1 g', '1 tab od c. evening meal x 30/7', { d: 't1', f: 'od', w: 'din', n: 30 }, ['Glucophage', 'Concor', 'Plavix'], ['1000 mg', '500 mg', '100 mg'],
      'XR is extended release: swallow it whole with the evening meal. 1 g is the 1000 mg tablet.', 'XR تعني ممتد المفعول: يُبلع كاملًا مع العشاء. 1 جم هو قرص 1000 مجم.'),
    I('am4', 'Amaryl 4 mg', '1 tab od c. bkfst x 30/7', { d: 't1', f: 'od', w: 'bf', n: 30 }, ['Amaryl M', 'Antinal', 'Marevan'], ['4 mg', '1 mg', '2 mg'],
      'Do not skip the meal after glimepiride, because blood sugar may fall too low.', 'لا تُهمل الوجبة بعد الجليمبيريد حتى لا يهبط السكر.')] },
  { id: 'c7', lv: 2, who: 'elder', name: ['Lotfy B.', 'لطفي ب.'], age: 68, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('lasix', 'Lasix 40 mg', '1 tab q.d. mane x 30/7', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Lasilactone', 'Lanoxin', 'Plavix'], ['40 mg', '4 mg', '20 mg'],
      'q.d. means once daily and is often misread as q.i.d., four times. 30 tablets need 2 packs of 24.', 'q.d تعني مرة يوميًا وكثيرًا ما تُقرأ خطأً q.i.d أي 4 مرات. 30 قرصًا تحتاج عبوتين × 24.', { qd: 1 }),
    I('plav', 'Plavix 75', '1 tab od x 28/7', { d: 't1', f: 'od', n: 28 }, ['Flagyl', 'Panadol Extra', 'Lasix'], ['75 mg', '15 mg', '300 mg'],
      'Do not stop clopidogrel without asking the cardiologist, especially after a stent.', 'لا يوقف الكلوبيدوجريل دون الرجوع لطبيب القلب، خاصة بعد تركيب الدعامة.')] },
  { id: 'c8', lv: 2, who: 'woman', name: ['Aida V.', 'عايدة ف.'], age: 63, dx: ['Internal medicine', 'باطنة'], it: [
    I('mar1', 'Marevan tab', '1 tab od nocte x 30/7', { d: 't1', f: 'od', w: 'eve', n: 30 }, ['Amaryl', 'Aspocid', 'Tegretol'], ['1 mg', '3 mg', '5 mg'],
      'No strength was written, and warfarin has 1, 3 and 5 mg tablets. Call the doctor, repeat the strength back and write it down.', 'لم يُكتب التركيز، والوارفارين له أقراص 1 و3 و5 مجم. اتصل بالطبيب وكرر التركيز عليه ثم دوّنه.', { call: 1 }),
    I('hib1', 'Hibiotic 1 g', '1 tab b.d. c. food x 7/7', { d: 't1', f: 'bid', w: 'food', n: 7 }, ['Augmentin', 'Antinal', 'Xithrone'], ['1 g', '625 mg', '10 g'],
      'Antibiotics can raise the INR in patients on warfarin, so tell the doctor and advise an earlier INR check.', 'المضادات الحيوية قد ترفع INR مع الوارفارين، لذلك أبلغ الطبيب وانصح بتحليل INR مبكرًا.')] },
  { id: 'c9', lv: 2, who: 'man', name: ['Emad X.', 'عماد خ.'], age: 60, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('galM', 'Galvus Met 50/1000', '1 tab b.d. c. food x 30/7', { d: 't1', f: 'bid', w: 'food', n: 30 }, ['Glucophage', 'Januvia', 'Amaryl M'], ['50/1000 mg', '5/1000 mg', '500 mg'],
      'It already contains metformin, so check that the patient is not taking Glucophage too. 60 tablets need 2 packs.', 'يحتوي على ميتفورمين، فتأكد أن المريض لا يأخذ جلوكوفاج أيضًا. 60 قرصًا تحتاج عبوتين.'),
    I('zyl100', 'Zyloric 100', '1 tab od p.c. x 30/7', { d: 't1', f: 'od', w: 'pc', n: 30 }, ['Zyrtec', 'Xithrone', 'Lanoxin'], ['100 mg', '300 mg', '10 mg'],
      'Zyloric is for gout and Zyrtec is for allergy.', 'زيلوريك للنقرس وزيرتك للحساسية.')] },
  { id: 'c10', lv: 2, who: 'man', name: ['Hatem U.', 'حاتم و.'], age: 33, dx: ['Neurology', 'مخ وأعصاب'], it: [
    I('depC', 'Depakine Chrono 500', '1 tab b.d. c. food x 30/7', { d: 't1', f: 'bid', w: 'food', n: 30 }, ['Diamicron MR', 'Tegretol CR', 'Eltroxin'], ['500 mg', '50 mg', '200 mg'],
      'Valproate is a high-alert medicine. Do not crush it or stop it suddenly. It can seriously harm an unborn baby.', 'الفالبروات دواء عالي الخطورة. لا يُطحن ولا يوقف فجأة، وقد يضر الجنين ضررًا شديدًا.')] },
  { id: 'c11', lv: 2, who: 'elder', name: ['Adel G.', 'عادل ج.'], age: 70, dx: ['Kidney clinic', 'عيادة كلى'], it: [
    I('jan50', 'Januvia 50 mg', '1 tab od x 28/7', { d: 't1', f: 'od', n: 28 }, ['Zyloric', 'Galvus Met', 'Lanoxin'], ['50 mg', '5 mg', '500 mg'],
      'The usual dose is 100 mg. 50 mg is used when kidney function is reduced, so do not swap strengths.', 'الجرعة المعتادة 100 مجم، وتُستخدم 50 مجم عند ضعف وظائف الكلى، فلا تبدّل التركيز.'),
    I('zyl100', 'Zyloric tab', '1 tab od p.c. x 30/7', { d: 't1', f: 'od', w: 'pc', n: 30 }, ['Zyrtec', 'Xithrone', 'Lanoxin'], ['100 mg', '300 mg'],
      'No strength was written, and the dose depends on kidney function. Call the doctor.', 'لم يُكتب التركيز، والجرعة تعتمد على وظائف الكلى. اتصل بالطبيب.', { call: 1 })] },
  { id: 'c12', lv: 2, who: 'elder', name: ['Wadie S.', 'وديع س.'], age: 72, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('mar5', 'Marevan 5.0 mg', '1 tab od nocte x 30/7, INR', { d: 't1', f: 'od', w: 'eve', n: 30 }, ['Amaryl', 'Norvasc', 'Aspocid'], ['5 mg', '3 mg', '1 mg'],
      'The trailing zero in 5.0 is unsafe writing. Marevan has 1, 3 and 5 mg tablets, so show him the tablet and confirm his usual dose.', 'الصفر في 5.0 كتابة غير آمنة. ماريفان له أقراص 1 و3 و5 مجم، فأره القرص وتأكد من جرعته المعتادة.'),
    I('cor25', 'Concor Cor 2.5', '1 tab od mane x 30/7', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Concor', 'Concor Plus', 'Controloc'], ['2.5 mg', '25 mg', '5 mg'],
      'Low-dose bisoprolol is often used in heart failure and raised slowly by the doctor.', 'البيسوبرولول بجرعة صغيرة يُستخدم كثيرًا في ضعف القلب ويزيده الطبيب تدريجيًا.')] },
  { id: 'c13', lv: 2, who: 'woman', name: ['Raafa N.', 'رأفة ن.'], age: 61, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('exf10', 'Exforge tab', '1 tab od mane x 28/7', { d: 't1', f: 'od', w: 'am', n: 28 }, ['Norvasc', 'Eltroxin', 'Concor Plus'], ['5/160 mg', '10/160 mg'],
      'Exforge comes in more than one strength and none is written. Call the doctor instead of choosing one.', 'إكسفورج له أكثر من تركيز ولم يُكتب أي منها. اتصل بالطبيب ولا تختر من نفسك.', { call: 1 })] },
  { id: 'c14', lv: 2, who: 'man', name: ['Yehia M.', 'يحيى م.'], age: 56, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('glu', 'Glucophage 1 g', '1 tab b.d. c. food x 30/7', { d: 't1', f: 'bid', w: 'food', n: 30 }, ['Glucophage XR', 'Galvus Met', 'Lactulose HEK'], ['1000 mg', '500 mg', '100 mg'],
      'Twice a day fits the plain tablet. Ask about kidney disease, and check that he does not also take Galvus Met.', 'مرتان يوميًا تناسب القرص العادي. اسأل عن أمراض الكلى وتأكد أنه لا يتناول جالفس ميت أيضًا.'),
    I('cres', 'Crestor 10', '1 tab od nocte x 28/7', { d: 't1', f: 'od', w: 'eve', n: 28 }, ['Concor', 'Lipitor', 'Zyrtec'], ['10 mg', '1 mg', '20 mg'],
      'In fast writing, Crestor and Concor look alike. The night dose is a clue, but always confirm the diagnosis.', 'في الكتابة السريعة يتشابه كريستور وكونكور. جرعة الليل تساعد، لكن تأكد دائمًا من التشخيص.')] },
  { id: 'c15', lv: 2, who: 'young', name: ['Yasmin P.', 'ياسمين ب.'], age: 29, dx: ['Neurology', 'مخ وأعصاب'], it: [
    I('teg', 'Tegretol 200', '1 tab t.d.s. p.c. x 30/7', { d: 't1', f: 'tid', w: 'pc', n: 30 }, ['Tegretol CR', 'Telfast', 'Lactulose HEK'], ['200 mg', '20 mg', '400 mg'],
      'Three times a day fits plain Tegretol, not CR. It can make contraceptive pills fail, so ask her to talk to the doctor. 90 tablets need 3 packs.', '3 مرات يوميًا تناسب تجريتول العادي وليس CR. قد يُفشل حبوب منع الحمل، فاطلب منها مراجعة الطبيب. 90 قرصًا تحتاج 3 عبوات.')] },
  { id: 'c16', lv: 2, who: 'man', name: ['Nader C.', 'نادر س.'], age: 48, dx: ['Chest diseases', 'أمراض صدر'], it: [
    I('vent', 'Ventolin 100 \u00b5g', '2 puffs q.i.d. p.r.n. x 14/7', { d: 'p2', f: 'qid', w: 'prn', n: 14 }, ['Voltaren', 'Eltroxin', 'Otrivin Adult'], ['100 mcg', '100 mg', '10 mcg'],
      'The \u00b5g sign means micrograms. In a severe attack, 10 puffs with no relief means he needs an ambulance.', 'علامة \u00b5g تعني ميكروجرام. في الأزمة الشديدة، إذا لم يتحسن بعد 10 بخات يحتاج الإسعاف.'),
    I('supr', 'Suprax 400', '1 cap od x 5/7', { d: 'c1', f: 'od', n: 5 }, ['Singulair', 'Xithrone', 'Lasix'], ['400 mg', '40 mg', '200 mg'],
      'x 5/7 means for 5 days, not 5 capsules a day. Suprax and Singulair can look alike in a chest clinic prescription.', '5/7 تعني لمدة 5 أيام وليس 5 كبسولات يوميًا. سوبراكس وسينجولير قد يتشابهان في روشتة الصدر.')] },
  { id: 'c17', lv: 2, who: 'mother', kid: 'boy', name: ['Seif H. (27 kg)', 'سيف ح. (27 كجم)'], age: 9, dx: ['Paediatrics', 'أطفال'], it: [
    I('cetS', 'Cetal susp 250/5', '7.5 ml q6h p.r.n. x 3/7', { d: 'm75', f: 'qid', w: 'prn', n: 3 }, ['Controloc', 'Zyrtec', 'Concor'], ['250 mg/5 ml', '100 mg/ml', '25 mg/5 ml'],
      'Watch the decimal point: 7.5 ml, not 75. 90 ml need 2 bottles, and no more than 4 doses in 24 hours.', 'انتبه للعلامة العشرية: 7.5 مل وليس 75. 90 مل تحتاج زجاجتين، وبحد أقصى 4 جرعات في 24 ساعة.')] },
  { id: 'c18', lv: 2, who: 'elder', name: ['Anwar I.', 'أنور إ.'], age: 75, dx: ['Cardiology', 'قلب وأوعية دموية'], it: [
    I('lasix', 'Lasix 40 mg', '1/2 tab od mane x 30/7', { d: 'h1', f: 'od', w: 'am', n: 30 }, ['Lasilactone', 'Lanoxin', 'Plavix'], ['40 mg', '20 mg', '4 mg'],
      'Half a tablet is 20 mg. 30 halves are 15 tablets, so one pack is enough. A quick 1/2 can be read as 1 or 2 tablets.', 'نصف قرص يساوي 20 مجم. 30 نصفًا تساوي 15 قرصًا، فتكفي عبوة واحدة. قد تُقرأ 1/2 المكتوبة بسرعة قرصًا أو قرصين.'),
    I('cor5', 'Concor 5', '1 tab od mane x 30/7', { d: 't1', f: 'od', w: 'am', n: 30 }, ['Controloc', 'Concor Plus', 'Concor Cor'], ['5 mg', '50 mg', '2.5 mg'],
      'Only "Concor 5" is written. Concor Cor is the 2.5 mg tablet and Concor Plus has a diuretic.', 'المكتوب "كونكور 5" فقط. كونكور كور هو قرص 2.5 مجم وكونكور بلس به مدر للبول.')] },
  { id: 'c19', lv: 2, who: 'man', name: ['Sameh O.', 'سامح ع.'], age: 53, dx: ['Diabetes clinic', 'عيادة سكر'], it: [
    I('dia60', 'Diamicron MR', '1 tab od c. bkfst x 30/7', { d: 't1', f: 'od', w: 'bf', n: 30 }, ['Depakine Chrono', 'Amaryl', 'Januvia'], ['30 mg', '60 mg'],
      'The 30 mg and 60 mg tablets both exist, and too much can cause low blood sugar. Call the doctor.', 'يوجد قرص 30 وقرص 60 مجم، والجرعة الزائدة قد تسبب هبوط السكر. اتصل بالطبيب.', { call: 1 }),
    I('norv', 'Norvasc 5 mg', '1 tab od x 30/7', { d: 't1', f: 'od', n: 30 }, ['Lanoxin', 'Marevan', 'Januvia'], ['5 mg', '50 mg', '10 mg'],
      'od on its own means once a day at any fixed time.', 'od وحدها تعني مرة يوميًا في أي وقت ثابت.')] },
  { id: 'c20', lv: 2, who: 'elder', name: ['Naguib K.', 'نجيب ك.'], age: 65, dx: ['Internal medicine', 'باطنة'], it: [
    I('zyl300', 'Zyloric 300', '1 tab od p.c. x 90/7', { d: 't1', f: 'od', w: 'pc', n: 90 }, ['Zyrtec', 'Xithrone', 'Lanoxin'], ['300 mg', '100 mg', '30 mg'],
      '90 days need 3 packs of 30. If he also takes warfarin or azathioprine, call the doctor before you dispense.', '90 يومًا تحتاج 3 عبوات × 30. إذا كان يتناول الوارفارين أو الآزاثيوبرين فاتصل بالطبيب قبل الصرف.'),
    I('lipi', 'Lipitor 20', '1 tab od x 84/7', { d: 't1', f: 'od', n: 84 }, ['Lasix', 'Crestor', 'Lanoxin'], ['20 mg', '10 mg', '200 mg'],
      '84 days are 12 weeks, which is 3 packs of 28.', '84 يومًا تساوي 12 أسبوعًا أي 3 عبوات × 28.')] },
  { id: 'c21', lv: 2, who: 'man', name: ['Fares Q.', 'فارس ق.'], age: 42, dx: ['Orthopaedics', 'عظام'], it: [
    I('volt', 'Voltaren 75 amp', '1 amp IM od x 2/7', { d: 'i1', f: 'od', n: 2 }, ['Ventolin Evohaler', 'Cataflam', 'Voltaren Emulgel'], ['75 mg/3 ml', '75 mg', '25 mg/3 ml'],
      '2/7 means 2 days, the longest time for this injection. Ask about asthma, ulcers, heart disease and other pain tablets.', '2/7 تعني يومين، وهي أقصى مدة لهذه الحقن. اسأل عن الربو والقرحة وأمراض القلب والمسكنات الأخرى.')] },
];

// OTC patients: no prescription. Sources: NHS condition and medicine pages, EDA non-prescription list (2026).
// a = answers to QS in order, must = questions that change the decision, ok = suitable products or refer = 'gp' | 'er'
export const QS = [
  ['Who is it for, and how old?', 'الدواء لمين وعمره كام؟'], ['What other symptoms are there?', 'فيه أعراض تانية إيه؟'], ['How long has this been going on?', 'من إمتى الشكوى دي؟'],
  ['Any fever, blood, weight loss or severe pain?', 'فيه حرارة أو دم أو نقص وزن أو ألم شديد؟'], ['What have you tried already?', 'جربت إيه لحد دلوقتي؟'],
  ['Do you take any other medicines?', 'بتاخد أدوية تانية؟'], ['Any long-term illness, allergy or pregnancy?', 'فيه مرض مزمن أو حساسية أو حمل؟'],
];
export const OTC = [
  { id: 'o1', lv: 1, who: 'young', name: ['Nour H.', 'نور هـ.'], age: 27, say: ['I keep sneezing, and my nose and eyes are itchy.', 'بعطس كتير ومناخيري وعينيا بتاكلني.'],
    a: [['For me. I am 27.', 'ليا أنا، عندي 27 سنة.'], ['Clear runny nose and watery eyes.', 'رشح شفاف ودموع في العين.'], ['Two weeks. It comes every spring.', 'أسبوعين، وبتيجي كل ربيع.'], ['No, nothing like that.', 'لا، مفيش.'], ['Nothing yet.', 'لسه ماجربتش حاجة.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No, and I am not pregnant.', 'لا، ومش حامل.']],
    must: [1, 2, 6], ok: ['zyrt', 'tel120'], adv: [['Take one tablet once a day. See a doctor if it does not help or you are not sure of the cause.', 'قرص واحد مرة يوميًا. راجع الطبيب إذا لم يتحسن أو كان السبب غير واضح.'], ['Take one tablet each time you sneeze.', 'قرص مع كل نوبة عطس.'], ['Take it with an antibiotic for a week.', 'يؤخذ مع مضاد حيوي لمدة أسبوع.']],
    t: ['Itchy eyes, clear discharge and a yearly pattern point to allergic rhinitis. An oral antihistamine is suitable. Cetirizine may cause drowsiness, so ask about driving.', 'حكة العين والرشح الشفاف والتكرار السنوي تشير إلى حساسية الأنف، ويناسبها مضاد هيستامين بالفم. السيتريزين قد يسبب النعاس، فاسأل عن القيادة.'], no: { tel180: ['The 120 mg strength is the one used for allergic rhinitis.', 'تركيز 120 مجم هو المستخدم لحساسية الأنف.'], otrA: ['A decongestant drop only helps a blocked nose for a few days. It does not treat the itching.', 'نقط الاحتقان تفيد انسداد الأنف لأيام قليلة فقط ولا تعالج الحكة.'] } },
  { id: 'o2', lv: 1, who: 'man', name: ['Karim T.', 'كريم ت.'], age: 36, say: ['I get a burning feeling in my chest after heavy meals.', 'بحس بحرقان في صدري بعد الأكل التقيل.'],
    a: [['For me. I am 36.', 'ليا أنا، عندي 36 سنة.'], ['A sour taste sometimes. It does not come with walking.', 'طعم حامض أحيانًا، ومش بيجي مع المشي.'], ['A few times over the last week.', 'كام مرة في الأسبوع الأخير.'], ['No. Swallowing is fine too.', 'لا، والبلع كمان تمام.'], ['Only cold milk.', 'لبن ساقع بس.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No, I am healthy.', 'لا، صحتي كويسة.']],
    must: [1, 2, 3], ok: ['gavi', 'maal', 'con20'], adv: [['Eat smaller meals and nothing within 3 to 4 hours of bedtime. See a doctor if it comes most days or swallowing becomes hard.', 'قلل حجم الوجبات ولا تأكل قبل النوم بـ3 إلى 4 ساعات. راجع الطبيب إذا تكرر معظم الأيام أو صعب البلع.'], ['Lie down straight after eating.', 'استلقِ مباشرة بعد الأكل.'], ['Keep taking it every day for months.', 'استمر عليه يوميًا لعدة شهور.']],
    t: ['Occasional heartburn after meals with no warning signs can be treated in the pharmacy. Alginates and antacids work best with or soon after food.', 'الحموضة العارضة بعد الأكل دون علامات خطر يمكن علاجها في الصيدلية. الألجينات ومضادات الحموضة أفضل مع الأكل أو بعده مباشرة.'], no: { bruf: ['Ibuprofen can make heartburn worse.', 'الإيبوبروفين قد يزيد الحموضة.'], busc: ['Buscopan is for cramps, not for acid.', 'بسكوبان للمغص وليس للحموضة.'] } },
  { id: 'o3', lv: 1, who: 'mother', name: ['Baby Omar', 'الرضيع عمر'], age: 0, say: ['My baby\u2019s nose is blocked. Can I have some drops?', 'مناخير ابني مسدودة. ممكن نقط؟'],
    a: [['My baby son. He is 5 months old.', 'ابني الصغير، عنده 5 شهور.'], ['Just a blocked nose. He feeds and breathes normally.', 'مناخيره مسدودة بس، وبيرضع ويتنفس عادي.'], ['Since yesterday.', 'من امبارح.'], ['No fever, and he is playing.', 'مفيش حرارة وبيلعب.'], ['Nothing yet.', 'لسه ماجربتش حاجة.'], ['No medicines.', 'مفيش أدوية.'], ['No, he was born on time and is healthy.', 'لا، مولود في ميعاده وصحته كويسة.']],
    must: [0, 1, 3], ok: ['otrB'], adv: [['Use the saline drops before feeds. Get medical help if he feeds poorly, breathes with difficulty or has a fever.', 'استخدمي المحلول الملحي قبل الرضاعة. اطلبي الطبيب إذا قلت الرضاعة أو صعب التنفس أو ظهرت حرارة.'], ['Use the adult drops, but half the number.', 'استخدمي نقط الكبار بنصف العدد.'], ['Add a cold and flu tablet, crushed.', 'أضيفي قرص برد مطحون.']],
    t: ['Ask the age first. Saline is suitable for a baby. Decongestant drops are not for children under 6, and Otrivin 0.1% is for age 12 and over.', 'اسأل عن العمر أولًا. المحلول الملحي مناسب للرضيع. نقط الاحتقان لا تُستخدم تحت 6 سنوات، وأوتريفين 0.1% لعمر 12 سنة فأكثر.'], no: { otrA: ['Otrivin 0.1% is for age 12 and over. This could harm a baby.', 'أوتريفين 0.1% لعمر 12 سنة فأكثر وقد يضر الرضيع.'] } },
  { id: 'o4', lv: 1, who: 'woman', name: ['Azza N.', 'عزة ن.'], age: 45, say: ['I am constipated. What can I take?', 'عندي إمساك. آخد إيه؟'],
    a: [['For me. I am 45.', 'ليا أنا، عندي 45 سنة.'], ['Hard stools. No vomiting and no bad pain.', 'براز ناشف، من غير ترجيع ولا ألم شديد.'], ['About 5 days, since I travelled.', 'حوالي 5 أيام من ساعة ما سافرت.'], ['No blood and no weight loss.', 'مفيش دم ولا نقص وزن.'], ['More salad, but it did not help.', 'أكلت سلطة أكتر ومانفعش.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No, nothing.', 'لا، مفيش.']],
    must: [2, 3, 5], ok: ['lact'], adv: [['It may take 2 to 3 days to work. Drink plenty of water and add fibre slowly. See a doctor if it continues or there is blood.', 'قد يحتاج 2 إلى 3 أيام ليعمل. اشربي ماءً كثيرًا وزيدي الألياف تدريجيًا. راجعي الطبيب إذا استمر أو ظهر دم.'], ['It works within an hour, so double it if nothing happens.', 'يعمل خلال ساعة، فضاعفي الجرعة إن لم يحدث شيء.'], ['Drink less water while taking it.', 'قللي شرب الماء أثناء استخدامه.']],
    t: ['Short constipation after travel with no warning signs can be treated. Always ask about medicines such as opioids that can cause it.', 'الإمساك القصير بعد السفر دون علامات خطر يمكن علاجه. اسأل دائمًا عن أدوية قد تسببه مثل المسكنات الأفيونية.'], no: { busc: ['Buscopan can make constipation worse.', 'بسكوبان قد يزيد الإمساك.'], maal: ['An antacid does not treat constipation.', 'مضاد الحموضة لا يعالج الإمساك.'] } },
  { id: 'o5', lv: 1, who: 'mother', name: ['Yara B.', 'يارا ب.'], age: 7, say: ['My daughter has a fever. What can I give her?', 'بنتي سخنة. أديها إيه؟'],
    a: [['My daughter. She is 7 and weighs 22 kg.', 'بنتي، عندها 7 سنين ووزنها 22 كيلو.'], ['A mild sore throat. She is drinking and alert.', 'زورها واجعها شوية، وبتشرب ومركزة.'], ['Since last night.', 'من امبارح بالليل.'], ['38.5. No rash and no stiff neck.', '38.5، من غير طفح ولا تيبس في الرقبة.'], ['Nothing yet.', 'لسه ماجربتش حاجة.'], ['No medicines today.', 'ماخدتش أدوية النهارده.'], ['No illness and no allergy.', 'مفيش مرض ولا حساسية.']],
    must: [0, 3, 5], ok: ['cetS'], adv: [['Give 5 ml up to 4 times a day, at least 4 hours apart. See a doctor if fever lasts 5 days or she gets worse.', 'أعطيها 5 مل حتى 4 مرات يوميًا بفاصل 4 ساعات على الأقل. راجعي الطبيب إذا استمرت الحرارة 5 أيام أو ساءت حالتها.'], ['Give 10 ml every 2 hours until the fever goes.', 'أعطيها 10 مل كل ساعتين حتى تنزل الحرارة.'], ['Give it with aspirin to work faster.', 'أعطيها معه أسبرين ليعمل أسرع.']],
    t: ['At 6 to 7 years the usual paracetamol dose is 250 mg, which is 5 ml of the 250 mg/5 ml suspension. Never give aspirin to a child under 16.', 'في عمر 6 إلى 7 سنوات الجرعة المعتادة من الباراسيتامول 250 مجم أي 5 مل من معلق 250 مجم/5 مل. لا يُعطى الأسبرين لطفل أقل من 16 سنة.'], no: { aspo: ['Aspirin must not be given to children under 16.', 'لا يُعطى الأسبرين للأطفال أقل من 16 سنة.'], cetD: ['The drops are made for babies. The suspension is easier to measure at this age.', 'النقط مخصصة للرضع، والمعلق أسهل في القياس لهذا العمر.'], bruf: ['A 400 mg tablet is too strong for a 7-year-old.', 'قرص 400 مجم جرعة كبيرة على طفل عمره 7 سنوات.'], panA: ['500 mg tablets are for age 10 and over.', 'أقراص 500 مجم لعمر 10 سنوات فأكثر.'] } },
  { id: 'o6', lv: 1, who: 'man', name: ['Tamer E.', 'تامر إ.'], age: 30, say: ['I pulled a muscle in my shoulder at the gym.', 'شديت عضلة في كتفي في الجيم.'],
    a: [['For me. I am 30.', 'ليا أنا، عندي 30 سنة.'], ['It is sore when I lift my arm. No swelling.', 'بيوجعني لما أرفع دراعي، من غير ورم.'], ['Since yesterday.', 'من امبارح.'], ['No, and I can move it normally.', 'لا، وبحركه عادي.'], ['Ice, and it helped a little.', 'تلج وريحني شوية.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No stomach ulcer, asthma or allergy.', 'مفيش قرحة ولا ربو ولا حساسية.']],
    must: [1, 5, 6], ok: ['volG', 'panA', 'bruf'], adv: [['Rest it, and use the product as the leaflet says for a few days. See a doctor if you cannot move the arm or it is not improving.', 'أرح الكتف واستخدم المنتج حسب النشرة لأيام قليلة. راجع الطبيب إذا لم تستطع تحريك ذراعك أو لم تتحسن.'], ['Use the gel, Brufen and Cataflam together.', 'استخدم الجل وبروفين وكتافلام معًا.'], ['Keep lifting weights through the pain.', 'استمر في رفع الأوزان رغم الألم.']],
    t: ['A mild strain can be treated in the pharmacy. Before any NSAID, even a gel, ask about ulcers, asthma, allergy and blood thinners. Do not combine two NSAIDs.', 'الشد البسيط يمكن علاجه في الصيدلية. قبل أي مضاد التهاب، حتى الجل، اسأل عن القرحة والربو والحساسية وأدوية السيولة. لا تجمع بين نوعين.'], no: { volt: ['Injections need a prescription.', 'الحقن تحتاج روشتة.'], busc: ['Buscopan is for cramps in the gut, not for muscle strain.', 'بسكوبان لمغص البطن وليس لشد العضلات.'] } },
  { id: 'x1', lv: 2, who: 'man', name: ['Fouad M.', 'فؤاد م.'], age: 58, say: ['Give me something strong for acidity, please.', 'عايز حاجة قوية للحموضة لو سمحت.'],
    a: [['For me. I am 58.', 'ليا أنا، عندي 58 سنة.'], ['Food sometimes gets stuck when I swallow.', 'الأكل ساعات بيقف في زوري وأنا ببلع.'], ['Nearly two months, most days.', 'حوالي شهرين، ومعظم الأيام.'], ['I have lost about 6 kilos without trying.', 'خسيت حوالي 6 كيلو من غير رجيم.'], ['Antacids. They help for an hour.', 'مضاد حموضة، وبيريحني ساعة بس.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No.', 'لا.']],
    must: [1, 2, 3], refer: 'gp', t: ['Difficulty swallowing and unexplained weight loss are warning signs. An antacid could hide them and delay the diagnosis.', 'صعوبة البلع ونقص الوزن غير المبرر علامات خطر. مضاد الحموضة قد يخفيها ويؤخر التشخيص.'] },
  { id: 'x2', lv: 2, who: 'elder', name: ['Mahmoud A.', 'محمود أ.'], age: 70, say: ['My knee hurts. Can I have Brufen?', 'ركبتي بتوجعني. ممكن بروفين؟'],
    a: [['For me. I am 70.', 'ليا أنا، عندي 70 سنة.'], ['Ache when I climb stairs. No swelling or redness.', 'وجع مع طلوع السلم، من غير ورم ولا احمرار.'], ['On and off for a week.', 'بيروح وييجي من أسبوع.'], ['No fever, and I did not fall.', 'مفيش حرارة ومأوقعتش.'], ['Warm compresses.', 'كمادات دافية.'], ['Marevan 3 mg every evening.', 'ماريفان 3 مجم كل يوم بالليل.'], ['An irregular heartbeat.', 'عندي عدم انتظام في ضربات القلب.']],
    must: [5, 6, 3], ok: ['panA'], adv: [['Use the lowest dose that helps. Ask for advice after 3 to 4 days, because regular use can raise the INR.', 'استخدم أقل جرعة تفيدك. استشر بعد 3 إلى 4 أيام لأن الاستخدام المنتظم قد يرفع INR.'], ['Add Brufen if the pain continues.', 'أضف بروفين إذا استمر الألم.'], ['Stop Marevan while you take it.', 'أوقف ماريفان أثناء استخدامه.']],
    t: ['Ibuprofen and aspirin increase bleeding with warfarin. Paracetamol is preferred, at the lowest dose for a short time.', 'الإيبوبروفين والأسبرين يزيدان النزيف مع الوارفارين. يُفضل الباراسيتامول بأقل جرعة ولفترة قصيرة.'], no: { bruf: ['Ibuprofen with warfarin can cause serious bleeding.', 'الإيبوبروفين مع الوارفارين قد يسبب نزيفًا خطيرًا.'], volG: ['Diclofenac gel is still an NSAID. With warfarin, ask the doctor first.', 'جل الديكلوفيناك من مضادات الالتهاب أيضًا. مع الوارفارين يُسأل الطبيب أولًا.'], aspo: ['Aspirin with warfarin can cause serious bleeding.', 'الأسبرين مع الوارفارين قد يسبب نزيفًا خطيرًا.'], panE: ['The added caffeine is not needed. Plain paracetamol is the simpler choice.', 'الكافيين المضاف غير ضروري، والباراسيتامول وحده أبسط.'] } },
  { id: 'x3', lv: 2, who: 'man', name: ['Samir D.', 'سمير د.'], age: 33, say: ['I need Antinal for diarrhoea.', 'عايز أنتينال للإسهال.'],
    a: [['For me. I am 33.', 'ليا أنا، عندي 33 سنة.'], ['Bad cramps, and I feel weak.', 'مغص شديد وحاسس بهبوط.'], ['Three days.', 'تلات أيام.'], ['There is blood in it, and my fever is 39.', 'فيه دم، وحرارتي 39.'], ['Only tea.', 'شاي بس.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No.', 'لا.']],
    must: [2, 3, 1], refer: 'gp', also: 'er', t: ['Blood in diarrhoea with a high fever needs a doctor the same day. Tell him to keep drinking fluids on the way.', 'الدم مع الإسهال وارتفاع الحرارة يحتاج طبيبًا في نفس اليوم. انصحه بالاستمرار في شرب السوائل.'] },
  { id: 'x4', lv: 2, who: 'woman', name: ['Safaa K.', 'صفاء ك.'], age: 54, say: ['I have a cold. Give me a strong cold tablet.', 'عندي برد. عايزة أقراص برد قوية.'],
    a: [['For me. I am 54.', 'ليا أنا، عندي 54 سنة.'], ['Headache, body aches and a runny nose.', 'صداع وتكسير في الجسم ورشح.'], ['Since yesterday.', 'من امبارح.'], ['No high fever, and my breathing is fine.', 'مفيش حرارة عالية ونفسي كويس.'], ['Hot lemon.', 'ليمون سخن.'], ['Concor 5 mg and Norvasc 5 mg.', 'كونكور 5 مجم ونورفاسك 5 مجم.'], ['High blood pressure.', 'عندي ضغط عالي.']],
    must: [5, 6, 1], ok: ['panA'], adv: [['Rest and drink fluids. Do not add another product with paracetamol or a decongestant.', 'ارتاحي واشربي سوائل. لا تضيفي منتجًا آخر به باراسيتامول أو مزيل احتقان.'], ['Skip the blood pressure tablets until the cold ends.', 'أوقفي أدوية الضغط حتى ينتهي البرد.'], ['Take it with a second cold product.', 'خذيه مع منتج برد ثانٍ.']],
    t: ['Many cold tablets contain a decongestant such as phenylephrine or pseudoephedrine, which can raise blood pressure. Plain paracetamol treats the headache and aches.', 'كثير من أقراص البرد يحتوي على مزيل احتقان مثل فينيل إفرين أو سودوإيفيدرين وقد يرفع الضغط. الباراسيتامول وحده يعالج الصداع والتكسير.'], no: { panC: ['It contains phenylephrine, a decongestant to avoid with high blood pressure.', 'يحتوي على فينيل إفرين، وهو مزيل احتقان يُتجنب مع ارتفاع الضغط.'], otrA: ['A decongestant is a poor choice with high blood pressure, and it does not treat the aches.', 'مزيل الاحتقان غير مناسب مع ارتفاع الضغط ولا يعالج التكسير.'], bruf: ['Ibuprofen can raise blood pressure.', 'الإيبوبروفين قد يرفع ضغط الدم.'], panE: ['The added caffeine is not needed. Plain paracetamol is the simpler choice.', 'الكافيين المضاف غير ضروري، والباراسيتامول وحده أبسط.'] } },
  { id: 'x5', lv: 2, who: 'young', name: ['Reem S.', 'ريم س.'], age: 24, say: ['I have had watery diarrhoea since this morning.', 'عندي إسهال زي المية من الصبح.'],
    a: [['For me. I am 24.', 'ليا أنا، عندي 24 سنة.'], ['Mild cramps. I am thirsty but I can drink.', 'مغص خفيف، وعطشانة بس بقدر أشرب.'], ['Since this morning, 5 times.', 'من الصبح، 5 مرات.'], ['No blood and no fever.', 'مفيش دم ولا حرارة.'], ['Nothing yet.', 'لسه ماجربتش حاجة.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No, and I am not pregnant.', 'لا، ومش حامل.']],
    must: [1, 2, 3], ok: ['hydS'], adv: [['Mix each sachet with the amount of water on the pack and sip it often. See a doctor for blood, fever or if it lasts 7 days.', 'ذوّبي كل كيس في كمية الماء المكتوبة على العبوة واشربيه على مرات. راجعي الطبيب عند وجود دم أو حرارة أو إذا استمر 7 أيام.'], ['Mix two sachets in half the water to make it stronger.', 'ذوّبي كيسين في نصف كمية الماء ليكون أقوى.'], ['Stop all fluids until it ends.', 'امتنعي عن السوائل حتى يتوقف.']],
    t: ['Preventing dehydration comes first. Most short watery diarrhoea does not need an antibiotic or Flagyl.', 'منع الجفاف هو الأهم. معظم حالات الإسهال المائي القصير لا تحتاج مضادًا حيويًا أو فلاجيل.'], no: { flag: ['Flagyl needs a prescription and is not for simple watery diarrhoea.', 'فلاجيل يحتاج روشتة ولا يُستخدم للإسهال المائي البسيط.'], anti: ['Antinal is not on the non-prescription list we used, and fluids matter more here.', 'أنتينال ليس في قائمة الأدوية اللاوصفية التي استخدمناها، والسوائل أهم هنا.'] } },
  { id: 'x6', lv: 2, who: 'mother', name: ['Baby Malak', 'الرضيعة ملك'], age: 0, say: ['My baby is hot. Can I have Cetal drops?', 'بنتي سخنة. ممكن سيتال نقط؟'],
    a: [['My baby girl. She is 7 weeks old.', 'بنتي الرضيعة، عندها 7 أسابيع.'], ['She is feeding less and sleeping more.', 'رضاعتها قلت وبتنام أكتر.'], ['Since this morning.', 'من الصبح.'], ['I measured 38.4.', 'قستها 38.4.'], ['I took off her blanket.', 'شلت البطانية.'], ['No medicines.', 'مفيش أدوية.'], ['No, she was born on time.', 'لا، مولودة في ميعادها.']],
    must: [0, 1, 3], refer: 'gp', also: 'er', t: ['A baby under 3 months with 38\u00b0C or more needs urgent medical assessment. Do not cover the fever with drops first.', 'أي رضيع أقل من 3 شهور وحرارته 38 أو أكثر يحتاج تقييمًا طبيًا عاجلًا. لا تُخفِ الحرارة بالنقط أولًا.'] },
  { id: 'x7', lv: 2, who: 'elder', name: ['Hussein L.', 'حسين ل.'], age: 64, say: ['I have bad heartburn. Quick, an antacid please.', 'عندي حموضة جامدة. بسرعة مضاد حموضة لو سمحت.'],
    a: [['For me. I am 64.', 'ليا أنا، عندي 64 سنة.'], ['Pressure in my chest and left arm, and I am sweating.', 'ضغط على صدري ودراعي الشمال وبعرق.'], ['Half an hour, and it is not easing.', 'نص ساعة ومش بيهدى.'], ['The pain is severe.', 'الألم شديد.'], ['I sat down. It did not help.', 'قعدت ومفيش فايدة.'], ['Diamicron and Lipitor.', 'دياميكرون وليبيتور.'], ['Diabetes and high cholesterol.', 'سكر وكوليسترول عالي.']],
    must: [1, 2], refer: 'er', t: ['Chest pressure spreading to the arm with sweating may be a heart attack. Call an ambulance (123 in Egypt), and do not send him home with an antacid.', 'ضغط الصدر الممتد للذراع مع العرق قد يكون أزمة قلبية. اطلب الإسعاف (123) ولا ترسله للبيت بمضاد حموضة.'] },
  { id: 'o7', lv: 1, who: 'young', name: ['Dalia M.', 'داليا م.'], age: 26, say: ['I have period cramps. What can I take?', 'عندي مغص الدورة. آخد إيه؟'],
    a: [['For me. I am 26.', 'ليا أنا، عندي 26 سنة.'], ['Cramps low in my tummy, like every month.', 'مغص تحت البطن زي كل شهر.'], ['Since this morning, with my period.', 'من الصبح مع الدورة.'], ['No, it is my usual pain and bleeding.', 'لا، نفس الألم والنزول المعتاد.'], ['A hot water bottle. It helped a bit.', 'قربة مية سخنة وريحتني شوية.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No ulcer, no asthma, no allergy, and I am not pregnant.', 'مفيش قرحة ولا ربو ولا حساسية، ومش حامل.']],
    must: [1, 3, 6], ok: ['bruf', 'panA'], adv: [['Take it as the pack says while the pain lasts, and keep using heat. See a doctor if periods get more painful or heavier.', 'خذيه حسب العبوة أثناء الألم مع الاستمرار على الدفا. راجعي الطبيب إذا زاد ألم الدورة أو غزارتها.'], ['Take it every day of the month to prevent the pain.', 'خذيه كل أيام الشهر لمنع الألم.'], ['Take it with Cataflam to work faster.', 'خذيه مع كتافلام ليعمل أسرع.']],
    t: ['Usual period pain with no warning signs can be treated in the pharmacy. Before ibuprofen, ask about ulcers, asthma and pregnancy.', 'ألم الدورة المعتاد دون علامات خطر يمكن علاجه في الصيدلية. قبل الإيبوبروفين اسأل عن القرحة والربو والحمل.'], no: { volt: ['Injections need a prescription.', 'الحقن تحتاج روشتة.'], gavi: ['Gaviscon is for acid, not for period pain.', 'جافيسكون للحموضة وليس لألم الدورة.'] } },
  { id: 'o8', lv: 1, who: 'man', name: ['Ayman S.', 'أيمن س.'], age: 29, say: ['I have a headache after a long day at work.', 'عندي صداع بعد يوم شغل طويل.'],
    a: [['For me. I am 29.', 'ليا أنا، عندي 29 سنة.'], ['A tight band around my head. No vomiting, and I see normally.', 'زي حزام على دماغي، من غير ترجيع ونظري عادي.'], ['Since the afternoon. It came on slowly.', 'من العصر، وجه بالتدريج.'], ['No fever, and I did not hit my head.', 'مفيش حرارة ومخبطتش دماغي.'], ['Nothing yet.', 'لسه ماجربتش حاجة.'], ['None. I only take a painkiller once a month.', 'لا، وباخد مسكن مرة في الشهر بس.'], ['No illness and no allergy.', 'مفيش مرض ولا حساسية.']],
    must: [1, 2, 3], ok: ['panA', 'panE', 'bruf'], adv: [['Take it as the pack says, rest and drink water. See a doctor if headaches keep coming back or get worse.', 'خذه حسب العبوة مع الراحة وشرب الماء. راجع الطبيب إذا تكرر الصداع أو زاد.'], ['Take it every day so the headache does not return.', 'خذه كل يوم حتى لا يرجع الصداع.'], ['Take Panadol Advance and Panadol Extra together.', 'خذ بانادول أدفانس وبانادول إكسترا معًا.']],
    t: ['A slow, band-like headache with no warning signs is likely a tension headache. Asking how it started helps you spot the dangerous ones.', 'الصداع التدريجي الضاغط دون علامات خطر غالبًا صداع توتر. السؤال عن بدايته يساعدك على اكتشاف الحالات الخطرة.'], no: { aspo: ['Aspocid 75 mg is a low dose to prevent clots, not a painkiller.', 'أسبوسيد 75 مجم جرعة صغيرة لمنع الجلطات وليس مسكنًا.'], panC: ['He has no cold, so the decongestant is not needed.', 'ليس عنده برد، فلا حاجة لمزيل الاحتقان.'] } },
  { id: 'o9', lv: 1, who: 'young', name: ['Rana K.', 'رنا ك.'], age: 27, say: ['My colon is cramping again. Something for the cramps, please.', 'القولون تاعبني تاني. عايزة حاجة للتقلصات.'],
    a: [['For me. I am 27.', 'ليا أنا، عندي 27 سنة.'], ['Cramps and bloating. My doctor told me it is irritable bowel.', 'تقلصات وانتفاخ، والدكتور قالي قولون عصبي.'], ['Two days. It is the same as before.', 'يومين، وزي كل مرة.'], ['No blood, no fever and no weight loss.', 'مفيش دم ولا حرارة ولا نقص وزن.'], ['Mint tea.', 'نعناع.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No glaucoma, no heart problem, and I am not pregnant.', 'مفيش جلوكوما ولا مشكلة في القلب، ومش حامل.']],
    must: [1, 3, 6], ok: ['busc'], adv: [['Swallow the tablet whole with water. See a doctor if it is not better in 2 weeks or the symptoms change.', 'ابلعي القرص كاملًا مع الماء. راجعي الطبيب إذا لم تتحسني خلال أسبوعين أو تغيرت الأعراض.'], ['Chew two tablets every hour until it stops.', 'امضغي قرصين كل ساعة حتى يتوقف.'], ['Take it all year without a break.', 'خذيه طوال السنة دون توقف.']],
    t: ['Known irritable bowel with the usual symptoms suits an antispasmodic. New bowel symptoms, blood or weight loss need a doctor.', 'القولون العصبي المشخص بأعراضه المعتادة يناسبه مضاد للتقلصات. الأعراض الجديدة أو الدم أو نقص الوزن تحتاج طبيبًا.'], no: { flag: ['Flagyl needs a prescription and does not treat irritable bowel.', 'فلاجيل يحتاج روشتة ولا يعالج القولون العصبي.'], bruf: ['Ibuprofen does not relax the bowel and can irritate the stomach.', 'الإيبوبروفين لا يرخي القولون وقد يهيج المعدة.'], lact: ['Lactulose can increase bloating.', 'اللاكتيولوز قد يزيد الانتفاخ.'] } },
  { id: 'o10', lv: 1, who: 'man', name: ['Mostafa G.', 'مصطفى ج.'], age: 34, say: ['I have itchy red bumps on my arms.', 'طلعلي حبوب حمرا بتاكلني في دراعي.'],
    a: [['For me. I am 34.', 'ليا أنا، عندي 34 سنة.'], ['Raised itchy patches that move around.', 'بقع بارزة بتاكل وبتتنقل من مكان لمكان.'], ['Since last night, after a seafood dinner.', 'من امبارح بالليل بعد عشا سمك.'], ['No swelling of my lips or tongue, and I breathe normally.', 'مفيش ورم في شفايفي أو لساني ونفسي عادي.'], ['A cold shower.', 'دش ساقع.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No long illness. It is the first time.', 'مفيش مرض مزمن، ودي أول مرة.']],
    must: [1, 3, 5], ok: ['zyrt', 'tel180'], adv: [['Take one tablet once a day and avoid that food. Call an ambulance if your lips or tongue swell or breathing is hard.', 'قرص واحد مرة يوميًا وتجنب هذا الطعام. اطلب الإسعاف إذا تورمت الشفاه أو اللسان أو صعب التنفس.'], ['Eat the same food again tonight to be sure.', 'كُل نفس الطعام الليلة للتأكد.'], ['Take four tablets at once.', 'خذ 4 أقراص مرة واحدة.']],
    t: ['Hives without swelling or breathing trouble suit a non-drowsy antihistamine. Fexofenadine 180 mg is the strength for hives.', 'الأرتيكاريا دون تورم أو صعوبة تنفس يناسبها مضاد هيستامين. فيكسوفينادين 180 مجم هو التركيز المخصص لها.'], no: { tel120: ['The 120 mg strength is for hay fever. Hives use 180 mg.', 'تركيز 120 مجم لحساسية الأنف، والأرتيكاريا تحتاج 180 مجم.'], volG: ['An anti-inflammatory gel does not treat hives.', 'الجل المضاد للالتهاب لا يعالج الأرتيكاريا.'] } },
  { id: 'o11', lv: 1, who: 'man', name: ['Ziad F.', 'زياد ف.'], age: 31, say: ['My nose is blocked and I cannot sleep.', 'مناخيري مسدودة ومش عارف أنام.'],
    a: [['For me. I am 31.', 'ليا أنا، عندي 31 سنة.'], ['Just a blocked nose from a cold.', 'مناخيري مسدودة بس من البرد.'], ['Two days.', 'يومين.'], ['No fever and no face pain.', 'مفيش حرارة ولا ألم في الوش.'], ['Steam.', 'بخار.'], ['No, and I have not used any nose drops.', 'لا، ومااستخدمتش أي نقط.'], ['No high blood pressure, no illness.', 'مفيش ضغط ولا أي مرض.']],
    must: [2, 4, 6], ok: ['otrA'], adv: [['Use it for 5 days at most. Longer use can make the blockage come back worse.', 'استخدمه 5 أيام بحد أقصى. الاستخدام الأطول قد يرجع الانسداد أسوأ.'], ['Use it every night for a month.', 'استخدمه كل ليلة لمدة شهر.'], ['Share the bottle with your family.', 'شارك الزجاجة مع عائلتك.']],
    t: ['A decongestant spray suits a short, simple blocked nose in an adult. The UK regulator has cut the limit from 7 days to 5, because longer use causes rebound blockage.', 'نقط الاحتقان تناسب انسداد الأنف البسيط القصير عند الكبار. خفضت الهيئة البريطانية الحد من 7 أيام إلى 5 لأن الاستخدام الأطول يسبب انسدادًا مرتدًا.'], no: { panC: ['He has no pain or fever, so he does not need paracetamol.', 'لا يوجد ألم أو حرارة، فلا يحتاج باراسيتامول.'], otrB: ['Saline is safe but may not be enough for an adult who cannot sleep.', 'المحلول الملحي آمن لكنه قد لا يكفي لبالغ لا يستطيع النوم.'] } },
  { id: 'o12', lv: 1, who: 'woman', name: ['Marwa A.', 'مروة أ.'], age: 33, say: ['I have heartburn, and I am pregnant.', 'عندي حموضة وأنا حامل.'],
    a: [['For me. I am 33.', 'ليا أنا، عندي 33 سنة.'], ['Burning after meals and when I lie down.', 'حرقان بعد الأكل ولما أنام.'], ['About a week.', 'حوالي أسبوع.'], ['No vomiting, no headache, no pain under my ribs.', 'مفيش ترجيع ولا صداع ولا ألم تحت الضلوع.'], ['Smaller meals.', 'قللت الأكل.'], ['Iron tablets.', 'أقراص حديد.'], ['I am 28 weeks pregnant. All my checks are normal.', 'حامل في الأسبوع 28 وكل المتابعات سليمة.']],
    must: [3, 5, 6], ok: ['gavi'], adv: [['Take it after meals and at bedtime. Keep it 2 hours away from your iron tablets.', 'خذيه بعد الأكل وقبل النوم، وافصليه ساعتين عن أقراص الحديد.'], ['Take it in the same glass as your iron.', 'خذيه مع الحديد في نفس الكوب.'], ['Stop your iron tablets until the baby comes.', 'أوقفي الحديد حتى الولادة.']],
    t: ['An alginate is a usual first choice in pregnancy. In later pregnancy, heartburn with headache or pain under the ribs can be pre-eclampsia, so always ask.', 'الألجينات من الاختيارات الأولى المعتادة أثناء الحمل. في آخر الحمل، الحموضة مع صداع أو ألم تحت الضلوع قد تكون تسمم حمل، فاسأل دائمًا.'], no: { bruf: ['Ibuprofen worsens heartburn and should be avoided in pregnancy.', 'الإيبوبروفين يزيد الحموضة ويُتجنب أثناء الحمل.'], con20: ['Try an alginate first. A stomach-acid blocker in pregnancy is for the doctor to decide.', 'ابدأ بالألجينات. أدوية تقليل الحمض أثناء الحمل قرار الطبيب.'], maal: ['Some antacids do not suit pregnancy. The alginate is the simpler choice.', 'بعض مضادات الحموضة لا تناسب الحمل، والألجينات أبسط.'] } },
  { id: 'o13', lv: 1, who: 'mother', kid: 'boy', name: ['Younis R.', 'يونس ر.'], age: 5, say: ['My son has diarrhoea. What should I give him?', 'ابني عنده إسهال. أديله إيه؟'],
    a: [['My son. He is 5.', 'ابني، عنده 5 سنين.'], ['Watery stools. He vomited once and he can drink.', 'إسهال مائي، ورجع مرة واحدة وبيشرب.'], ['Since this morning.', 'من الصبح.'], ['No blood and no fever. He passes urine normally and he plays.', 'مفيش دم ولا حرارة، وبيعمل حمام عادي وبيلعب.'], ['Rice and water.', 'رز ومية.'], ['No medicines.', 'مفيش أدوية.'], ['No, he is healthy.', 'لا، صحته كويسة.']],
    must: [0, 1, 3], ok: ['hydS'], adv: [['Mix each sachet with exactly the water on the pack and give small sips often. Get help for blood, dry mouth, little urine or if he cannot keep fluids down.', 'ذوّبي كل كيس في كمية الماء المكتوبة بالضبط وأعطيه رشفات صغيرة متكررة. اطلبي الطبيب عند وجود دم أو جفاف الفم أو قلة البول أو ترجيع السوائل.'], ['Mix it with cola instead of water.', 'ذوّبيه في كولا بدل الماء.'], ['Stop food and drink until tomorrow.', 'امنعي الأكل والشرب حتى الغد.']],
    t: ['Oral rehydration comes first in children. Do not give medicine to stop diarrhoea under 12, and look for dry mouth and little urine.', 'محلول الجفاف هو الأهم عند الأطفال. لا تُعطَ أدوية إيقاف الإسهال تحت 12 سنة، وانتبه لجفاف الفم وقلة البول.'], no: { anti: ['An antiseptic does not replace lost fluid, and it needs a doctor at this age.', 'المطهر المعوي لا يعوض السوائل، ويحتاج طبيبًا في هذا العمر.'], flag: ['Flagyl needs a prescription and is not for simple watery diarrhoea.', 'فلاجيل يحتاج روشتة ولا يُستخدم للإسهال المائي البسيط.'], busc: ['Buscopan does not treat diarrhoea in a small child.', 'بسكوبان لا يعالج الإسهال عند طفل صغير.'] } },
  { id: 'x8', lv: 2, who: 'man', name: ['Hisham N.', 'هشام ن.'], age: 47, say: ['Two strong painkillers for this headache, please.', 'مسكنين قويين للصداع ده لو سمحت.'],
    a: [['For me. I am 47.', 'ليا أنا، عندي 47 سنة.'], ['My neck is stiff and light hurts my eyes.', 'رقبتي ناشفة والنور بيوجع عينيا.'], ['An hour ago, suddenly, like a blow.', 'من ساعة، وجه فجأة زي الخبطة.'], ['It is the worst headache of my life.', 'أسوأ صداع في حياتي.'], ['One Panadol. Nothing changed.', 'بانادول واحد ومفيش فرق.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No.', 'لا.']],
    must: [1, 2, 3], refer: 'er', t: ['A sudden, extremely painful headache can be bleeding in the brain. He needs an ambulance now (123 in Egypt), not a painkiller.', 'الصداع المفاجئ شديد الألم قد يكون نزيفًا في المخ. يحتاج الإسعاف الآن (123) وليس مسكنًا.'] },
  { id: 'x9', lv: 2, who: 'woman', name: ['Naglaa T.', 'نجلاء ت.'], age: 43, say: ['Another box of Panadol Extra, please.', 'علبة بانادول إكسترا تاني لو سمحت.'],
    a: [['For me. I am 43.', 'ليا أنا، عندي 43 سنة.'], ['A dull headache nearly every morning.', 'صداع خفيف تقريبًا كل يوم الصبح.'], ['About five months, and it is getting more frequent.', 'حوالي 5 شهور وبيزيد.'], ['No fever, and my sight is normal.', 'مفيش حرارة ونظري عادي.'], ['Panadol Extra, 6 tablets most days.', 'بانادول إكسترا، 6 أقراص معظم الأيام.'], ['Nothing else.', 'مفيش غيره.'], ['No.', 'لا.']],
    must: [2, 4, 3], refer: 'gp', t: ['Painkillers on most days for 3 months or more can themselves cause headaches. She needs a doctor to confirm this and plan how to stop, not another box.', 'المسكنات معظم الأيام لمدة 3 شهور أو أكثر قد تسبب الصداع نفسه. تحتاج طبيبًا للتأكد ووضع خطة للإيقاف، وليس علبة أخرى.'] },
  { id: 'x10', lv: 2, who: 'young', name: ['Shahd E.', 'شهد إ.'], age: 22, say: ['Otrivin again, please. My nose never opens without it.', 'أوتريفين تاني لو سمحت. مناخيري مش بتفتح من غيره.'],
    a: [['For me. I am 22.', 'ليا أنا، عندي 22 سنة.'], ['Only a blocked nose, on both sides.', 'انسداد بس في الناحيتين.'], ['The cold ended, but the blockage has lasted a month.', 'البرد خلص بس الانسداد بقاله شهر.'], ['No fever, no bleeding and no face pain.', 'مفيش حرارة ولا نزيف ولا ألم في الوش.'], ['Otrivin five times a day for four weeks.', 'أوتريفين 5 مرات في اليوم من 4 أسابيع.'], ['No other medicines.', 'لا، مفيش أدوية.'], ['No.', 'لا.']],
    must: [2, 4, 3], ok: ['otrB'], adv: [['Stop Otrivin. The blockage may be worse for some days, and saline can help. See a doctor if it does not clear.', 'أوقفي أوتريفين. قد يزيد الانسداد لأيام والمحلول الملحي يساعد. راجعي الطبيب إذا لم يتحسن.'], ['Use Otrivin more often until it clears.', 'استخدمي أوتريفين أكثر حتى يتحسن.'], ['Add a cold tablet with a decongestant.', 'أضيفي قرص برد به مزيل احتقان.']],
    t: ['This is rebound blockage from too much decongestant. More of it keeps the problem going. Saline is safe for adults too.', 'هذا انسداد مرتد من كثرة مزيل الاحتقان، والمزيد منه يُبقي المشكلة. المحلول الملحي آمن للكبار أيضًا.'], no: { otrA: ['More decongestant is what keeps the nose blocked.', 'المزيد من مزيل الاحتقان هو سبب استمرار الانسداد.'], panC: ['It also contains a decongestant.', 'يحتوي أيضًا على مزيل احتقان.'] } },
  { id: 'x11', lv: 2, who: 'woman', name: ['Hanan B.', 'حنان ب.'], age: 49, say: ['Voltaren gel for my leg, please. I think it is a strain.', 'فولتارين جل لرجلي لو سمحت. شكلها شد.'],
    a: [['For me. I am 49.', 'ليا أنا، عندي 49 سنة.'], ['One calf is swollen, warm and sore.', 'سمانة رجل واحدة وارمة وسخنة وبتوجع.'], ['Two days, since a 9-hour bus trip.', 'يومين، بعد سفر 9 ساعات بالأتوبيس.'], ['No chest pain, and my breathing is normal.', 'مفيش ألم في الصدر ونفسي عادي.'], ['I rested it.', 'ريحتها.'], ['Contraceptive pills.', 'حبوب منع الحمل.'], ['No.', 'لا.']],
    must: [1, 2, 5], refer: 'gp', also: 'er', t: ['One swollen, warm calf after a long trip may be a clot in the vein. She needs a doctor the same day, and an ambulance if she gets chest pain or short of breath.', 'تورم وسخونة سمانة واحدة بعد سفر طويل قد يكون جلطة في الوريد. تحتاج طبيبًا في نفس اليوم، والإسعاف إذا ظهر ألم بالصدر أو ضيق تنفس.'] },
  { id: 'x12', lv: 2, who: 'man', name: ['Medhat R.', 'مدحت ر.'], age: 51, say: ['It burns when I pass urine. Give me Ciprofar.', 'عندي حرقان في البول. اديني سيبروفار.'],
    a: [['For me. I am 51.', 'ليا أنا، عندي 51 سنة.'], ['I go often, and my back hurts under the ribs.', 'بدخل الحمام كتير، وضهري بيوجعني تحت الضلوع.'], ['Three days.', 'تلات أيام.'], ['I had shivering last night.', 'جالي رعشة امبارح بالليل.'], ['Lots of water.', 'مية كتير.'], ['Januvia.', 'جانوفيا.'], ['Diabetes.', 'عندي سكر.']],
    must: [1, 3, 6], refer: 'gp', also: 'er', t: ['Urine symptoms in a man, with back pain, shivering and diabetes, need a doctor urgently. An antibiotic without a test may be the wrong one.', 'أعراض البول عند رجل مع ألم الظهر والرعشة والسكر تحتاج طبيبًا بسرعة. المضاد الحيوي دون تحليل قد يكون غير مناسب.'] },
  { id: 'x13', lv: 2, who: 'man', name: ['Hazem L.', 'حازم ل.'], age: 38, say: ['My back hurts. One strip of Cataflam, please.', 'ضهري بيوجعني. شريط كتافلام لو سمحت.'],
    a: [['For me. I am 38.', 'ليا أنا، عندي 38 سنة.'], ['A dull ache low in my back. My legs feel normal.', 'وجع في أسفل ضهري ورجلي عادية.'], ['Two days, after lifting a box.', 'يومين بعد ما شلت كرتونة.'], ['No fever, and no problem passing urine.', 'مفيش حرارة ولا مشكلة في البول.'], ['Rest.', 'راحة.'], ['A Ventolin inhaler.', 'بخاخ فنتولين.'], ['Asthma. Aspirin once gave me a bad attack.', 'عندي ربو، والأسبرين جابلي أزمة شديدة قبل كده.']],
    must: [3, 5, 6], ok: ['panA'], adv: [['Take it as the pack says and keep moving gently. See a doctor for numbness, leg weakness or trouble passing urine.', 'خذه حسب العبوة وتحرك برفق. راجع الطبيب عند التنميل أو ضعف الرجلين أو مشكلة في التبول.'], ['Use the inhaler first, then take Cataflam.', 'استخدم البخاخ أولًا ثم خذ كتافلام.'], ['Stay in bed for two weeks.', 'الزم السرير أسبوعين.']],
    t: ['A person whose asthma was set off by aspirin must avoid all NSAIDs, including Cataflam, Brufen and the gel. Paracetamol is the suitable choice.', 'من أصيب بأزمة ربو من الأسبرين يتجنب كل مضادات الالتهاب غير الستيرويدية مثل كتافلام وبروفين والجل. الباراسيتامول هو المناسب.'], no: { cat25: ['Diclofenac can set off an asthma attack in this patient.', 'الديكلوفيناك قد يسبب أزمة ربو لهذا المريض.'], cat50: ['Diclofenac can set off an asthma attack in this patient.', 'الديكلوفيناك قد يسبب أزمة ربو لهذا المريض.'], bruf: ['Ibuprofen can set off an asthma attack in this patient.', 'الإيبوبروفين قد يسبب أزمة ربو لهذا المريض.'], volG: ['The gel is still an NSAID, so it is not suitable here.', 'الجل أيضًا من مضادات الالتهاب، فلا يناسبه.'], panE: ['The added caffeine is not needed. Plain paracetamol is the simpler choice.', 'الكافيين المضاف غير ضروري، والباراسيتامول وحده أبسط.'] } },
  { id: 'x14', lv: 2, who: 'elder', name: ['Sobhy W.', 'صبحي و.'], age: 73, say: ['I feel dizzy and shaky. Something for tiredness?', 'دايخ وبترعش. فيه حاجة للإرهاق؟'],
    a: [['For me. I am 73.', 'ليا أنا، عندي 73 سنة.'], ['I am sweating, hungry and a little confused.', 'بعرق وجعان ومش مركز.'], ['Half an hour.', 'نص ساعة.'], ['No chest pain.', 'مفيش ألم في الصدر.'], ['Nothing.', 'ولا حاجة.'], ['Diamicron this morning, but I skipped breakfast.', 'دياميكرون الصبح، بس مافطرتش.'], ['Diabetes.', 'عندي سكر.']],
    must: [1, 5, 6], refer: 'er', also: 'gp', t: ['This is probably low blood sugar. Give a sugary drink now while he can swallow, check again in 10 to 15 minutes, and call an ambulance if he does not respond normally.', 'غالبًا هبوط سكر. أعطه مشروبًا سكريًا الآن ما دام يستطيع البلع، وأعد القياس بعد 10 إلى 15 دقيقة، واطلب الإسعاف إذا لم يستجب طبيعيًا.'] },
  { id: 'x15', lv: 2, who: 'young', name: ['Engy H.', 'إنجي هـ.'], age: 25, say: ['I am itchy all over. A Zyrtec, quickly.', 'جسمي كله بياكلني. زيرتك بسرعة.'],
    a: [['For me. I am 25.', 'ليا أنا، عندي 25 سنة.'], ['My lips are swelling and my throat feels tight.', 'شفايفي بتورم وزوري مقفول.'], ['Fifteen minutes.', 'ربع ساعة.'], ['It is hard to breathe.', 'مش قادرة أتنفس كويس.'], ['Nothing.', 'ولا حاجة.'], ['I took my first Augmentin half an hour ago.', 'أخدت أول قرص أوجمنتين من نص ساعة.'], ['No allergy that I know of.', 'مفيش حساسية أعرفها.']],
    must: [1, 3, 5], refer: 'er', t: ['Swelling of the lips, a tight throat and hard breathing after a medicine is anaphylaxis. Call an ambulance at once. A tablet is too slow.', 'تورم الشفاه وضيق الزور وصعوبة التنفس بعد دواء هو صدمة تحسسية. اطلب الإسعاف فورًا، فالأقراص بطيئة جدًا.'] },
  { id: 'x16', lv: 2, who: 'woman', name: ['Amira J.', 'أميرة ج.'], age: 32, say: ['Can I have Panadol? My headache will not go.', 'ممكن بانادول؟ الصداع مش بيروح.'],
    a: [['For me. I am 32.', 'ليا أنا، عندي 32 سنة.'], ['I see flashing lights, and my face and hands are puffy.', 'بشوف ومضات نور، ووشي وإيديا وارمين.'], ['Since yesterday.', 'من امبارح.'], ['Pain under my ribs, and I feel very unwell.', 'ألم تحت الضلوع وتعبانة جدًا.'], ['Two Panadol, and no change.', 'قرصين بانادول ومفيش فرق.'], ['Only vitamins.', 'فيتامينات بس.'], ['I am 33 weeks pregnant.', 'حامل في الأسبوع 33.']],
    must: [1, 3, 6], refer: 'er', t: ['Bad headache, flashing lights, swelling and pain under the ribs in pregnancy may be pre-eclampsia. She must be checked in hospital immediately.', 'صداع شديد وومضات وتورم وألم تحت الضلوع أثناء الحمل قد يكون تسمم حمل. يجب فحصها في المستشفى فورًا.'] },
];

export const GUIDE = [
  ['1 x 1 , 1 x 2 , 1 x 3', 'One dose, once, twice or 3 times a day', 'جرعة واحدة مرة أو مرتين أو 3 مرات يوميًا'],
  ['OD, q.d.', 'Once a day. OD can also mean right eye', 'مرة يوميًا. وقد تعني OD العين اليمنى'],
  ['b.i.d. , b.d.', 'Twice a day', 'مرتين يوميًا'],
  ['t.i.d. , t.d.s.', '3 times a day', '3 مرات يوميًا'],
  ['q.i.d.', '4 times a day', '4 مرات يوميًا'],
  ['q6h , q8h , q12h', 'Every 6, 8 or 12 hours', 'كل 6 أو 8 أو 12 ساعة'],
  ['a.c. , p.c.', 'Before food, after food', 'قبل الأكل، بعد الأكل'],
  ['mane , nocte , h.s.', 'In the morning, at night, at bedtime', 'صباحًا، ليلًا، عند النوم'],
  ['p.r.n.', 'When needed', 'عند اللزوم'],
  ['c.', 'With, such as "c. food"', 'مع، مثل "مع الأكل"'],
  ['7/7 , 30/7', '7 days, 30 days', '7 أيام، 30 يومًا'],
  ['mcg , \u00b5g', 'Microgram. 1000 mcg = 1 mg', 'ميكروجرام. 1000 ميكروجرام = 1 مجم'],
  ['5.0 , .5', 'Risky decimals: read as 5 and 0.5', 'كسور خطرة: تُقرأ 5 و0.5'],
  ['CR, XR, SR', 'Slow release. Do not crush', 'ممتد المفعول. لا يُطحن'],
];

export const TX = {
  title: ['El Agzakhana', 'الأجزخانة'],
  intro: ['Read the doctor\u2019s handwriting, then dispense the right medicine, strength and quantity.', 'اقرأ خط الطبيب ثم اصرف الدواء الصحيح بالتركيز والكمية الصحيحين.'],
  levels: [['Trainee', 'متدرب'], ['Pharmacist', 'صيدلي'], ['Expert', 'خبير']],
  levelNotes: [['Clear writing, one medicine, feedback at each step', 'خط واضح، دواء واحد، وتصحيح مع كل خطوة'], ['Real abbreviations, similar names and OTC patients', 'اختصارات فعلية وأسماء متشابهة ومرضى بدون روشتة'], ['Hard handwriting, missing strengths, and OTC patients you may need to refer', 'خط صعب وتركيزات ناقصة ومرضى قد يحتاجون للتحويل']],
  best: ['Best', 'الأفضل'], ready: ['Start', 'ابدأ'], loading: ['Setting up the pharmacy', 'جارٍ تجهيز الصيدلية'],
  credits: ['3D people: Microsoft Rocketbox (MIT). Chair and plant: Khronos glTF samples (chair CC0; plant © 2024 Darmstadt Graphics Group GmbH, by Eric Chadwick and Rico Cilliers, CC BY 4.0, simplified). Surfaces: Poly Haven (CC0). Engine: three.js (MIT).', 'الأشخاص: Microsoft Rocketbox (MIT). الكرسي والنبات: عينات Khronos glTF (الكرسي CC0، والنبات © 2024 Darmstadt Graphics Group GmbH من عمل Eric Chadwick وRico Cilliers برخصة CC BY 4.0 مع تبسيطه). الخامات: Poly Haven ‏(CC0). المحرك: three.js ‏(MIT).'],
  dev: ['Developed by', 'تطوير'],
  // If the site moves, change this address too. It is a full address because the game also runs outside the site.
  site: ['https://el-agzakhana.drkhedr.workers.dev/', 'https://el-agzakhana.drkhedr.workers.dev/ar/'], news: ['What’s new', 'إيه الجديد'], tell: ['Ask for a feature or report a bug', 'اطلب ميزة أو بلّغ عن مشكلة'],
  law: ['For learning purposes only', 'للتعلّم فقط'],
  law1: ['This game is a learning exercise. It is not medical advice, a drug reference or a dispensing tool. Patients, doctors and prescriptions are invented, and doses, prices and advice may contain mistakes or be out of date.', 'هذه اللعبة تمرين تعليمي. ليست نصيحة طبية ولا مرجعًا دوائيًا ولا أداة لصرف الدواء. المرضى والأطباء والروشتات من وحي الخيال، وقد تحتوي الجرعات والأسعار والنصائح على أخطاء أو معلومات قديمة.'],
  law2: ['Never use it to treat, advise or dispense to a real person.', 'لا تستخدمها أبدًا لعلاج شخص حقيقي أو نصحه أو صرف دواء له.'],
  own: ['Medicine names belong to their companies', 'أسماء الأدوية ملك لشركاتها'],
  own1: ['All medicine names and trademarks belong to the companies that own them, not to this game. They are used only to identify the products for learning. The game is independent and is not affiliated with, sponsored by or endorsed by any of these companies. The boxes are drawn for the game and are not the real packs.', 'جميع أسماء الأدوية والعلامات التجارية ملك للشركات المالكة لها وليست ملكًا لهذه اللعبة، وتُستخدم فقط للتعريف بالمنتجات لغرض التعلّم. اللعبة مستقلة، ولا ترتبط بأي من هذه الشركات ولا ترعاها أو تعتمدها أي منها. العلب مرسومة خصيصًا للعبة وليست العبوات الحقيقية.'],
  lawOk: ['I understand, open the pharmacy', 'فهمت، افتح الأجزخانة'], lawMore: ['Read the full notice', 'اقرأ التنبيه كاملًا'],
  sample: ['For training only. Patients, doctors and prescriptions are invented.', 'للتدريب فقط. المرضى والأطباء والروشتات من وحي الخيال.'],
  patient: ['Patient', 'مريض'], of: ['of', 'من'], guide: ['Abbreviations', 'الاختصارات'], close: ['Close', 'إغلاق'], home: ['Leave shift', 'إنهاء الوردية'],
  // What patients say: [without a name, with it]. {n} is the player's name, {a|b} the form for دكتور or دكتورة
  say: {
    hello0: [['Good evening, doctor. This is my prescription.', 'مساء الخير. دي الروشتة بتاعتي.'], ['Good evening, Dr. {n}. This is my prescription.', 'مساء الخير يا {دكتور|دكتورة} {n}. دي الروشتة بتاعتي.']],
    hello1: [['Can you fill this for me, please?', 'ممكن أصرف الروشتة دي من فضلك؟'], ['Please, Dr. {n}, can you fill this for me?', 'من فضلك يا {دكتور|دكتورة} {n}، ممكن {تصرف لي|تصرفي لي} الروشتة دي؟']],
    hello2: [['The doctor just wrote this. Do you have it?', 'الدكتور لسه كاتبها لي. موجودة عندكم؟'], ['Dr. {n}, my doctor just wrote this. Do you have it, please?', 'يا {دكتور|دكتورة} {n}، الدكتور لسه كاتبها لي. موجودة عندكم من فضلك؟']],
    child: [['This is for my child. Can you help me?', 'الروشتة دي لطفلي. ممكن مساعدة؟'], ['Please, Dr. {n}, this is for my child. Can you help me?', 'من فضلك يا {دكتور|دكتورة} {n}، الروشتة دي لطفلي. ممكن {تساعدني|تساعديني}؟']],
    please: [['', ''], ['Please, Dr. {n}. ', 'من فضلك يا {دكتور|دكتورة} {n}، ']],
    here: [['Here you are.', 'الحساب، من فضلك.'], ['Here you are, Dr. {n}.', '{اتفضل|اتفضلي} يا {دكتور|دكتورة} {n}.']],
    thanks: [['Thank you!', 'شكرًا!'], ['Thank you, Dr. {n}!', 'شكرًا يا {دكتور|دكتورة} {n}!']],
  },
  dr: ['Dr.', 'د.'], youAre: ['Patients call you', 'المرضى ينادونك'], addName: ['Add your name', 'أضف اسمك'], chName: ['Change name', 'غيّر الاسم'], allPl: ['Everyone who plays', 'كل اللاعبين'], topPl: ['Top players', 'أفضل اللاعبين'],
  nameT: ['What should patients call you?', 'بماذا يناديك المرضى؟'], nameL: ['Your name or a nickname, without Dr.', 'اسمك أو اسم مستعار، بدون د.'], nameG: ['In Arabic, patients say', 'المرضى يقولون'], pickG: ['Choose how patients address you.', 'اختر كيف يناديك المرضى.'],
  nameNote: ['Your name stays on this device unless you post a shift to the leaderboard.', 'يبقى اسمك على هذا الجهاز إلا إذا نشرت ورديتك في قائمة أفضل اللاعبين.'], badName: ['This name cannot be used. Try another one.', 'لا يمكن استخدام هذا الاسم. جرّب اسمًا آخر.'], save: ['Save', 'حفظ'], saveGo: ['Save and start', 'احفظ وابدأ'], noName: ['Play without a name', 'العب بدون اسم'],
  soFar: ['Shift total so far', 'إجمالي الوردية حتى الآن'], shiftT: ['Shift total', 'إجمالي الوردية'], notC: ['Sold with a mistake, not counted', 'مبيعات بها خطأ، لا تُحسب'], forB: ['Counts for the leaderboard', 'يُحسب في قائمة الأفضل'], noCount: ['Only medicines dispensed correctly count for the leaderboard.', 'تُحسب في قائمة الأفضل الأدوية المصروفة بشكل صحيح فقط.'],
  seen: ['If you post this shift, everyone who opens the leaderboard will see your total and the name', 'إذا نشرت هذه الوردية، سيرى كل من يفتح القائمة إجماليك والاسم'], needN: ['Add a name to post this shift to the leaderboard. Everyone will see it, so a nickname is fine.', 'أضف اسمًا لنشر هذه الوردية في قائمة أفضل اللاعبين. سيراه الجميع، ويمكنك استخدام اسم مستعار.'],
  post: ['Post my shift', 'انشر ورديتي'], posting: ['Posting', 'جارٍ النشر'], posted: ['Your shift is posted', 'نُشرت ورديتك'], place: ['Your best shift is number', 'أفضل وردية لك في المركز'], low: ['It did not reach the top 200 this time.', 'لم تدخل ضمن أفضل 200 هذه المرة.'], refused: ['The leaderboard did not accept this shift.', 'لم تقبل القائمة هذه الوردية.'],
  noNet: ['This shift cannot be posted, because the leaderboard could not be reached while you played.', 'لا يمكن نشر هذه الوردية لأن الاتصال بالقائمة لم يتم أثناء اللعب.'], noBoard: ['The leaderboard cannot be reached right now. Try again in a moment.', 'لا يمكن الوصول إلى القائمة الآن. حاول بعد قليل.'], onlySite: ['The leaderboard works on the game\u2019s own website:', 'قائمة أفضل اللاعبين متاحة على موقع اللعبة:'], retry: ['Try again', 'حاول مرة أخرى'], wait: ['Loading', 'جارٍ التحميل'],
  empty: ['Nobody has posted a shift here yet. Be the first.', 'لم ينشر أحد ورديته هنا بعد. كن الأول.'], you: ['(you)', '(أنت)'], leave: ['Remove me from the leaderboard', 'احذفني من القائمة'], rule: ['Each player\u2019s best shift total in EGP. Only medicines dispensed correctly count.', 'أفضل إجمالي وردية لكل لاعب بالجنيه. تُحسب الأدوية المصروفة بشكل صحيح فقط.'],
  take: ['Read the prescription', 'اقرأ الروشتة'], zoom: ['Tap the paper to zoom', 'اضغط على الورقة للتكبير'],
  med: ['Medicine', 'الدواء'], qName: ['Which medicine is written?', 'ما الدواء المكتوب؟'], qStr: ['Which strength?', 'ما التركيز؟'], qSig: ['How should the patient take it?', 'كيف يستخدمه المريض؟'],
  callDr: ['Not written: call the doctor', 'غير مكتوب: اتصل بالطبيب'], drSays: ['Doctor on the phone', 'الطبيب على الهاتف'],
  drYes: ['Good that you called. I meant', 'أحسنت بالاتصال. أقصد'], drNo: ['It is on the prescription:', 'التركيز مكتوب في الروشتة:'],
  right: ['Correct', 'صحيح'], wrong: ['It says', 'المكتوب'], next: ['Continue', 'متابعة'], toShelf: ['Go to the shelves', 'اذهب إلى الأرفف'], back: ['Back', 'رجوع'],
  find: ['Find', 'ابحث عن'], shelf: ['Shelf', 'الرف'], viewRx: ['Prescription', 'الروشتة'], swipe: ['Swipe to move, tap a box to pick it up', 'اسحب للتحرك واضغط على العبوة لأخذها'],
  packs: ['Packs', 'العبوات'], put: ['Put back', 'أعدها'], add: ['Take to counter', 'ضعها على الكاونتر'], turn: ['Drag the box to turn it', 'اسحب العبوة لتديرها'],
  check: ['Final check', 'المراجعة النهائية'], checkNote: ['Compare each pack with the prescription before you hand it over.', 'قارن كل عبوة بالروشتة قبل التسليم.'], change: ['Change', 'تغيير'], hand: ['Hand to patient', 'سلّم المريض'],
  perfect: ['Dispensed safely', 'صرف آمن'], ok: ['Safe, with something to improve', 'آمن مع ملاحظات'], bad: ['This would have been a dispensing error', 'كان سيحدث خطأ في الصرف'],
  sName: ['Medicine read', 'قراءة الدواء'], sStr: ['Strength read', 'قراءة التركيز'], sSig: ['Directions read', 'قراءة التعليمات'], sProd: ['Product given', 'الصنف المصروف'], sQty: ['Quantity', 'الكمية'],
  should: ['should be', 'الصحيح'], nextP: ['Next patient', 'المريض التالي'], finish: ['See your results', 'شاهد نتيجتك'],
  done: ['Shift complete', 'انتهت الوردية'], acc: ['Score', 'النتيجة'], review: ['Review these', 'راجع هذه النقاط'], none: ['No mistakes this shift.', 'لا أخطاء في هذه الوردية.'], again: ['Play again', 'العب مرة أخرى'], menu: ['Choose a level', 'اختر المستوى'],
  need: ['needed', 'المطلوب'], pack: ['pack', 'عبوة'], needs: ['Needs', 'يحتاج'], units: ['in total', 'إجمالًا'], prev: ['Previous shelf', 'الرف السابق'], nextS: ['Next shelf', 'الرف التالي'],
  egp: ['EGP', 'جنيه'], priceNote: ['Prices are from a June 2026 listing and may have changed.', 'الأسعار من قائمة يونيو 2026 وقد تكون تغيرت.'],
  noRx: ['No prescription', 'بدون روشتة'], askBtn: ['Ask questions', 'اسأل المريض'], askTitle: ['What do you need to know?', 'ما الذي تحتاج معرفته؟'], askLeft: ['questions left', 'أسئلة متبقية'], decide: ['What will you do?', 'ماذا ستفعل؟'],
  recommend: ['Recommend a product', 'رشّح منتجًا'], gp: ['Refer to a doctor today', 'حوّله للطبيب اليوم'], er: ['Send to emergency now', 'أرسله للطوارئ الآن'], complaint: ['Complaint', 'الشكوى'], backAsk: ['Back to the patient', 'ارجع للمريض'], advise: ['What do you tell the patient?', 'بماذا تنصح المريض؟'],
  oAsk: ['Questions asked', 'الأسئلة المهمة'], oDec: ['Decision', 'القرار'], oProd: ['Product chosen', 'المنتج المختار'], oAdv: ['Advice', 'النصيحة'], missed: ['You did not ask', 'لم تسأل'], unsuit: ['Not a suitable choice for this patient.', 'اختيار غير مناسب لهذا المريض.'], suits: ['Suitable', 'المناسب'], badOtc: ['This patient was at risk', 'هذا المريض كان في خطر'], allAsked: ['all the key questions', 'كل الأسئلة المهمة'],
  payT: ['How much does the patient pay?', 'كم سيدفع المريض؟'], payC: ['How much change do you give back?', 'كم الباقي للمريض؟'], receipt: ['Work it out yourself, then type the total.', 'احسبها بنفسك ثم اكتب الإجمالي.'], enter: ['Confirm total', 'تأكيد الإجمالي'], paid: ['Patient gives you', 'المريض أعطاك'], yourT: ['Your total', 'إجماليك'], hand2: ['In your hand', 'في يدك'], giveC: ['Give change', 'سلّم الباقي'], clear: ['Clear', 'مسح'], toPay: ['Take payment', 'استلم الحساب'], tryA: ['Not quite. Try again:', 'ليس صحيحًا. حاول مرة أخرى:'],
  otcB: ['OTC patients', 'مرضى بدون روشتة'], payB: ['Payment', 'الحساب'], bayList: ['Choose a shelf', 'اختر الرف'], each: ['each', 'للعبوة'], price: ['Price', 'السعر'], again2: ['Please check the total again.', 'راجع الإجمالي مرة أخرى من فضلك.'], real: ['The correct total is', 'الإجمالي الصحيح هو'], back: ['Delete last digit', 'امسح آخر رقم'], hintC: ['Money given minus the total.', 'المبلغ المدفوع ناقص الإجمالي.'], emptyH: ['Tap notes to add them. Tap again here to remove.', 'اضغط على النقود لإضافتها، واضغط عليها هنا لإزالتها.'],
  viewShelf: ['Find an equivalent', 'ابحث عن مثيل'], finish2: ['Finish with this patient', 'أنهِ مع هذا المريض'],
  oos: ['Out of stock', 'ناقص'], oosT: ['is out of stock.', 'غير متوفر.'], oosDo: ['Find an equivalent with the same active ingredient, strength and form, or call the doctor.', 'ابحث عن مثيل بنفس المادة الفعالة والتركيز والشكل، أو اتصل بالطبيب.'], active: ['Active ingredient', 'المادة الفعالة'], callOos: ['Call the doctor', 'اتصل بالطبيب'],
  drSwap: ['You may give an equivalent with the same active ingredient, strength and form.', 'يمكنك صرف مثيل بنفس المادة الفعالة والتركيز والشكل.'], drKeep: ['Do not change the maker. I will arrange the same product with the patient. Set this medicine aside.', 'لا تغيّر الشركة المنتجة. سأرتب مع المريض توفير نفس المنتج. اترك هذا الدواء جانبًا.'], aside: ['Not swapped, the doctor will arrange it', 'لم يُبدّل، والطبيب سيرتب توفيره'], setAside: ['Set aside', 'اتركه جانبًا'],
  wasOut: ['was out of stock.', 'كان غير متوفر.'], eqOk: ['has the same active ingredient, strength and form. Tell the patient that the name has changed.', 'مثيل بنفس المادة الفعالة والتركيز والشكل. أخبر المريض أن الاسم تغيّر.'], eqNo: ['An equivalent must match every active ingredient, the strength and the form.', 'المثيل يجب أن يطابق كل المواد الفعالة والتركيز والشكل.'], inStock: ['This is an equivalent, but the prescribed brand was in stock.', 'هذا مثيل، لكن الصنف المكتوب كان متوفرًا.'],
  inf: ['Infinity', 'لا نهائي'], infNote: ['Random patients, rush hours and quiet spells, until you close', 'مرضى عشوائيون وأوقات زحام وهدوء حتى تغلق الصيدلية'],
  rush: ['Rush hour', 'وقت الزحام'], quiet: ['Quiet time', 'وقت هادئ'], served: ['Served', 'خدمت'], rushIn: ['Rush hour! The queue is growing.', 'وقت الزحام! الطابور بيزيد.'], leftQ: ['A patient left. The wait was too long.', 'مريض مشي. الانتظار كان طويل.'],
  qNone: ['No patients right now. Use the time well.', 'لا يوجد مرضى الآن. استغل الوقت.'], qSome: ['A patient is at the counter.', 'يوجد مريض على الكاونتر.'], serve: ['Serve the patient', 'اخدم المريض'], callIn: ['I am ready for patients', 'أنا جاهز للمرضى'], close2: ['Close the pharmacy', 'أغلق الصيدلية'],
  tPut: ['Put the delivery away', 'رتّب الطلبية على الأرفف'], tExp: ['Check expiry dates', 'راجع تواريخ الصلاحية'], tOrd: ['Order what is out of stock', 'اطلب الأدوية الناقصة'], tAbb: ['Practise abbreviations', 'تدرّب على الاختصارات'], outN: ['missing from the shelves', 'ناقص من الأرفف'], full: ['Nothing is missing now', 'لا يوجد نواقص الآن'],
  whichBay: ['Which shelf does it go on?', 'على أي رف يوضع؟'], goes: ['It goes on', 'مكانه'], today: ['Today', 'اليوم'], exp: ['EXP', 'EXP'], expQ: ['What do you do with this pack?', 'ماذا تفعل بهذه العبوة؟'], eKeep: ['Leave it on the shelf', 'اتركها على الرف'], eFirst: ['Put it in front, to use first', 'ضعها في الأمام لتُصرف أولًا'], eOut: ['Take it off the shelf', 'ارفعها من الرف'],
  wKeep: ['It has more than 3 months left.', 'باقي على انتهائها أكثر من 3 أشهر.'], wFirst: ['It expires within 3 months. A pack is valid until the last day of the month printed on it.', 'تنتهي خلال 3 أشهر. العبوة صالحة حتى آخر يوم في الشهر المكتوب عليها.'], wOut: ['It has expired. Keep it apart so that nobody dispenses it.', 'انتهت صلاحيتها. اعزلها حتى لا تُصرف.'],
  ordDo: ['Look along the shelves and tap each "Out of stock" card.', 'مرّ على الأرفف واضغط على كل بطاقة «ناقص».'], ordN: ['On your order', 'في الطلبية'], ordSend: ['Send the order', 'أرسل الطلبية'], ordOk: ['The order arrived and the shelves are full again.', 'وصلت الطلبية واكتملت الأرفف.'], ordMiss: ['You missed some. They are still out of stock:', 'فاتك بعض النواقص، وما زالت غير متوفرة:'], stocked: ['This one is in stock.', 'هذا الصنف متوفر.'], means: ['What does it mean?', 'ما معناه؟'],
  taskDone: ['Task finished', 'انتهت المهمة'], ofN: ['of', 'من'], correct: ['correct', 'صحيحة'], sServed: ['Patients served', 'مرضى خدمتهم'], sSafe: ['Served safely', 'صرف آمن'], sLost: ['Left without waiting', 'غادروا بسبب الانتظار'], sTask: ['Pharmacy tasks done', 'مهام أنجزتها'], sTime: ['Minutes open', 'دقائق العمل'], bestIs: ['Your record', 'رقمك القياسي'], stop: ['Stop this task', 'أوقف المهمة'],
  pTot: ['Total', 'الإجمالي'], pChg: ['Change', 'الباقي'],
  sound: ['Sound', 'الصوت'], noGl: ['This device could not start 3D graphics. Try another browser or turn off Lockdown Mode.', 'تعذر تشغيل الرسوم ثلاثية الأبعاد على هذا الجهاز. جرّب متصفحًا آخر.'],
  tour: ['Pharmacy tour', 'جولة في الصيدلية'], tourBar: ['Tour', 'جولة'], tourNote: ['No patients. Walk around and see every medicine on the shelves', 'بدون مرضى. تجوّل وشاهد كل الأدوية على الأرفف'], tourGo: ['Look', 'شاهد'], tourEnd: ['End the tour', 'إنهاء الجولة'],
  tourT: ['Look around your pharmacy', 'تجوّل في صيدليتك'], tourDo: ['Drag to look around. Tap a shelf to walk to it.', 'اسحب لتنظر حولك، واضغط على أي رف لتذهب إليه.'], tourTap: ['Swipe to move. Tap a box to see it closely.', 'اسحب للتحرك، واضغط على أي عبوة لتراها عن قرب.'], medsHere: ['medicines on this shelf.', 'صنفًا على هذا الرف.'],
  lookRound: ['Look around', 'انظر حولك'], findMed: ['Find a medicine', 'ابحث عن دواء'], findPh: ['Name or active ingredient', 'الاسم أو المادة الفعالة'], noMed: ['No medicine on the shelves matches. Check the spelling, or try the active ingredient.', 'لا يوجد دواء مطابق على الأرفف. راجع الكتابة أو جرّب المادة الفعالة.'],
  prevMed: ['Previous medicine', 'الدواء السابق'], nextMed: ['Next medicine', 'الدواء التالي'], packF: ['Pack', 'العبوة'], backShelf: ['Back to the shelf', 'ارجع إلى الرف'], eqs: ['Equivalent here', 'مثيل متوفر هنا'], others: ['Same ingredient, other strength or form', 'نفس المادة بتركيز أو شكل آخر'],
  noStr: ['not written', 'غير مكتوب'], yrs: ['years', 'سنة'],
};
