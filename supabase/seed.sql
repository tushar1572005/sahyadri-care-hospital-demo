-- =============================================================================
-- Sahyadri Care Hospital Demo — Sample Seed Data (DEMO DATA ONLY)
-- Run after supabase/schema.sql in Supabase SQL Editor.
-- =============================================================================

insert into public.hospital_settings (
  id, name_en, name_mr, name_hi, tagline_en, tagline_mr, tagline_hi,
  bed_count, category_label, registration_no,
  address_en, address_mr, address_hi, city,
  phone, emergency_phone, whatsapp_number, email,
  opd_hours_en, opd_hours_mr, opd_hours_hi, visiting_hours_en,
  grievance_officer_name, grievance_officer_phone, rates_effective_date
) values (
  1,
  'Sahyadri Care Hospital',
  'सह्याद्री केअर हॉस्पिटल',
  'सह्याद्रि केयर हॉस्पिटल',
  '50-Bed Multi-Specialty Hospital • Transparent Care',
  '५०-बेड मल्टी-स्पेशालिटी हॉस्पिटल • पारदर्शक आरोग्यसेवा',
  '50-बेड मल्टी-स्पेशलिटी हॉस्पिटल • पारदर्शी स्वास्थ्य सेवा',
  50,
  'Category IV (31–100 Beds)',
  'MH/DEMO/2026/00418 (Sample)',
  'Plot 14, Near Central Park, Baner Road, Pune, Maharashtra 411045',
  'प्लॉट १४, सेंट्रल पार्क जवळ, बाणेर रोड, पुणे, महाराष्ट्र ४११०४५',
  'प्लॉट 14, सेंट्रल पार्क के पास, बाणेर रोड, पुणे, महाराष्ट्र 411045',
  'Pune',
  '+91 20 2729 0100',
  '+91 98000 11108',
  '919800011108',
  'helpdesk@sahyadricare-demo.in',
  'Mon–Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 1:00 PM',
  'सोम–शनि: स. ९:०० – रा. ८:०० | रवि: स. १०:०० – दु. १:००',
  'सोम–शनि: सुबह 9:00 – रात 8:00 | रवि: सुबह 10:00 – दोपहर 1:00',
  'Daily: 11:00 AM – 1:00 PM & 5:00 PM – 7:00 PM',
  'Mr. Rajesh Deshmukh (Demo Admin Officer)',
  '+91 98000 11109',
  '2026-12-25'
) on conflict (id) do nothing;

insert into public.departments (slug, name_en, name_mr, name_hi, description_en, description_mr, description_hi, display_order) values
  ('opd', 'OPD Consultation', 'ओपीडी तपासणी', 'ओपीडी परामर्श', 'General medicine, specialty consultations & follow-up visits.', 'सामान्य तपासणी, तज्ज्ञ सल्ला व फॉलो-अप भेटी.', 'सामान्य जांच, विशेषज्ञ परामर्श और फॉलो-अप विजिट।', 1),
  ('pathology', 'Pathology Lab', 'पॅथॉलॉजी लॅब', 'पैथोलॉजी लैब', 'Automated blood tests, biochemistry, thyroid & diabetes panels.', 'आधुनिक रक्त तपासणी, थायरॉईड व मधुमेह चाचण्या.', 'आधुनिक रक्त जांच, थायरॉइड और डायबिटीज पैनल।', 2),
  ('radiology', 'Radiology & Imaging', 'रेडिओलॉजी व इमेजिंग', 'रेडियोलॉजी व इमेजिंग', 'Digital X-Ray, 4D Ultrasound (USG), ECG & 2D Echo services.', 'डिजिटल एक्स-रे, सोनोग्राफी (USG), ईसीजी व २डी इको.', 'डिजिटल एक्स-रे, सोनोग्राफी (USG), ईसीजी व 2डी इको।', 3),
  ('procedures', 'Procedures & Day-Care', 'प्रक्रिया व डे-केअर', 'प्रक्रिया व डे-केयर', 'Dressing, nebulization, minor surgeries, dialysis & day-care.', 'ड्रेसिंग, नेब्युलायझेशन, लहान शस्त्रक्रिया व डे-केअर.', 'ड्रेसिंग, नेबुलाइजेशन, छोटी सर्जरी व डे-केयर।', 4),
  ('wards', 'Room, Ward & ICU Charges', 'रूम, वॉर्ड व आयसीयू शुल्क', 'रूम, वार्ड व आईसीयू शुल्क', 'General ward, semi-private, deluxe private rooms & ICU per day.', 'जनरल वॉर्ड, सेमी-प्रायव्हेट, डिलक्स रूम व आयसीयू दैनिक शुल्क.', 'जनरल वार्ड, सेमी-प्राइवेट, डीलक्स रूम व आईसीयू दैनिक शुल्क।', 5)
on conflict (slug) do nothing;

-- Sample Rates (linked by department slug)
insert into public.rates (department_id, code, name_en, name_mr, name_hi, unit_en, unit_mr, unit_hi, price_inr, status, effective_date, updated_by_name, approved_by_name)
select d.id, r.code, r.name_en, r.name_mr, r.name_hi, r.unit_en, r.unit_mr, r.unit_hi, r.price_inr, r.status, '2026-12-25', 'Dr. Anjali Kulkarni', 'Dr. Anjali Kulkarni'
from (values
  ('opd', 'OPD-01', 'General Physician Consultation', 'जनरल फिजिशियन तपासणी', 'जनरल फिजिशियन परामर्श', 'Per Visit', 'प्रति भेट', 'प्रति विजिट', 500, 'published'),
  ('opd', 'OPD-02', 'Specialist Consultation (Cardio / Ortho / Gyn)', 'तज्ज्ञ डॉक्टर तपासणी (हृदय / अस्थिरोग / स्त्रीरोग)', 'विशेषज्ञ परामर्श (हृदय / हड्डी / स्त्री रोग)', 'Per Visit', 'प्रति भेट', 'प्रति विजिट', 800, 'published'),
  ('opd', 'OPD-03', 'Pediatric Consultation', 'बालरोग तज्ज्ञ तपासणी', 'बाल रोग विशेषज्ञ परामर्श', 'Per Visit', 'प्रति भेट', 'प्रति विजिट', 600, 'published'),
  ('opd', 'OPD-04', 'Follow-Up Visit (within 7 days)', 'फॉलो-अप तपासणी (७ दिवसांत)', 'फॉलो-अप विजिट (7 दिनों के भीतर)', 'Per Visit', 'प्रति भेट', 'प्रति विजिट', 300, 'published'),
  ('opd', 'OPD-05', 'Emergency Casualty Consultation', 'आपत्कालीन (इमर्जन्सी) तपासणी', 'आपातकालीन परामर्श', 'Per Visit', 'प्रति भेट', 'प्रति विजिट', 1000, 'published'),

  ('pathology', 'LAB-01', 'CBC (Complete Blood Count)', 'सीबीसी (संपूर्ण रक्त तपासणी)', 'सीबीसी (संपूर्ण रक्त जांच)', 'Per Test', 'प्रति चाचणी', 'प्रति जांच', 350, 'published'),
  ('pathology', 'LAB-02', 'Blood Sugar — Fasting / PP', 'रक्तातील साखर — उपाशीपोटी / जेवणानंतर', 'ब्लड शुगर — फास्टिंग / पीपी', 'Per Test', 'प्रति चाचणी', 'प्रति जांच', 150, 'published'),
  ('pathology', 'LAB-03', 'HbA1c (3-Month Diabetes Test)', 'एचबीए१सी (३ महिन्यांची मधुमेह चाचणी)', 'एचबीए1सी (3 माह की शुगर जांच)', 'Per Test', 'प्रति चाचणी', 'प्रति जांच', 550, 'published'),
  ('pathology', 'LAB-04', 'Lipid Profile (Cholesterol)', 'लिपिड प्रोफाईल (कोलेस्ट्रॉल)', 'लिपिड प्रोफाइल (कोलेस्ट्रॉल)', 'Per Panel', 'प्रति पॅनेल', 'प्रति पैनल', 750, 'published'),
  ('pathology', 'LAB-05', 'Thyroid Profile (T3, T4, TSH)', 'थायरॉईड प्रोफाईल (टी३, टी४, टीएसएच)', 'थायरॉइड प्रोफाइल (टी3, टी4, टीएसएच)', 'Per Panel', 'प्रति पॅनेल', 'प्रति पैनल', 650, 'published'),
  ('pathology', 'LAB-06', 'Liver Function Test (LFT)', 'लिव्हर फंक्शन टेस्ट (यकृत चाचणी)', 'लिवर फंक्शन टेस्ट (एलएफटी)', 'Per Panel', 'प्रति पॅनेल', 'प्रति पैनल', 700, 'published'),
  ('pathology', 'LAB-07', 'Kidney Function Test (KFT)', 'किडनी फंक्शन टेस्ट (मूत्रपिंड चाचणी)', 'किडनी फंक्शन टेस्ट (केएफटी)', 'Per Panel', 'प्रति पॅनेल', 'प्रति पैनल', 650, 'published'),
  ('pathology', 'LAB-08', 'Dengue NS1 + IgG/IgM Rapid Test', 'डेंग्यू एनएस१ + रॅपिड चाचणी', 'डेंगू एनएस1 + रैपिड जांच', 'Per Test', 'प्रति चाचणी', 'प्रति जांच', 950, 'published'),

  ('radiology', 'RAD-01', 'Digital Chest X-Ray (PA View)', 'डिजिटल छातीचा एक्स-रे', 'डिजिटल छाती एक्स-रे', 'Per Film', 'प्रति फिल्म', 'प्रति फिल्म', 600, 'published'),
  ('radiology', 'RAD-02', '12-Lead ECG (Heart Graph)', 'ईसीजी (हृदय आलेख)', 'ईसीजी (हृदय जांच)', 'Per Test', 'प्रति चाचणी', 'प्रति जांच', 300, 'published'),
  ('radiology', 'RAD-03', 'Ultrasound (Abdomen & Pelvis)', 'सोनोग्राफी (पोट व ओटीपोट)', 'सोनोग्राफी (पेट व पेल्विस)', 'Per Scan', 'प्रति स्कॅन', 'प्रति स्कैन', 1400, 'published'),
  ('radiology', 'RAD-04', '2D Echo with Colour Doppler', '२डी इको कलर डॉप्लर', '2डी इको कलर डॉप्लर', 'Per Scan', 'प्रति स्कॅन', 'प्रति स्कैन', 2200, 'published'),

  ('procedures', 'PRO-01', 'Minor Wound Dressing', 'लहान जखम ड्रेसिंग', 'छोटी घाव ड्रेसिंग', 'Per Sitting', 'प्रति वेळेस', 'प्रति बार', 300, 'published'),
  ('procedures', 'PRO-02', 'Nebulization Session', 'नेब्युलायझेशन (वाफ देणे)', 'नेबुलाइजेशन सेशन', 'Per Session', 'प्रति सत्र', 'प्रति सेशन', 250, 'published'),
  ('procedures', 'PRO-03', 'IV Cannulation & Fluid Administration', 'सलाईन लावणे व निरीक्षण', 'आईवी ड्रिप एवं निगरानी', 'Per Visit', 'प्रति भेट', 'प्रति विजिट', 450, 'published'),
  ('procedures', 'PRO-04', 'Day-Care Observation (up to 6 hrs)', 'डे-केअर निरीक्षण (६ तासांपर्यंत)', 'डे-केयर निगरानी (6 घंटे तक)', 'Per Stay', 'प्रति डे-केअर', 'प्रति डे-केयर', 1800, 'published'),

  ('wards', 'WRD-01', 'General Ward Bed (incl. Nursing)', 'जनरल वॉर्ड बेड (नर्सिंगसह)', 'जनरल वार्ड बेड (नर्सिंग सहित)', 'Per Day', 'प्रति दिवस', 'प्रति दिन', 1800, 'published'),
  ('wards', 'WRD-02', 'Semi-Private Twin Sharing Room', 'सेमी-प्रायव्हेट रूम (ट्विन शेअरिंग)', 'सेमी-प्राइवेट रूम (ट्विन शेयरिंग)', 'Per Day', 'प्रति दिवस', 'प्रति दिन', 3200, 'published'),
  ('wards', 'WRD-03', 'Private AC Deluxe Room', 'प्रायव्हेट एसी डिलक्स रूम', 'प्राइवेट एसी डीलक्स रूम', 'Per Day', 'प्रति दिवस', 'प्रति दिन', 5000, 'published'),
  ('wards', 'WRD-04', 'ICU Bed (excl. Ventilator & Consumables)', 'आयसीयू बेड (व्हेंटिलेटर वगळून)', 'आईसीयू बेड (वेंटिलेटर छोड़कर)', 'Per Day', 'प्रति दिवस', 'प्रति दिन', 7500, 'published')
) as r(dept_slug, code, name_en, name_mr, name_hi, unit_en, unit_mr, unit_hi, price_inr, status)
join public.departments d on d.slug = r.dept_slug
on conflict (code) do nothing;
