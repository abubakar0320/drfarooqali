export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  resultDate?: string;
  score: string;
  highlight: string;
  category: 'University Degree' | 'Teacher Education' | 'Islamic Sanad' | 'Board & Foundation';
  thesisTitle?: string;
  coursework?: { title: string; detail: string }[];
  certificateImage?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  institution: string;
  department?: string;
  location: string;
  period: string;
  status: 'Current' | 'Completed / Visiting';
  referenceNote: string;
  summary: string;
  responsibilities: string[];
  certificateImage?: string;
}

export interface ResearchItem {
  id: string;
  level: string;
  title: string;
  institution: string;
  year: string;
  outcome: string;
  abstract: string;
  keyTopics: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  summary: string;
  image: string;
}

export interface CredentialGalleryItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category:
    | 'University Degrees & Transcripts'
    | 'Islamic Sanads, Mufti & Boards'
    | 'Official Verifications'
    | 'Experience & Certifications';
  image: string;
  caption: string;
}

export interface PublishedArticle {
  id: string;
  slug: string;
  shortLabel: string;
  title: string;
  urduTitle: string;
  authors: { name: string; affiliation: string; isPrimaryProfile?: boolean }[];
  journal: string;
  journalShort: 'CJSSR' | 'JIBAS' | 'Noor-e-Islam';
  recognition: string;
  volumeIssue: string;
  publishedDate: string;
  year: '2025' | '2022' | 'Featured';
  pages: string;
  pageCount: number;
  issn?: string;
  language: string;
  category: string;
  abstract: string;
  keywords: string[];
  pdfPath: string;
  downloadFileName: string;
  fileSizeLabel: string;
  externalUrl?: string;
  citationApa: string;
}

export const PROFESSOR_PROFILE = {
  shortName: 'Dr. Farooq Ali',
  fullName: 'Dr. Farooq Ali (Dr. Peer Abu Ahmad Farooq Ali Rabbani)',
  fatherName: 'Muhammad Yousaf',
  primaryTitle: 'Assistant Professor of Islamic Studies & Principal',
  subtitle:
    'Ph.D. Islamic Studies (GCUF) • M.Phil. Islamic Studies (Minhaj University) • M.Ed. & B.Ed. (AIOU) • HEC-Equivalent Shahadat-ul-Almia • Hafiz-ul-Quran',
  heroSummary:
    'Bridging classical Dars-e-Nizami and Quranic scholarship with contemporary university-level Islamic Studies research, Seerah historiography, comparative theology, and higher education leadership in Pakistan.',
  locations: 'Lahore & Manawala (Districts Sheikhupura / Nankana Sahib), Punjab, Pakistan',
  phoneDisplay: '+92 314 4081516',
  phoneHref: 'tel:+923144081516',
  whatsappHref:
    'https://wa.me/923144081516?text=Assalamu%20Alaikum%20Dr.%20Farooq%20Ali%2C%20I%20would%20like%20to%20connect%20regarding%20an%20academic%20matter.',
  email: 'jamiashererabbani07@gmail.com',
  orcidId: '0000-0003-3360-2713',
  orcidUrl: 'https://orcid.org/0000-0003-3360-2713',
  jamiaUrl: 'https://www.jamiashererabbani.com',
  portraitImage: '/images/dr-farooq-portrait.webp',
};

export const HERO_HIGHLIGHTS = [
  { label: 'Ph.D. CGPA (GCUF)', value: '3.28 / 4.00' },
  { label: 'M.Phil. CGPA (MUL)', value: '3.56 / 4.00' },
  { label: 'Teaching Service', value: '17+ Years' },
  { label: 'Verified Documents', value: '40 Scans' },
];

export const AFFILIATIONS = [
  {
    name: 'NCBA&E, DHA Campus Lahore',
    role: 'Assistant Professor, Dept. of Islamic Studies',
    since: 'July 2023 – Present',
  },
  {
    name: 'Jamia Sher-e-Rabbani',
    role: 'Principal, Vice Chancellor & Dean',
    since: 'June 2022 – Present',
  },
  {
    name: 'Govt. High School Wali Pur Bura',
    role: 'Permanent Teacher (Education Dept.)',
    since: 'July 2009 – Present',
  },
  {
    name: 'GC University Faisalabad',
    role: 'Ph.D. Islamic Studies Alumnus',
    since: '2014–2017 Cohort',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'mufti-takhassus',
    degree: 'Shahadat-ul-Takhassus fil Fiqh wal Ifta (Mufti Course — 2 Years)',
    institution: 'Wafaq-ul-Madaris al-Islamia al-Rizvia Pakistan (Jamia Sher-e-Rabbani)',
    location: 'Manawala, District Sheikhupura, Pakistan',
    period: '2024 – 2025 (1445–1446 AH)',
    resultDate: 'Final Result Issued: February 24, 2025 (Reg. 2407717555)',
    score: '1013 / 1200 (84.4% — Mumtaz ma’a al-Sharaf)',
    highlight: 'Year 1: 518/600 • Final Year: 495/600 • Distinction with Honor',
    category: 'Islamic Sanad',
    certificateImage: '/images/cert-mufti-final-result.webp',
    coursework: [
      { title: 'Ahkam-ul-Quran & Ahkam-ul-Hadith', detail: '65 / 100 & 80 / 100' },
      { title: 'Fiqh al-Wasaya wal Mirath & Usul al-Fiqh', detail: '90 / 100 in both' },
      { title: 'Jadeed Fiqhi Masail & Research Thesis', detail: '90 / 100 & 80 / 100' },
      { title: 'Usul al-Ifta, Qawaid Fiqhiyyah & Muqaran Fiqh', detail: 'Year 1 Total: 518 / 600' },
    ],
  },
  {
    id: 'tajweed-qiraat-wafaq',
    degree: 'Shahadat-ul-Tajweed wal-Qira’at (Riwayat Imam Hafs)',
    institution: 'Wafaq-ul-Madaris al-Islamia al-Rizvia Pakistan (Jamia Sher-e-Rabbani)',
    location: 'Manawala, District Sheikhupura, Pakistan',
    period: '2026 / 1448 AH (Issued Oct 15, 2026)',
    resultDate: 'Serial No. 10566 • Reg. 260520608',
    score: '413 / 500 (Mumtaz ma’a al-Sharaf)',
    highlight: 'Distinction with Honor in Qira’at of Imam Asim al-Kufi (Hafs)',
    category: 'Islamic Sanad',
    certificateImage: '/images/cert-sanad-tajweed-qiraat.webp',
  },
  {
    id: 'phd-gcuf',
    degree: 'Doctor of Philosophy (Ph.D.) in Islamic Studies',
    institution: 'Government College University Faisalabad (GCUF)',
    location: 'Faisalabad, Pakistan',
    period: 'Session 2014–2017',
    resultDate: 'Result Declared: November 10, 2020',
    score: 'CGPA 3.28 / 4.00 (69.17%)',
    highlight: 'Doctoral Dissertation Qualified',
    category: 'University Degree',
    thesisTitle: 'Mustadrak Hakim ki Rawayaat Seerat (Tehqiqi Mutalia)',
    certificateImage: '/images/cert-phd-degree.webp',
    coursework: [
      { title: 'ISL-801: Study of Uloom-ul-Quran', detail: 'Grade B • 73.33%' },
      { title: 'ISL-802: Study of Islamic Literature in English', detail: 'Grade B • 66.67%' },
      { title: 'ISL-803: Tasawwuf and Post Modernity', detail: 'Grade C • 55.00%' },
      { title: 'ISL-804: Study of Uloom-ul-Hadith', detail: 'Grade B • 73.33%' },
      { title: 'ISL-805: Islam & Christianity: Theological Themes', detail: 'Grade B • 78.33%' },
      { title: 'ISL-806: Human Rights Law: A Comparative Perspective', detail: 'Grade B • 68.33%' },
    ],
  },
  {
    id: 'mphil-mul',
    degree: 'Master of Philosophy (M.Phil.) in Islamic Studies',
    institution: 'Minhaj University Lahore (MUL)',
    location: 'Lahore, Pakistan',
    period: 'Session Spring 2009–2011 (Awarded July 2014)',
    resultDate: 'Passing Year: 2014',
    score: 'CGPA 3.56 / 4.00 (80.00%, Grade B+)',
    highlight: 'Thesis/Viva Voce: 172/200 (GPA 4.00)',
    category: 'University Degree',
    certificateImage: '/images/cert-mphil-degree.webp',
    coursework: [
      { title: 'Uloom Ul Quran & Tafseer Ul Quran', detail: '83 / 100 in both (GPA 3.70)' },
      { title: 'Arabic Language & Literature', detail: '87 / 100 (GPA 4.00)' },
      { title: 'Uloom Ul Hadith & Uloom Ul Fiqh', detail: '83 / 100 & 82 / 100 (GPA 3.70)' },
      { title: 'Research Methodology & Current Issues', detail: '80 / 100 & 67 / 100' },
      { title: 'GRE / NTS & Comprehensive Exam', detail: 'Passed (Credit Hours: 32)' },
    ],
  },
  {
    id: 'med-aiou',
    degree: 'Master of Education (M.Ed. — Teacher Education)',
    institution: 'Allama Iqbal Open University (AIOU)',
    location: 'Islamabad, Pakistan',
    period: 'Spring 2010 – Spring 2011',
    resultDate: 'Result Declared: March 14, 2012',
    score: '733 / 1200 (61%, Grade B)',
    highlight: '36 Credit Hours Professional Pedagogy',
    category: 'Teacher Education',
    certificateImage: '/images/cert-med-transcript.webp',
    coursework: [
      { title: 'Foundations, Higher & Secondary Education', detail: 'Course Codes 0831, 0828, 0827' },
      { title: 'Educational Research & Psychology', detail: 'Course Codes 0837, 0840' },
      { title: 'Curriculum Development & Teacher Education', detail: 'Course Codes 0838, 0829' },
      { title: 'Islamic System of Education & Textbook Dev.', detail: 'Course Codes 6505, 6552, 6553' },
    ],
  },
  {
    id: 'bed-aiou',
    degree: 'Bachelor of Education (B.Ed.)',
    institution: 'Allama Iqbal Open University (AIOU)',
    location: 'Islamabad, Pakistan',
    period: 'Spring 2008 – Spring 2009',
    resultDate: 'Result Declared: February 10, 2010',
    score: '577 / 900 (64%, Grade B)',
    highlight: 'Workshop & Teaching Practice: 97 / 100',
    category: 'Teacher Education',
    certificateImage: '/images/cert-bed-result.webp',
    coursework: [
      { title: 'Teaching of Islamiat & Teaching of Urdu', detail: 'Course Codes 0654, 0658' },
      { title: 'School Organization, Evaluation & Research', detail: 'Course Codes 0513, 0514' },
      { title: 'Educational Psychology, Curriculum & Perspectives', detail: 'Course Codes 0518, 0512' },
    ],
  },
  {
    id: 'almia-hec',
    degree: 'Shahadat-ul-Almia fil Uloom-ul-Arabia wal Islamia (M.A. Equivalent)',
    institution:
      'Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan & Dar-ul-Uloom Muhammadia Ghousia Bhera Sharif',
    location: 'Lahore & Bhera Sharif (Sargodha), Pakistan',
    period: '2006 (Tanzeem-ul-Madaris) & April 2009 (Bhera Sharif)',
    resultDate: 'HEC Equivalence: August 18, 2010 (No. 8-16/HEC/A&A/2010/5485)',
    score: '452 / 700 (Al-Mumtaz) & 423 / 700 (First Division)',
    highlight: 'Recognized by HEC as Equivalent to M.A. Arabic & Islamic Studies',
    category: 'Islamic Sanad',
    certificateImage: '/images/cert-hec-equivalence.webp',
    coursework: [
      { title: 'Sahih al-Bukhari, Sahih Muslim & Jami al-Tirmidhi', detail: 'Hadith Mastery' },
      { title: 'Sunan Abi Dawud, al-Nasa’i, Ibn Majah & Muwatta Malik', detail: 'Comparative Riwayah' },
      { title: 'Fehm-ul-Quran, Usul al-Hadith & Usul al-Fiqh', detail: 'Classical Jurisprudence' },
      { title: 'Almia Research Thesis (Maqala)', detail: 'Distinction (70 / 100 at Bhera Sharif)' },
    ],
  },
  {
    id: 'ba-pu',
    degree: 'Bachelor of Arts (B.A.)',
    institution: 'University of the Punjab',
    location: 'Lahore, Pakistan',
    period: 'October 2007 (Degree Awarded May 31, 2010)',
    score: '487 / 800 (First Division)',
    highlight: 'Arabic 167/200 • Islamic Studies 121/200 • Persian 85/100',
    category: 'University Degree',
    certificateImage: '/images/cert-ba-degree.webp',
  },
  {
    id: 'fazil-arabic',
    degree: 'Fazil Arabic (Languages Examination)',
    institution: 'Board of Intermediate & Secondary Education (BISE), Lahore',
    location: 'Lahore, Pakistan',
    period: 'Annual Examination 2006',
    score: '314 / 600 (2nd Division)',
    highlight: 'Six Specialized Papers in Classical Arabic Literature & Grammar',
    category: 'Board & Foundation',
    certificateImage: '/images/cert-fazil-arabic.webp',
  },
  {
    id: 'hifz-sanad',
    degree: 'Sanad-e-Fazilat in Hifz-ul-Quran & Tajweed-o-Qira’at',
    institution: 'Dar-ul-Uloom Muhammadia Ghousia, Data Nagar, Badami Bagh',
    location: 'Lahore, Pakistan',
    period: '2003 – 2005 (Issued December 30, 2008)',
    score: 'Certified Hafiz & Qari',
    highlight: 'Complete Memorization of the Holy Quran with Applied Tajweed',
    category: 'Islamic Sanad',
    certificateImage: '/images/cert-hifz-sanad.webp',
  },
  {
    id: 'intermediate-matric',
    degree: 'Intermediate (F.A. Humanities) & Matriculation (Science)',
    institution: 'BISE Lahore & Govt. High School Manawala (Sheikhupura)',
    location: 'Lahore & Manawala, Pakistan',
    period: '1999 (Matric) & 2005 (F.A.)',
    score: 'F.A. 668/1100 (Grade B) • Matric Science 464/850',
    highlight: 'High Distinctions in Arabic (154/200) & Islamic Studies (133/200)',
    category: 'Board & Foundation',
    certificateImage: '/images/cert-12th-result.webp',
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'ncbae-lahore',
    role: 'Assistant Professor, Department of Islamic Studies',
    institution: 'National College of Business Administration & Economics (NCBA&E)',
    department: 'Department of Islamic Studies (DHA Campus)',
    location: 'DHA Campus, Lahore, Pakistan',
    period: 'July 11, 2023 – Present',
    status: 'Current',
    referenceNote: 'Verified Service Certificate Ref: HR/06102026-1 (Oct 06, 2026)',
    summary:
      'Teaching university-level courses in Islamic Studies, Ethics, Seerah, and Contemporary Islamic Thought at NCBA&E DHA Campus while mentoring undergraduate and graduate students.',
    responsibilities: [
      'Deliver university lectures in Islamic Studies, Comparative Ethics, and Quranic & Hadith Sciences.',
      'Maintain strong academic rigor, collaborative faculty collegiality, and student mentorship.',
      'Bridge classical Islamic textual methodology with critical modern university discourse.',
    ],
    certificateImage: '/images/cert-ncbae-experience.webp',
  },
  {
    id: 'jamia-shere-rabbani',
    role: 'Principal (Vice Chancellor & Dean)',
    institution: 'Jamia Sher-e-Rabbani',
    department: 'Executive Academic & Seminary Leadership',
    location: 'Manawala, District Sheikhupura, Pakistan',
    period: 'June 20, 2022 – Present',
    status: 'Current',
    referenceNote: 'Official Experience Certificate Issued Oct 05, 2026',
    summary:
      'Leading comprehensive religious and contemporary academic programs at Jamia Sher-e-Rabbani Manawala, overseeing curriculum architecture, faculty development, Hifz, Tajweed, Dars-e-Nizami, and Takhassus fil Fiqh.',
    responsibilities: [
      'Oversee holistic institutional governance as Principal, Vice Chancellor, and Dean of Islamic Studies.',
      'Integrate HEC-aligned contemporary subjects with authentic Wafaq-ul-Madaris Dars-e-Nizami syllabi.',
      'Guide student character building, scholarly research theses (Maqalat), and community outreach.',
    ],
    certificateImage: '/images/cert-jamia-experience.webp',
  },
  {
    id: 'govt-high-school',
    role: 'Permanent Teacher',
    institution: 'Education Department, Government High School Wali Pur Bura',
    department: 'School Education Department, Punjab',
    location: 'Wali Pur Bura, District Nankana Sahib, Pakistan',
    period: 'July 24, 2009 – Present (17+ Years)',
    status: 'Current',
    referenceNote: 'Official Service Certificate Ref #56 (EMIS Code: 35530037)',
    summary:
      'Over seventeen years of continuous permanent public-sector educational service delivering classroom instruction, moral mentorship, and disciplined academic administration.',
    responsibilities: [
      'Permanent teaching appointment under the Punjab Education Department since July 2009.',
      'Curriculum execution, examination assessment, and holistic student discipline and character formation.',
      'Applied B.Ed. and M.Ed. instructional methodologies in secondary education.',
    ],
    certificateImage: '/images/cert-govt-school-experience.webp',
  },
  {
    id: 'mcmt-manawala',
    role: 'Lecturer',
    institution: 'Minhaj College of Management & Technology (MCMT)',
    department: 'College Faculty',
    location: 'Manawala, District Sheikhupura, Pakistan',
    period: 'Academic Tenure (Verified Ref: MCM/139/26)',
    status: 'Completed / Visiting',
    referenceNote: 'Official Experience Certificate Ref: MCM/139/26 (Oct 06, 2026)',
    summary:
      'Served as Lecturer at MCMT Manawala contributing to collegiate teaching excellence, positive learning environments, and student character development.',
    responsibilities: [
      'Taught college-level courses with high professional commitment and pedagogical clarity.',
      'Contributed actively to students’ academic advancement and ethical formation.',
    ],
    certificateImage: '/images/cert-mcmt-experience.webp',
  },
];

export const RESEARCH_HIGHLIGHTS: ResearchItem[] = [
  {
    id: 'phd-dissertation',
    level: 'Ph.D. Doctoral Dissertation (GCUF)',
    title: 'Mustadrak Hakim ki Rawayaat Seerat (Tehqiqi Mutalia)',
    institution: 'Government College University Faisalabad (Department of Islamic Studies & Arabic)',
    year: '2020 (Session 2014–2017)',
    outcome: 'Qualified • Doctoral Degree Conferred (CGPA 3.28 / 4.00)',
    abstract:
      'An analytical and critical research study of the Prophetic Biography (Seerat-un-Nabi ﷺ) narrations recorded in Imam Abu Abdullah al-Hakim al-Naysaburi’s seminal Hadith compilation al-Mustadrak ala al-Sahihayn, evaluating isnad chains, historiographical context, and classical Muhaddithin critiques.',
    keyTopics: [
      'Isnad & Matn Critique in Seerah Historiography',
      'Imam al-Hakim’s Methodology & al-Dhahabi’s Talkhis Observations',
      'Hadith Sciences (Uloom-ul-Hadith) & Sirah Chronology',
      'Primary Arabic Textual Verification (Takhrij)',
    ],
  },
  {
    id: 'mphil-research',
    level: 'M.Phil. Research Thesis & Viva Voce (MUL)',
    title: 'Graduate Thesis in Islamic Studies (Uloom-ul-Quran, Hadith & Fiqh)',
    institution: 'Minhaj University Lahore (Department of Islamic Studies)',
    year: '2014 (Session 2009–2011)',
    outcome: 'GPA 4.00 in Thesis/Viva Voce (172/200) • Overall 3.56 CGPA',
    abstract:
      'Completed rigorous graduate coursework and a top-graded research thesis demonstrating proficiency in Islamic Research Methodology, Quranic exegesis, Hadith criticism, Islamic jurisprudence, and contemporary Muslim thought.',
    keyTopics: [
      'Usul al-Tafsir & Quranic Hermeneutics',
      'Principles of Islamic Research Methodology',
      'Comparative Fiqh & Contemporary Issues',
      'Classical Arabic Literary Analysis',
    ],
  },
  {
    id: 'almia-thesis',
    level: 'Shahadat-ul-Almia Research Monographs (Maqalat)',
    title: 'Classical Jurisprudence & Hadith Analysis Monographs',
    institution: 'Dar-ul-Uloom Muhammadia Ghousia Bhera & Tanzeem-ul-Madaris Pakistan',
    year: '2006 & 2009',
    outcome: '70/100 Thesis Score (First Division) & Al-Mumtaz Grade',
    abstract:
      'Authored formal classical Arabic/Urdu seminary research monographs covering Sihah Sittah Hadith collections and Usul al-Fiqh prior to entering university postgraduate research.',
    keyTopics: [
      'Sahih al-Bukhari & Sahih Muslim Commentary',
      'Principles of Hadith Transmission',
      'Hanafi Usul al-Fiqh & Legal Maxims',
    ],
  },
];

export const RESEARCH_DOMAINS = [
  {
    title: 'Seerat-un-Nabi ﷺ & Hadith Criticism',
    description:
      'Authentication, chain analysis (Jarh wa Ta’dil), and historical synthesis of Prophetic narrations across Mustadrak al-Hakim and classical Hadith canons.',
  },
  {
    title: 'Uloom-ul-Quran & Tafseer',
    description:
      'Principles of Quranic sciences, contextual exegesis, and pedagogical application of Quranic teachings in university education.',
  },
  {
    title: 'Tasawwuf & Post-Modernity',
    description:
      'Examining classical Islamic spirituality, ethical purification (Tazkiyah), and spiritual resilience in contemporary post-modern society.',
  },
  {
    title: 'Interfaith Theology (Islam & Christianity)',
    description:
      'Comparative theological dialogue and textual analysis across Abrahamic scriptural traditions and foundational doctrines.',
  },
  {
    title: 'Human Rights & Islamic Jurisprudence',
    description:
      'Comparative perspectives between Islamic legal principles (Maqasid al-Shariah) and contemporary international human rights frameworks.',
  },
  {
    title: 'Islamic Educational Pedagogy',
    description:
      'Curriculum development, textbook design, and teacher training integrating religious seminaries with modern pedagogical standards (M.Ed./B.Ed.).',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'numl-english',
    title: 'English Short Summer Course (Level I)',
    issuer: 'National University of Modern Languages (NUML), Islamabad',
    period: 'June 19, 2014 – July 23, 2014 (5 Weeks)',
    summary:
      'Completed intensive academic English language training conducted by the Directorate of Academics, NUML Islamabad.',
    image: '/images/cert-numl-english.webp',
  },
  {
    id: 'chinese-language-pjcc',
    title: 'Chinese Language Course (Student Card)',
    issuer: 'Punjab Jiangsu Cultural Center (Govt. of the Punjab), Lahore',
    period: 'Valid up to February 2016',
    summary:
      'Enrolled in Mandarin Chinese language studies at Punjab Jiangsu Cultural Center, Qaddafi Stadium, Lahore.',
    image: '/images/cert-chinese-language.webp',
  },
  {
    id: 'nts-test',
    title: 'National Testing Service (NTS) Assessment',
    issuer: 'National Testing Service (NTS), Pakistan',
    period: 'Roll No. 2003',
    summary:
      'Qualified National Testing Service standardized academic assessment (Score: 68).',
    image: '/images/cert-nts-result.webp',
  },
  {
    id: 'computer-dcp',
    title: 'Computer Diploma (D.C.P.) — Certificate of Honour',
    issuer: 'Al-Karam Computer Lab, Dar-ul-Uloom Muhammadia Ghousia, Bhera',
    period: 'September 15, 2001 – April 15, 2002',
    summary:
      'Seven-month diploma covering software applications, hardware installation, MS Office, InPage (Urdu publishing), and typing.',
    image: '/images/cert-computer-diploma.webp',
  },
];

export const CREDENTIAL_GALLERY: CredentialGalleryItem[] = [
  // --- 1. UNIVERSITY DEGREES & TRANSCRIPTS (8) ---
  {
    id: 'gal-phd',
    title: 'Ph.D. in Islamic Studies Degree',
    issuer: 'Government College University Faisalabad (GCUF)',
    year: '2020 (Session 2014–2017)',
    category: 'University Degrees & Transcripts',
    image: '/images/cert-phd-degree.webp',
    caption: 'Doctor of Philosophy in Islamic Studies • CGPA 3.28 / 4.00',
  },
  {
    id: 'gal-phd-transcript',
    title: 'Ph.D. Official Academic Transcript',
    issuer: 'Government College University Faisalabad (GCUF)',
    year: 'Issued Dec 15, 2020',
    category: 'University Degrees & Transcripts',
    image: '/images/cert-phd-transcript.webp',
    caption:
      'Reg. 2014-GCUF-010318 • Coursework & Doctoral Thesis Qualified (CGPA 3.28 / 69.17%)',
  },
  {
    id: 'gal-mphil',
    title: 'M.Phil. in Islamic Studies Degree',
    issuer: 'Minhaj University Lahore (MUL)',
    year: '2014 (Session 2009–2011)',
    category: 'University Degrees & Transcripts',
    image: '/images/cert-mphil-degree.webp',
    caption: 'CGPA 3.56 / 4.00 (80.00%, Grade B+) • Thesis GPA 4.00',
  },
  {
    id: 'gal-mphil-transcript',
    title: 'M.Phil. Official Transcript',
    issuer: 'Minhaj University Lahore (MUL)',
    year: 'Issued Aug 06, 2014',
    category: 'University Degrees & Transcripts',
    image: '/images/cert-mphil-transcript.webp',
    caption:
      '800 / 1000 (80%, CGPA 3.56, Grade B+) • Thesis/Viva Voce 172/200 (GPA 4.00) • 32 Credit Hours',
  },
  {
    id: 'gal-med-transcript',
    title: 'M.Ed. (Teacher Education) Transcript / Result Card',
    issuer: 'Allama Iqbal Open University (AIOU), Islamabad',
    year: 'Result Declared Mar 14, 2012',
    category: 'University Degrees & Transcripts',
    image: '/images/cert-med-transcript.webp',
    caption:
      'Master of Education (Teacher Education) • 36 Credit Hours • 733 / 1200 (61%, Grade B)',
  },
  {
    id: 'gal-bed-result',
    title: 'B.Ed. (Bachelor of Education) Result Card',
    issuer: 'Allama Iqbal Open University (AIOU), Islamabad',
    year: 'Result Declared Feb 10, 2010',
    category: 'University Degrees & Transcripts',
    image: '/images/cert-bed-result.webp',
    caption:
      'Bachelor of Education • 577 / 900 (64%, Grade B) • Workshop & Teaching Practice: 97 / 100',
  },
  {
    id: 'gal-ba',
    title: 'Bachelor of Arts (B.A.) Degree',
    issuer: 'University of the Punjab, Lahore',
    year: '2007 (Issued May 31, 2010)',
    category: 'University Degrees & Transcripts',
    image: '/images/cert-ba-degree.webp',
    caption: 'First Division (487 / 800) with distinction in Arabic & Islamic Studies',
  },
  {
    id: 'gal-ba-result',
    title: 'Bachelor of Arts (B.A.) Result Intimation Card',
    issuer: 'University of the Punjab, Lahore',
    year: 'Dated Dec 29, 2007',
    category: 'University Degrees & Transcripts',
    image: '/images/cert-ba-result.webp',
    caption:
      'First Division (487 / 800) • Arabic 167/200, Islamic Studies 121/200, Persian 85/100',
  },

  // --- 2. ISLAMIC SANADS, MUFTI & BOARDS (17) ---
  {
    id: 'gal-mufti-final',
    title: 'Shahadat-ul-Takhassus fil Fiqh wal Ifta (Mufti Course — Final)',
    issuer: 'Wafaq-ul-Madaris al-Islamia al-Rizvia Pakistan',
    year: 'Issued Feb 24, 2025 (1446 AH)',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-mufti-final-result.webp',
    caption:
      'Reg. 2407717555 • 1013 / 1200 (Mumtaz ma’a al-Sharaf / Distinction with Honor) • CNIC protected',
  },
  {
    id: 'gal-mufti-year1',
    title: 'Shahadat-ul-Takhassus fil Fiqh wal Ifta (Mufti Course — Year 1)',
    issuer: 'Wafaq-ul-Madaris al-Islamia al-Rizvia Pakistan',
    year: 'Issued Jul 04, 2024 (1445 AH)',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-mufti-year1-result.webp',
    caption:
      'Saal Awwal • 518 / 600 (Tarikh Usul-e-Fiqh 98/100, Usul al-Tahqiq 90/100) • CNIC protected',
  },
  {
    id: 'gal-sanad-tajweed',
    title: 'Shahadat-ul-Tajweed wal-Qira’at (Sanad)',
    issuer: 'Wafaq-ul-Madaris al-Islamia al-Rizvia Pakistan',
    year: 'Issued Oct 15, 2026 (1448 AH)',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-sanad-tajweed-qiraat.webp',
    caption:
      'Serial 10566 • 413 / 500 (Mumtaz ma’a al-Sharaf) • Qira’at of Imam Asim al-Kufi (Riwayat Hafs)',
  },
  {
    id: 'gal-hec',
    title: 'HEC M.A. Equivalence Certificate',
    issuer: 'Higher Education Commission (HEC), Islamabad',
    year: 'August 18, 2010',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-hec-equivalence.webp',
    caption:
      'Ref: 8-16/HEC/A&A/2010/5485 • Shahadat-ul-Almia recognized as equivalent to M.A. Arabic & Islamic Studies',
  },
  {
    id: 'gal-hadith-ijazah',
    title: 'Shahadat-ul-Ijazah li-Riwayat al-Hadith al-Sharif (Sanad-e-Hadith)',
    issuer: 'Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif (Sargodha)',
    year: 'Issued Jul 07, 2009',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-sanad-hadith-ijazah.webp',
    caption:
      'Formal Hadith Transmission Authorization Chain via Justice Pir Muhammad Karam Shah al-Azhari & al-Azhar/Haramayn scholars',
  },
  {
    id: 'gal-almia-bhera-degree',
    title: 'Al-Shahadat-ul-Almiyya Degree / Sanad (Bhera Sharif)',
    issuer: 'Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif (Sargodha)',
    year: 'April 2009 (Issued Jul 07, 2009)',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-almia-bhera-degree.webp',
    caption:
      'Serial No. 1672 • First Division (423 / 700) • Signed by Raees Pir Muhammad Amin-ul-Hasanat Shah',
  },
  {
    id: 'gal-almia',
    title: 'Shahadat-ul-Almia Degree (Sanad — Tanzeem-ul-Madaris)',
    issuer: 'Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan',
    year: '2006 / 1427 AH',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-almia-degree.webp',
    caption:
      'Grade Al-Mumtaz (Distinction) • Dar-ul-Uloom Jamia Hanfia Ghousia, Lahore',
  },
  {
    id: 'gal-almia-tanzim-result',
    title: 'Shahadat-ul-Almia Result Card (Tanzeem-ul-Madaris)',
    issuer: 'Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan, Lahore',
    year: 'Issued Nov 30, 2006',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-almia-tanzim-result.webp',
    caption:
      '452 / 700 (Grade Al-Mumtaz) • Sihah Sittah, Muwatta Imam Malik & Maqala',
  },
  {
    id: 'gal-almia-bhera-result',
    title: 'Shahadat-ul-Almia Result Card (Bhera Sharif)',
    issuer: 'Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif (Sargodha)',
    year: 'Issued Jun 22, 2009',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-almia-bhera-result.webp',
    caption:
      '423 / 700 (First Division) • Bukhari, Muslim, Tirmidhi, Usul al-Hadith/Fiqh & Maqala 70/100',
  },
  {
    id: 'gal-faraghat-sherakot',
    title: 'Shahadat-ul-Faragh (Sanad-e-Faraghat — Dars-e-Nizami)',
    issuer: 'Al-Jamia al-Hanfia al-Ghousia, Shera Kot, Lahore',
    year: 'Reg. R.P. 1054',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-sanad-faraghat-sherakot.webp',
    caption:
      'Official Dars-e-Nizami Graduation Sanad authorizing teaching of Islamic sciences, preaching, and scholarly guidance',
  },
  {
    id: 'gal-fazil-bhera',
    title: 'Al-Ijazat-ul-Aaliya (Sanad Fazil Arabic — Bhera Sharif)',
    issuer: 'Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif (Sargodha)',
    year: 'September 2005 (Rajab 1426 AH)',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-sanad-fazil-bhera.webp',
    caption: 'Reg. 000552 • Roll 1312 • 424 / 700 (Grade Jayyid)',
  },
  {
    id: 'gal-adeeb-bhera',
    title: 'Al-Shahadat-ul-Thanawiyya al-Khassa (Sanad Adeeb Arabi)',
    issuer: 'Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif (Sargodha)',
    year: 'July 2003 (Exam 2002 / 1423 AH)',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-sanad-adeeb-bhera.webp',
    caption: 'Reg. 000302 • Roll 523 • 442 / 700 in Classical Arabic & Islamic Sciences',
  },
  {
    id: 'gal-hifz',
    title: 'Sanad Hifz-ul-Quran & Tajweed-o-Qira’at',
    issuer: 'Dar-ul-Uloom Muhammadia Ghousia, Data Nagar, Lahore',
    year: '2003–2005 (Issued Dec 30, 2008)',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-hifz-sanad.webp',
    caption:
      'Sanad-e-Fazilat for complete memorization & applied Qira’at of the Holy Quran',
  },
  {
    id: 'gal-fazil-bise-sanad',
    title: 'Fazil Arabic Official Diploma / Sanad (BISE Lahore)',
    issuer: 'Board of Intermediate & Secondary Education (BISE), Lahore',
    year: 'Issued Aug 28, 2006',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-sanad-fazil-bise.webp',
    caption: 'Roll No. 150901 • Official BISE Lahore Fazil Arabic Diploma Sanad (Annual 2006)',
  },
  {
    id: 'gal-fazil-arabic',
    title: 'Fazil Arabic (Languages Examination) Result Card',
    issuer: 'Board of Intermediate & Secondary Education (BISE), Lahore',
    year: 'Annual Examination 2006',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-fazil-arabic.webp',
    caption:
      'Roll No. 150901 • 314 / 600 across six specialized Classical Arabic papers',
  },
  {
    id: 'gal-12th-result',
    title: 'Intermediate (F.A. Humanities) Result Card',
    issuer: 'Board of Intermediate & Secondary Education (BISE), Lahore',
    year: 'August 20, 2005',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-12th-result.webp',
    caption:
      '668 / 1100 (Grade B) • High distinctions in Arabic (154/200) & Islamic Studies (133/200)',
  },
  {
    id: 'gal-10th-result',
    title: 'Matriculation (Secondary School Science) Result Card',
    issuer: 'BISE Lahore • Govt. High School Manawala (Sheikhupura)',
    year: 'June 28, 1999',
    category: 'Islamic Sanads, Mufti & Boards',
    image: '/images/cert-10th-result.webp',
    caption:
      'Annual Examination 1999 (Science Group, Regular) • 464 / 850 (Mathematics 78/100)',
  },

  // --- 3. OFFICIAL VERIFICATIONS (7) ---
  {
    id: 'gal-verify-phd-gcuf',
    title: 'Ph.D. Islamic Studies Official HEC Verification Letter',
    issuer: 'Controller of Examinations, GC University Faisalabad (GCUF)',
    year: 'Dated Sep 16, 2021',
    category: 'Official Verifications',
    image: '/images/cert-verify-phd-gcuf.webp',
    caption:
      'Ref: GCUF/CE/DC/21/3711 • Official authentication to Director General (A&A), HEC Islamabad (CGPA 3.28/4.00)',
  },
  {
    id: 'gal-verify-mphil-mul',
    title: 'M.Phil. Islamic Studies Official Verification Letter',
    issuer: 'Controller of Examinations, Minhaj University Lahore (MUL)',
    year: 'Dated May 20, 2014',
    category: 'Official Verifications',
    image: '/images/cert-verify-mphil-mul.webp',
    caption:
      'Ref: MUL/CE/1755/05/2014 • Official verification of M.Phil. Islamic Studies & Transcript No. 03608',
  },
  {
    id: 'gal-verify-ba-pu',
    title: 'Bachelor of Arts (B.A.) Official Qualification Verification',
    issuer: 'Controller of Examinations, University of the Punjab, Lahore',
    year: 'Dated Mar 02 / 18, 2010',
    category: 'Official Verifications',
    image: '/images/cert-verify-ba-pu.webp',
    caption:
      'Ref: 3233-V • Reg. 2007-z-4820 • Officially verified First Division (487 / 800)',
  },
  {
    id: 'gal-verify-almia-tanzim',
    title: 'Verification of Shahadat-ul-Almia Degree (Tasdeeq Nama)',
    issuer: 'Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan, Lahore',
    year: 'Dated Apr 06, 2010',
    category: 'Official Verifications',
    image: '/images/cert-verify-almia-tanzim.webp',
    caption:
      'Ref: T-1352/10 • Official verification of Almia Annual 2006 / 1427 AH (452/700, Grade Mumtaz)',
  },
  {
    id: 'gal-verify-almia-bhera',
    title: 'Al-Shahadat-ul-Almiyya Official Degree Verification (Bhera)',
    issuer: 'Degree Section, Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif',
    year: 'Degree No. 1672',
    category: 'Official Verifications',
    image: '/images/cert-verify-almia-bhera.webp',
    caption:
      'Official Degree Section verification confirming Al-Shahadat-ul-Almiyya Degree No. 1672',
  },
  {
    id: 'gal-verify-fazil-bhera',
    title: 'Al-Shahadat-ul-Aaliya (Fazil) Official Verification (Bhera)',
    issuer: 'Degree Section, Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif',
    year: 'Degree No. 000552',
    category: 'Official Verifications',
    image: '/images/cert-verify-fazil-bhera.webp',
    caption:
      'Official Degree Section verification confirming Al-Shahadat-ul-Aaliya Degree No. 000552',
  },
  {
    id: 'gal-verify-adeeb-bhera',
    title: 'Al-Shahadat-ul-Thanawiyya al-Khassa Verification (Bhera)',
    issuer: 'Degree Section, Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif',
    year: 'Degree No. 00302',
    category: 'Official Verifications',
    image: '/images/cert-verify-adeeb-bhera.webp',
    caption:
      'Official Degree Section verification confirming Thanawiyya al-Khassa (Adeeb Arabi) Degree No. 00302',
  },

  // --- 4. EXPERIENCE & CERTIFICATIONS (8) ---
  {
    id: 'gal-ncbae',
    title: 'Assistant Professor Experience Certificate (NCBA&E)',
    issuer: 'National College of Business Administration & Economics (NCBA&E), DHA Lahore',
    year: 'July 11, 2023 – Present',
    category: 'Experience & Certifications',
    image: '/images/cert-ncbae-experience.webp',
    caption:
      'Ref: HR/06102026-1 • Certified service as Assistant Professor, Dept. of Islamic Studies (CNIC protected)',
  },
  {
    id: 'gal-jamia',
    title: 'Principal Experience Certificate (Jamia Sher-e-Rabbani)',
    issuer: 'Jamia Sher-e-Rabbani, Manawala',
    year: 'June 20, 2022 – Present',
    category: 'Experience & Certifications',
    image: '/images/cert-jamia-experience.webp',
    caption:
      'Certified service in the capacity of Principal at Jamia Sher-e-Rabbani',
  },
  {
    id: 'gal-govt-school',
    title: '17+ Years Permanent Teacher Service Certificate',
    issuer: 'Education Dept., Govt. High School Wali Pur Bura (Nankana Sahib)',
    year: 'July 24, 2009 – Present',
    category: 'Experience & Certifications',
    image: '/images/cert-govt-school-experience.webp',
    caption:
      'Ref #56 • EMIS Code: 35530037 • Permanent Teacher since July 2009 (CNIC protected)',
  },
  {
    id: 'gal-mcmt',
    title: 'Lecturer Experience Certificate (MCMT)',
    issuer: 'Minhaj College of Management & Technology (MCMT), Manawala',
    year: 'Ref: MCM/139/26',
    category: 'Experience & Certifications',
    image: '/images/cert-mcmt-experience.webp',
    caption: 'Official experience certificate as Lecturer at MCMT Manawala',
  },
  {
    id: 'gal-chinese-lang',
    title: 'Chinese Language Course Student Card (PJCC Lahore)',
    issuer: 'Punjab Jiangsu Cultural Center (Govt. of the Punjab), Lahore',
    year: 'Valid up to Feb 2016',
    category: 'Experience & Certifications',
    image: '/images/cert-chinese-language.webp',
    caption:
      'Government of the Punjab • Student Chinese Language Card, Qaddafi Stadium Lahore (CNIC protected)',
  },
  {
    id: 'gal-nts-result',
    title: 'National Testing Service (NTS) Result Slip',
    issuer: 'National Testing Service (NTS), Pakistan',
    year: 'Roll No. 2003',
    category: 'Experience & Certifications',
    image: '/images/cert-nts-result.webp',
    caption: 'Official NTS standardized testing result verification slip (Score: 68)',
  },
  {
    id: 'gal-numl',
    title: 'English Language Course Certificate (NUML)',
    issuer: 'National University of Modern Languages (NUML), Islamabad',
    year: 'June – July 2014',
    category: 'Experience & Certifications',
    image: '/images/cert-numl-english.webp',
    caption: 'English Short Summer Course (Level I) • Serial No. 05',
  },
  {
    id: 'gal-computer',
    title: 'Computer Diploma (D.C.P.) Certificate of Honour',
    issuer: 'Al-Karam Computer Lab, Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif',
    year: '2001 – 2002',
    category: 'Experience & Certifications',
    image: '/images/cert-computer-diploma.webp',
    caption:
      'Software applications, hardware installation, MS Office, and Urdu/English typesetting',
  },
];

export const PUBLISHED_ARTICLES: PublishedArticle[] = [
  {
    id: 'art-cjssr-june-2025',
    slug: 'ai-in-islamic-studies-cjssr-2025',
    shortLabel: 'AI in Islamic Studies',
    title:
      'Methodological and Jurisprudential Review of the Use of Artificial Intelligence in Islamic Studies: A Perspective on Research Methodology',
    urduTitle:
      'علومِ اسلامیہ میں مصنوعی ذہانت (Artificial Intelligence) کے استعمال کا منہجی و فقہی جائزہ (تحقیقی طریقہ کار کے تناظر میں)',
    authors: [
      {
        name: 'Liaqat Ali Qadri',
        affiliation: 'Ph.D. Scholar, Islamic Studies, NCBA&E Lahore',
      },
      {
        name: 'Dr. Farooq Ali',
        affiliation: 'Assistant Professor, Department of Islamic Studies, NCBA&E DHA Campus, Lahore',
        isPrimaryProfile: true,
      },
    ],
    journal: 'Contemporary Journal of Social Science Review (CJSSR)',
    journalShort: 'CJSSR',
    recognition: 'Peer-Reviewed Social Science Journal • ISSN Verified',
    volumeIssue: 'Vol. 03, No. 02 (2025)',
    publishedDate: 'June 2025',
    year: '2025',
    pages: 'pp. 1–22',
    pageCount: 22,
    issn: 'ISSN (E): 3006-1466 • ISSN (P): 3006-1458',
    language: 'Urdu (English Abstract)',
    category: 'Contemporary Fiqh & AI',
    abstract:
      'Artificial Intelligence (AI) has emerged as one of the most transformative technologies of the twenty-first century, significantly influencing academic disciplines including Islamic Studies. This study critically examines AI in Islamic Studies from the perspectives of Islamic research methodology (Manhaj al-Bahth) and Islamic jurisprudence (Fiqh). Exploring opportunities in Qur’anic studies, Hadith sciences, Fiqh, Tafsir, Arabic processing, and digital manuscript analysis, the research concludes that AI is fundamentally permissible (Mubah) as a supportive research assistant under qualified scholarly supervision—while emphasizing that machine outputs must always be verified against authentic primary Islamic sources and cannot replace human scholarly judgment in deriving rulings or issuing fatwas.',
    keywords: [
      'Artificial Intelligence',
      'Islamic Studies',
      'Research Methodology',
      'Islamic Jurisprudence (Fiqh)',
      'Tafsir & Hadith',
      'Academic Ethics',
      'Digital Humanities',
    ],
    pdfPath: '/articles/ai-in-islamic-studies-cjssr-june-2025.pdf',
    downloadFileName: 'Dr-Farooq-Ali-AI-in-Islamic-Studies-CJSSR-June-2025.pdf',
    fileSizeLabel: '915 KB',
    citationApa:
      'Qadri, L. A., & Ali, F. (2025). Methodological and jurisprudential review of the use of Artificial Intelligence in Islamic Studies: A perspective on research methodology. Contemporary Journal of Social Science Review (CJSSR), 3(2), 1–22.',
  },
  {
    id: 'art-cjssr-march-2025',
    slug: 'governance-justice-islamic-chinese-cjssr-2025',
    shortLabel: 'Islamic & Chinese Governance',
    title:
      'A Comparative Study of the Systems of Governance and Justice in Islamic and Chinese Civilizations: A Historical and Intellectual Perspective',
    urduTitle:
      'اسلامی اور چینی تہذیب میں نظامِ حکمرانی اور عدل کا تقابلی مطالعہ: تاریخی و فکری تناظر میں',
    authors: [
      {
        name: 'Liaqat Ali Qadri',
        affiliation: 'Ph.D. Scholar, Islamic Studies, NCBA&E Lahore',
      },
      {
        name: 'Dr. Farooq Ali',
        affiliation: 'Assistant Professor, Department of Islamic Studies, NCBA&E DHA Campus, Lahore',
        isPrimaryProfile: true,
      },
    ],
    journal: 'Contemporary Journal of Social Science Review (CJSSR)',
    journalShort: 'CJSSR',
    recognition: 'Peer-Reviewed Social Science Journal • ISSN Verified',
    volumeIssue: 'Vol. 03, No. 01 (2025)',
    publishedDate: 'March 2025',
    year: '2025',
    pages: 'pp. 1–26',
    pageCount: 26,
    issn: 'ISSN (E): 3006-1466 • ISSN (P): 3006-1458',
    language: 'Urdu (English Abstract)',
    category: 'Comparative Civilizations & Law',
    abstract:
      'This study presents a comparative historical and intellectual analysis of the systems of governance and justice in Islamic and Chinese civilizations. It investigates foundational Islamic governance principles—divine sovereignty, justice (Adl), consultation (Shura), public trust (Amanah), accountability, equality, and institutions including Qada, Hisbah, and Mazalim—alongside classical Chinese philosophical traditions of Confucianism, Legalism, and the Mandate of Heaven. The comparative findings demonstrate how both civilizations prioritized moral leadership, legal order, and social stability while resting on distinct theological and philosophical foundations.',
    keywords: [
      'Islamic Civilization',
      'Chinese Civilization',
      'Governance & Justice',
      'Shura & Accountability',
      'Confucianism',
      'Legalism',
      'Mandate of Heaven',
      'Islamic Political Thought',
    ],
    pdfPath: '/articles/governance-and-justice-islamic-chinese-cjssr-march-2025.pdf',
    downloadFileName: 'Dr-Farooq-Ali-Governance-Justice-Islamic-Chinese-CJSSR-March-2025.pdf',
    fileSizeLabel: '980 KB',
    citationApa:
      'Qadri, L. A., & Ali, F. (2025). A comparative study of the systems of governance and justice in Islamic and Chinese civilizations: A historical and intellectual perspective. Contemporary Journal of Social Science Review (CJSSR), 3(1), 1–26.',
  },
  {
    id: 'art-jibas-dec-2022',
    slug: 'hard-work-labor-seerah-jibas-2022',
    shortLabel: 'Dignity of Labor & Seerah',
    title:
      'Importance of Hard Work and Labor in the Perspective of Seerah-e-Tayyabah',
    urduTitle: 'محنت مزدوری کی اہمیت سیرتِ طیبہ ﷺ کی روشنی میں',
    authors: [
      {
        name: 'Dr. Ghulam Abbas',
        affiliation: 'Govt. H/S Nawab Bhoti, Toba Tek Singh',
      },
      {
        name: 'Dr. Tabussam Raza',
        affiliation: 'Visiting Lecturer, University of Okara',
      },
      {
        name: 'Dr. Farooq Ali',
        affiliation: 'Principal, Jamia Sher-e-Rabbani, Sheikhupura',
        isPrimaryProfile: true,
      },
    ],
    journal:
      'The International Journal of Islamic Business, Administration and Social Sciences (JIBAS)',
    journalShort: 'JIBAS',
    recognition: 'HEC Approved (Y Category) • Trilingual Quarterly Journal',
    volumeIssue: 'Vol. 02, No. 04 (Oct–Dec 2022)',
    publishedDate: 'December 30, 2022',
    year: '2022',
    pages: 'pp. 35–52',
    pageCount: 18,
    language: 'Urdu (English Abstract)',
    category: 'Seerah & Islamic Economics',
    abstract:
      'An analytical study exploring the dignity of labor, lawful earning, and professional excellence in the light of the Holy Qur’an and Seerah-e-Tayyabah (ﷺ). Examining physical, agricultural, industrial, commercial, and intellectual work as pillars of human civilization, the article highlights Prophetic injunctions safeguarding workers’ honor, fair compensation, and compassionate treatment—and presents a balanced comparative critique of Islamic labor principles alongside capitalist and socialist economic frameworks.',
    keywords: [
      'Seerah-e-Tayyabah',
      'Dignity of Labor',
      'Islamic Economics',
      'Workers’ Rights',
      'Lawful Trade & Profession',
      'Social Responsibility',
    ],
    pdfPath: '/articles/hard-work-and-labor-seerah-jibas-2022.pdf',
    downloadFileName: 'Dr-Farooq-Ali-Importance-of-Hard-Work-and-Labor-JIBAS-2022.pdf',
    fileSizeLabel: '1.14 MB',
    externalUrl: 'http://www.jibas.org/index.php/jibas/article/view/91',
    citationApa:
      'Abbas, G., Raza, T., & Ali, F. (2022). Importance of hard work and labor in the perspective of Seerah-e-Tayyabah. International Journal of Islamic Business, Administration and Social Sciences (JIBAS), 2(4), 35–52.',
  },
  {
    id: 'art-jibas-sep-2022',
    slug: 'student-rights-women-protection-seerah-jibas-2022',
    shortLabel: 'Student & Women Protection',
    title:
      'Rights of Students Especially Women Protection in the Perspective of Seerah-e-Tayyabah',
    urduTitle: 'طالبِ علم کے حقوق بالخصوص تحفظِ نسواں / طالبات: سیرتِ طیبہ کی روشنی میں',
    authors: [
      {
        name: 'Dr. Ghulam Abbas',
        affiliation: 'Govt. H/S Nawab Bhoti, Toba Tek Singh',
      },
      {
        name: 'Dr. Tabussam Raza',
        affiliation: 'Visiting Lecturer, University of Okara',
      },
      {
        name: 'Dr. Farooq Ali',
        affiliation: 'Principal, Jamia Sher-e-Rabbani, Sheikhupura',
        isPrimaryProfile: true,
      },
    ],
    journal:
      'The International Journal of Islamic Business, Administration and Social Sciences (JIBAS)',
    journalShort: 'JIBAS',
    recognition: 'HEC Approved (Y Category) • Trilingual Quarterly Journal',
    volumeIssue: 'Vol. 02, No. 03 (Jul–Sep 2022)',
    publishedDate: 'September 30, 2022',
    year: '2022',
    pages: 'pp. 77–94',
    pageCount: 18,
    language: 'Urdu (English Abstract)',
    category: 'Seerah & Educational Rights',
    abstract:
      'This research paper investigates students’ fundamental educational rights—with special focus on the dignity, honor, and protection of female students in educational institutions—through the lens of Seerat-un-Nabi (ﷺ) and the era of the Rightly Guided Caliphs. Grounded in authentic Qur’anic verses and Hadith narrations, it outlines intellectual and practical frameworks for equal educational opportunity, compassionate teacher-student mentorship, protection of minority students’ rights, and ethical character building in the modern social media era.',
    keywords: [
      'Women’s Protection',
      'Student Rights',
      'Seerat-e-Tayyaba',
      'Educational Procedures',
      'Character Building',
      'Social Media Ethics',
    ],
    pdfPath: '/articles/student-rights-women-protection-seerah-jibas-2022.pdf',
    downloadFileName: 'Dr-Farooq-Ali-Student-Rights-Women-Protection-JIBAS-2022.pdf',
    fileSizeLabel: '1.17 MB',
    externalUrl: 'http://www.jibas.org/index.php/jibas/article/view/89',
    citationApa:
      'Abbas, G., Raza, T., & Ali, F. (2022). Rights of student specially women protection in the perspective of Seerah-e-Tayyabah. International Journal of Islamic Business, Administration and Social Sciences (JIBAS), 2(3), 77–94.',
  },
  {
    id: 'art-noor-e-islam-shah-waliullah',
    slug: 'shah-waliullah-hayat-mubaraka-mahana-noor-e-islam',
    shortLabel: 'Shah Waliullah & Qur’an',
    title:
      'A Study of the Blessed Life and Qur’anic Translation Contributions of Shah Waliullah Dehlawi (RA)',
    urduTitle: 'شاہ ولی اللہ کی حیاتِ مبارکہ کا مطالعہ',
    authors: [
      {
        name: 'Dr. Farooq Ali Rabbani',
        affiliation:
          'Assistant Professor of Islamic Studies (NCBA&E) & Principal, Jamia Sher-e-Rabbani',
        isPrimaryProfile: true,
      },
    ],
    journal: 'Mahana Noor-e-Islam (Monthly Islamic Research Magazine)',
    journalShort: 'Noor-e-Islam',
    recognition: 'Published Urdu Islamic Research Magazine • Archival Scan',
    volumeIssue: 'Monthly Noor-e-Islam (Archival Publication)',
    publishedDate: 'Archival Issue',
    year: 'Featured',
    pages: 'Archival Excerpt (p. 1)',
    pageCount: 1,
    language: 'Urdu',
    category: 'Qur’anic Studies & Subcontinent Scholarship',
    abstract:
      'An analytical Urdu study authored by Dr. Farooq Ali Rabbani examining the seminal legacy of Hazrat Shah Waliullah Dehlawi (RA) and his scholarly household in translating and reviving direct understanding of the Holy Qur’an across the Indo-Pak subcontinent. Addressing the socio-political and religious decline of his era—when Qur’anic recitation had drifted toward ritual disconnected from practical guidance—the article highlights how Shah Waliullah pioneered the first complete translation of the Holy Qur’an from Arabic into Persian, the literary and administrative language of the region, enabling Muslims to reconnect with authentic Qur’anic teachings.',
    keywords: [
      'Shah Waliullah Dehlawi',
      'Qur’anic Translation',
      'Fehm-ul-Quran',
      'Indo-Pak Islamic Scholarship',
      'Persian Translation of Qur’an',
      'Mahana Noor-e-Islam',
    ],
    pdfPath: '/articles/shah-waliullah-hayat-mubaraka-mahana-noor-e-islam.pdf',
    downloadFileName:
      'Dr-Farooq-Ali-Rabbani-Shah-Waliullah-Hayat-Mubaraka-Noor-e-Islam.pdf',
    fileSizeLabel: '208 KB',
    citationApa:
      'Rabbani, F. A. Shah Waliullah ki Hayat-e-Mubaraka ka Mutalia [A study of the blessed life and Qur’anic contributions of Shah Waliullah Dehlawi]. Mahana Noor-e-Islam.',
  },
];
