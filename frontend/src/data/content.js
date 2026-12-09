import { HeartPulse, Bone, Ribbon, Baby, HandHeart, Brain, Sparkles, Smile } from "lucide-react";

// Replace with your real WhatsApp number in international format, digits only (e.g. 9198XXXXXXXX)
export const WHATSAPP_NUMBER = "";
export const WHATSAPP_DISPLAY = "[Add your WhatsApp number]";
export const LOGO_URL =
  "https://customer-assets-agu9un31.emergentagent.net/job_734b628d-1346-46cc-93d3-c6d87f610086/artifacts/0f6247bba3105abb_WhatsApp%20Image%202026-12-09%20at%204.14.17%20PM.jpeg";

export const waLink = (text = "Hello HealthCoCare, I would like to know about treatment in India.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const COUNTRIES = ["Bangladesh", "Nepal", "Myanmar", "Gulf Countries", "Africa", "Canada", "Australia", "USA"];
export const COUNTRY_OPTIONS = [...COUNTRIES, "Other"];

export const IMAGES = {
  hero: "/images/family.jpg",
  facade: "/images/facade.jpg",
  consult: "/images/consult.jpg",
  theatre: "/images/elder.jpg",
  nurse: "/images/nurse.jpg",
  care: "/images/care.jpg",
  atrium: "/images/atrium.jpg",
};

export const TREATMENTS = [
  { id: "cardiac", name: "Cardiac Care", icon: HeartPulse, image: IMAGES.theatre,
    short: "Heart surgery, bypass, valve repair and interventional cardiology.",
    about: "India's leading heart institutes treat complex cardiac cases from around the world. We help you share your reports with senior cardiologists and cardiac surgeons, compare treatment options and plan your stay.",
    procedures: ["Coronary bypass surgery (CABG)", "Angioplasty & stenting", "Heart valve repair / replacement", "Paediatric cardiac surgery", "Pacemaker & ICD implantation"] },
  { id: "orthopaedics", name: "Orthopaedics & Joints", icon: Bone, image: IMAGES.consult,
    short: "Knee and hip replacement, spine and sports injury surgery.",
    about: "From total knee replacement to complex spine correction, orthopaedic departments in India offer robotic and minimally invasive options. We coordinate opinions, admission and physiotherapy planning.",
    procedures: ["Total knee replacement", "Hip replacement", "Spine surgery", "Arthroscopy & ligament repair", "Shoulder replacement"] },
  { id: "oncology", name: "Cancer Treatment", icon: Ribbon, image: IMAGES.care,
    short: "Surgical, medical and radiation oncology under tumour boards.",
    about: "Cancer care in India's major hospitals is planned by multidisciplinary tumour boards. Send your biopsy and scan reports and we will help you get a treatment plan and second opinion.",
    procedures: ["Cancer surgery", "Chemotherapy & immunotherapy", "Radiation therapy", "Bone marrow transplant", "PET-CT & diagnostics"] },
  { id: "fertility", name: "IVF & Fertility", icon: Baby, image: IMAGES.consult,
    short: "IVF, ICSI, fertility assessment and gynaecology.",
    about: "Couples travel to India for fertility assessment and assisted reproduction. We connect you with fertility specialists and plan your treatment cycle and accommodation.",
    procedures: ["IVF & ICSI", "Fertility assessment", "Laparoscopic gynaecology", "Egg freezing", "Hysterectomy"] },
  { id: "transplant", name: "Organ Transplant", icon: HandHeart, image: IMAGES.nurse,
    short: "Kidney, liver and bone marrow transplant programmes.",
    about: "Transplants in India follow the Transplantation of Human Organs Act and hospital authorisation committees. We guide families through documentation, donor evaluation and hospital selection.",
    procedures: ["Kidney transplant", "Liver transplant", "Bone marrow transplant", "Donor evaluation", "Post-transplant care"] },
  { id: "neuro", name: "Neuro & Spine", icon: Brain, image: IMAGES.atrium,
    short: "Brain tumour, epilepsy, stroke and spine neurosurgery.",
    about: "Neurosurgery and neurology teams in India handle brain tumours, epilepsy, movement disorders and spinal conditions. We help you reach the right specialist quickly.",
    procedures: ["Brain tumour surgery", "Epilepsy surgery", "Deep brain stimulation", "Spinal decompression", "Stroke rehabilitation"] },
  { id: "cosmetic", name: "Cosmetic & Reconstructive", icon: Sparkles, image: IMAGES.care,
    short: "Plastic, reconstructive and aesthetic procedures.",
    about: "Board-certified plastic surgeons offer reconstructive and aesthetic procedures. We help you understand options, recovery time and the right time to travel home.",
    procedures: ["Rhinoplasty", "Liposuction", "Hair transplant", "Breast reconstruction", "Burn reconstruction"] },
  { id: "dental", name: "Dental Care", icon: Smile, image: IMAGES.consult,
    short: "Implants, crowns, smile design and full-mouth rehabilitation.",
    about: "Dental treatment is one of the most common reasons to combine a short trip to India with care. We coordinate clinic visits around your travel dates.",
    procedures: ["Dental implants", "Full-mouth rehabilitation", "Crowns & bridges", "Root canal treatment", "Smile design"] },
];

export const TREATMENT_OPTIONS = [...TREATMENTS.map((t) => t.name), "Not sure / Need advice"];

// Example hospitals: replace with your confirmed partner hospitals
export const HOSPITALS = [
  { name: "Apollo Hospitals", city: "Chennai", focus: "Multi-speciality" },
  { name: "Fortis Memorial Research Institute", city: "Gurugram", focus: "Multi-speciality" },
  { name: "Max Super Speciality Hospital", city: "Saket, New Delhi", focus: "Multi-speciality" },
  { name: "Medanta – The Medicity", city: "Gurugram", focus: "Multi-speciality" },
  { name: "Narayana Health City", city: "Bengaluru", focus: "Cardiac & multi-speciality" },
  { name: "Kokilaben Dhirubhai Ambani Hospital", city: "Mumbai", focus: "Multi-speciality" },
];

export const STEPS = [
  { n: "01", title: "Share your reports", text: "Send your medical reports through our enquiry form or WhatsApp. Tell us your country, condition and preferred travel dates." },
  { n: "02", title: "Receive treatment options", text: "We share your case with suitable hospitals and specialists and send you their opinions and estimates to compare." },
  { n: "03", title: "Medical visa support", text: "Once you choose a hospital, we help you get the hospital's visa invitation letter and guide you through the India medical visa." },
  { n: "04", title: "Arrival & coordination", text: "We help plan your airport pickup, accommodation near the hospital and appointments so you can focus on getting well." },
  { n: "05", title: "Treatment & recovery", text: "Our team stays in touch with you and your family during admission, treatment and discharge." },
  { n: "06", title: "Follow-up at home", text: "After you fly home, we help you stay connected with your doctor for follow-up questions and reports." },
];

export const WHY = [
  { title: "Accredited hospitals", text: "Choose from established hospitals across India's major medical cities." },
  { title: "Integrity first", text: "Clear communication about options, so you can decide with confidence." },
  { title: "Visa & travel help", text: "Guidance on medical visas, attendants, flights and stay." },
  { title: "Support in your language", text: "Help for families from Bangladesh, Nepal, Myanmar, Africa, the Gulf and beyond." },
];

export const FAQ = [
  { q: "How do I start?", a: "Fill in the enquiry form or message us on WhatsApp with your reports. Our team will contact you to understand your case." },
  { q: "Can a family member travel with me?", a: "Yes. India's medical visa process allows medical attendants to accompany the patient. We guide you through the documents." },
  { q: "Which reports should I send?", a: "Send recent doctor notes, scans, blood tests and any discharge summaries you have. Photos of the reports are fine to begin with." },
  { q: "Which cities can I be treated in?", a: "We work with hospitals in India's major medical cities. Tell us your preference and we will suggest suitable options." },
];
