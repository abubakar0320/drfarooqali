// Auto-generated Private Document Vault Catalog (Metadata Only — Files are AES-256-GCM encrypted in private-vault/)

export type VaultCategory =
  | 'Personal & Identity'
  | 'University Degrees & Transcripts'
  | 'Islamic Sanads, Mufti & Boards'
  | 'Official Verifications'
  | 'Experience & Courses'
  | 'Research PDFs & Portrait';

export interface VaultDocument {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: VaultCategory;
  downloadName: string;
  mimeType: 'image/jpeg' | 'application/pdf';
  ext: 'JPG' | 'PDF';
  sizeBytes: number;
  sizeLabel: string;
  sourceKind: 'encrypted' | 'article-pdf';
  storagePath: string;
  privateOnly: boolean;
  unredactedOriginal: boolean;
  tags: string[];
}

export const VAULT_CATEGORIES: VaultCategory[] = [
  'Personal & Identity',
  'University Degrees & Transcripts',
  'Islamic Sanads, Mufti & Boards',
  'Official Verifications',
  'Experience & Courses',
  'Research PDFs & Portrait',
];

export const VAULT_DOCUMENTS: VaultDocument[] = [
  {
    "id": "cnic-front",
    "title": "National Identity Card (CNIC) — Front Side",
    "issuer": "NADRA, Government of Pakistan",
    "year": "Personal ID",
    "category": "Personal & Identity",
    "downloadName": "Dr-Farooq-Ali-CNIC-Front.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 66942,
    "sizeLabel": "65 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/cnic-front.enc",
    "privateOnly": true,
    "unredactedOriginal": true,
    "tags": [
      "cnic",
      "id card",
      "nadra",
      "shanakhti card",
      "front",
      "identity"
    ]
  },
  {
    "id": "cnic-back",
    "title": "National Identity Card (CNIC) — Back Side",
    "issuer": "NADRA, Government of Pakistan",
    "year": "Personal ID",
    "category": "Personal & Identity",
    "downloadName": "Dr-Farooq-Ali-CNIC-Back.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 66942,
    "sizeLabel": "65 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/cnic-back.enc",
    "privateOnly": true,
    "unredactedOriginal": true,
    "tags": [
      "cnic",
      "id card",
      "nadra",
      "shanakhti card",
      "back",
      "identity"
    ]
  },
  {
    "id": "domicile-nankana",
    "title": "Certificate of Domicile — District Nankana Sahib",
    "issuer": "District Co-ordination Officer, Nankana Sahib (No. 2494)",
    "year": "June 09, 2008",
    "category": "Personal & Identity",
    "downloadName": "Dr-Farooq-Ali-Domicile-Nankana-Sahib.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 209274,
    "sizeLabel": "204 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/domicile-nankana.enc",
    "privateOnly": true,
    "unredactedOriginal": true,
    "tags": [
      "domicile",
      "nankana sahib",
      "form p1",
      "citizenship",
      "personal"
    ]
  },
  {
    "id": "domicile-sheikhupura",
    "title": "Certificate of Domicile — District Sheikhupura",
    "issuer": "District Co-ordination Officer, Sheikhupura (No. 7526SKP)",
    "year": "June 27, 2009",
    "category": "Personal & Identity",
    "downloadName": "Dr-Farooq-Ali-Domicile-Sheikhupura.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 166517,
    "sizeLabel": "163 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/domicile-sheikhupura.enc",
    "privateOnly": true,
    "unredactedOriginal": true,
    "tags": [
      "domicile",
      "sheikhupura",
      "form p1",
      "citizenship",
      "personal"
    ]
  },
  {
    "id": "nikah-nama",
    "title": "Marriage Registration Certificate (Nikah Nama — NADRA)",
    "issuer": "Government of the Punjab / Town Committee Manawala",
    "year": "Issued Dec 01, 2021",
    "category": "Personal & Identity",
    "downloadName": "Dr-Farooq-Ali-Marriage-Registration-Certificate-Nikah-Nama.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 153404,
    "sizeLabel": "150 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/nikah-nama.enc",
    "privateOnly": true,
    "unredactedOriginal": true,
    "tags": [
      "nikah nama",
      "marriage certificate",
      "mrc",
      "nadra",
      "family",
      "personal"
    ]
  },
  {
    "id": "phd-degree",
    "title": "Ph.D. in Islamic Studies Degree",
    "issuer": "Government College University Faisalabad (GCUF)",
    "year": "2020 (Session 2014–2017)",
    "category": "University Degrees & Transcripts",
    "downloadName": "Dr-Farooq-Ali-PhD-Degree-GCUF.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 609301,
    "sizeLabel": "595 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/phd-degree.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "phd",
      "doctorate",
      "gcuf",
      "islamic studies",
      "degree"
    ]
  },
  {
    "id": "phd-transcript",
    "title": "Ph.D. Official Academic Transcript",
    "issuer": "Government College University Faisalabad (GCUF)",
    "year": "Issued Dec 15, 2020",
    "category": "University Degrees & Transcripts",
    "downloadName": "Dr-Farooq-Ali-PhD-Transcript-GCUF.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 551176,
    "sizeLabel": "538 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/phd-transcript.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "phd",
      "transcript",
      "gcuf",
      "cgpa",
      "marks"
    ]
  },
  {
    "id": "mphil-degree",
    "title": "M.Phil. in Islamic Studies Degree",
    "issuer": "Minhaj University Lahore (MUL)",
    "year": "2014 (Session 2009–2011)",
    "category": "University Degrees & Transcripts",
    "downloadName": "Dr-Farooq-Ali-MPhil-Degree-MUL.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 534589,
    "sizeLabel": "522 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/mphil-degree.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "mphil",
      "minhaj university",
      "islamic studies",
      "degree"
    ]
  },
  {
    "id": "mphil-transcript",
    "title": "M.Phil. Official Academic Transcript",
    "issuer": "Minhaj University Lahore (MUL)",
    "year": "Issued Aug 06, 2014",
    "category": "University Degrees & Transcripts",
    "downloadName": "Dr-Farooq-Ali-MPhil-Transcript-MUL.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 538277,
    "sizeLabel": "526 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/mphil-transcript.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "mphil",
      "transcript",
      "minhaj university",
      "cgpa"
    ]
  },
  {
    "id": "med-transcript",
    "title": "M.Ed. (Teacher Education) Transcript / Result Card",
    "issuer": "Allama Iqbal Open University (AIOU), Islamabad",
    "year": "March 14, 2012",
    "category": "University Degrees & Transcripts",
    "downloadName": "Dr-Farooq-Ali-MEd-Transcript-AIOU.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 452797,
    "sizeLabel": "442 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/med-transcript.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "med",
      "m.ed",
      "aiou",
      "education",
      "transcript"
    ]
  },
  {
    "id": "bed-result",
    "title": "B.Ed. (Bachelor of Education) Result Card",
    "issuer": "Allama Iqbal Open University (AIOU), Islamabad",
    "year": "February 10, 2010",
    "category": "University Degrees & Transcripts",
    "downloadName": "Dr-Farooq-Ali-BEd-Result-Card-AIOU.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 405574,
    "sizeLabel": "396 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/bed-result.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "bed",
      "b.ed",
      "aiou",
      "education",
      "result card"
    ]
  },
  {
    "id": "ba-degree",
    "title": "Bachelor of Arts (B.A.) Degree",
    "issuer": "University of the Punjab, Lahore",
    "year": "2007 (Issued May 31, 2010)",
    "category": "University Degrees & Transcripts",
    "downloadName": "Dr-Farooq-Ali-BA-Degree-Punjab-University.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 495647,
    "sizeLabel": "484 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/ba-degree.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "ba",
      "bachelor",
      "punjab university",
      "pu",
      "degree"
    ]
  },
  {
    "id": "ba-result",
    "title": "Bachelor of Arts (B.A.) Result Intimation Card",
    "issuer": "University of the Punjab, Lahore",
    "year": "December 29, 2007",
    "category": "University Degrees & Transcripts",
    "downloadName": "Dr-Farooq-Ali-BA-Result-Card-Punjab-University.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 614188,
    "sizeLabel": "600 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/ba-result.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "ba",
      "result card",
      "punjab university",
      "pu"
    ]
  },
  {
    "id": "mufti-final-result",
    "title": "Shahadat-ul-Takhassus fil Fiqh wal Ifta — Mufti Course (Final, Original)",
    "issuer": "Wafaq-ul-Madaris al-Islamia al-Rizvia Pakistan",
    "year": "February 24, 2025",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Mufti-Course-Final-Result-Card-Original.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 185503,
    "sizeLabel": "181 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/mufti-final-result.enc",
    "privateOnly": false,
    "unredactedOriginal": true,
    "tags": [
      "mufti",
      "takhassus",
      "fiqh",
      "ifta",
      "result card",
      "wafaq",
      "unmasked"
    ]
  },
  {
    "id": "mufti-year1-result",
    "title": "Shahadat-ul-Takhassus fil Fiqh wal Ifta — Saal Awwal (Year 1, Original)",
    "issuer": "Wafaq-ul-Madaris al-Islamia al-Rizvia Pakistan",
    "year": "July 04, 2024",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Mufti-Course-Year1-Result-Card-Original.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 172133,
    "sizeLabel": "168 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/mufti-year1-result.enc",
    "privateOnly": false,
    "unredactedOriginal": true,
    "tags": [
      "mufti",
      "saal awwal",
      "takhassus",
      "fiqh",
      "result card",
      "wafaq",
      "unmasked"
    ]
  },
  {
    "id": "sanad-tajweed-qiraat",
    "title": "Shahadat-ul-Tajweed wal-Qira’at Sanad",
    "issuer": "Wafaq-ul-Madaris al-Islamia al-Rizvia Pakistan",
    "year": "October 15, 2026",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Sanad-Tajweed-o-Qiraat-Wafaq.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 196175,
    "sizeLabel": "192 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/sanad-tajweed-qiraat.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "tajweed",
      "qiraat",
      "sanad",
      "wafaq",
      "quran"
    ]
  },
  {
    "id": "hec-equivalence",
    "title": "HEC M.A. Equivalence Certificate (Almia)",
    "issuer": "Higher Education Commission (HEC), Islamabad",
    "year": "August 18, 2010",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-HEC-MA-Equivalence-Certificate.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 372401,
    "sizeLabel": "364 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/hec-equivalence.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "hec",
      "equivalence",
      "ma",
      "almia"
    ]
  },
  {
    "id": "sanad-hadith-ijazah",
    "title": "Shahadat-ul-Ijazah li-Riwayat al-Hadith al-Sharif (Hadith Sanad)",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif",
    "year": "July 07, 2009",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Sanad-Ijazah-Riwayat-Hadith-Bhera.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 200085,
    "sizeLabel": "195 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/sanad-hadith-ijazah.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "hadith",
      "ijazah",
      "sanad",
      "bhera sharif",
      "riwayat"
    ]
  },
  {
    "id": "almia-bhera-degree",
    "title": "Al-Shahadat-ul-Almiyya Degree / Sanad (Bhera Sharif)",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif",
    "year": "April 2009 (Serial 1672)",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Almia-Degree-Sanad-Bhera-Sharif.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 201680,
    "sizeLabel": "197 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/almia-bhera-degree.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "almia",
      "ma arabic",
      "islamiyat",
      "bhera sharif",
      "sanad"
    ]
  },
  {
    "id": "almia-tanzim-degree",
    "title": "Shahadat-ul-Almia Degree / Sanad (Tanzeem-ul-Madaris)",
    "issuer": "Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan",
    "year": "2006 / 1427 AH",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Almia-Degree-Tanzeem-ul-Madaris.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 614396,
    "sizeLabel": "600 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/almia-tanzim-degree.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "almia",
      "tanzeem ul madaris",
      "sanad",
      "degree"
    ]
  },
  {
    "id": "almia-tanzim-result",
    "title": "Shahadat-ul-Almia Result Card (Tanzeem-ul-Madaris)",
    "issuer": "Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan",
    "year": "November 30, 2006",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Almia-Result-Card-Tanzeem-ul-Madaris.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 428502,
    "sizeLabel": "418 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/almia-tanzim-result.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "almia",
      "result card",
      "tanzeem ul madaris"
    ]
  },
  {
    "id": "almia-bhera-result",
    "title": "Shahadat-ul-Almia Result Card (Bhera Sharif)",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif",
    "year": "June 22, 2009",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Almia-Result-Card-Bhera-Sharif.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 478073,
    "sizeLabel": "467 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/almia-bhera-result.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "almia",
      "result card",
      "bhera sharif"
    ]
  },
  {
    "id": "sanad-faraghat-sherakot",
    "title": "Shahadat-ul-Faragh / Sanad-e-Faraghat (Shera Kot Lahore)",
    "issuer": "Al-Jamia al-Hanfia al-Ghousia, Shera Kot, Lahore",
    "year": "Reg. R.P. 1054",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Sanad-Faraghat-Jamia-Hanfia-Shera-Kot.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 197563,
    "sizeLabel": "193 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/sanad-faraghat-sherakot.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "faraghat",
      "sanad",
      "jamia hanfia",
      "shera kot",
      "lahore"
    ]
  },
  {
    "id": "sanad-fazil-bhera",
    "title": "Al-Ijazat-ul-Aaliya / Sanad Fazil Arabic (Bhera Sharif)",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif",
    "year": "September 2005 (Reg. 000552)",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Sanad-Fazil-Arabic-Bhera-Sharif.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 165162,
    "sizeLabel": "161 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/sanad-fazil-bhera.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "fazil",
      "aaliya",
      "arabic",
      "bhera sharif",
      "sanad"
    ]
  },
  {
    "id": "sanad-adeeb-bhera",
    "title": "Al-Shahadat-ul-Thanawiyya al-Khassa / Sanad Adeeb Arabi",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif",
    "year": "July 2003 (Reg. 000302)",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Sanad-Adeeb-Arabi-Bhera-Sharif.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 152095,
    "sizeLabel": "149 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/sanad-adeeb-bhera.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "adeeb",
      "arabi",
      "khassa",
      "bhera sharif",
      "sanad"
    ]
  },
  {
    "id": "hifz-sanad",
    "title": "Sanad-e-Fazilat Hifz-ul-Quran & Tajweed-o-Qira’at",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Data Nagar, Lahore",
    "year": "2003–2005 (Issued Dec 30, 2008)",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Sanad-Hifz-ul-Quran-Tajweed.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 478958,
    "sizeLabel": "468 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/hifz-sanad.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "hifz",
      "quran",
      "tajweed",
      "sanad",
      "data nagar"
    ]
  },
  {
    "id": "fazil-bise-sanad",
    "title": "Fazil Arabic Official Diploma / Sanad (BISE Lahore)",
    "issuer": "Board of Intermediate & Secondary Education, Lahore",
    "year": "August 28, 2006",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Sanad-Fazil-Arabic-BISE-Lahore.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 193349,
    "sizeLabel": "189 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/fazil-bise-sanad.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "fazil arabic",
      "sanad",
      "diploma",
      "bise lahore"
    ]
  },
  {
    "id": "fazil-arabic-result",
    "title": "Fazil Arabic (Languages Examination) Result Card",
    "issuer": "Board of Intermediate & Secondary Education, Lahore",
    "year": "Annual Examination 2006",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-Fazil-Arabic-Result-Card-BISE-Lahore.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 437754,
    "sizeLabel": "427 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/fazil-arabic-result.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "fazil arabic",
      "result card",
      "bise lahore"
    ]
  },
  {
    "id": "intermediate-12th",
    "title": "Intermediate (F.A. / 12th Class) Result Card",
    "issuer": "Board of Intermediate & Secondary Education, Lahore",
    "year": "August 20, 2005",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-12th-FA-Result-Card-BISE-Lahore.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 563987,
    "sizeLabel": "551 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/intermediate-12th.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "12th",
      "fa",
      "intermediate",
      "inter",
      "bise lahore",
      "result card"
    ]
  },
  {
    "id": "matric-10th",
    "title": "Matriculation (10th Science) Result Card",
    "issuer": "BISE Lahore • Govt. High School Manawala",
    "year": "June 28, 1999",
    "category": "Islamic Sanads, Mufti & Boards",
    "downloadName": "Dr-Farooq-Ali-10th-Matric-Result-Card-BISE-Lahore.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 568345,
    "sizeLabel": "555 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/matric-10th.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "10th",
      "matric",
      "science",
      "bise lahore",
      "result card"
    ]
  },
  {
    "id": "verify-phd-gcuf",
    "title": "Ph.D. Islamic Studies Official HEC Verification Letter",
    "issuer": "Controller of Examinations, GC University Faisalabad (GCUF)",
    "year": "September 16, 2021",
    "category": "Official Verifications",
    "downloadName": "Dr-Farooq-Ali-Verification-PhD-GCUF-HEC.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 163776,
    "sizeLabel": "160 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/verify-phd-gcuf.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "verification",
      "phd",
      "gcuf",
      "hec"
    ]
  },
  {
    "id": "verify-mphil-mul",
    "title": "M.Phil. Islamic Studies Official Verification Letter",
    "issuer": "Controller of Examinations, Minhaj University Lahore",
    "year": "May 20, 2014",
    "category": "Official Verifications",
    "downloadName": "Dr-Farooq-Ali-Verification-MPhil-Minhaj-University.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 141830,
    "sizeLabel": "139 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/verify-mphil-mul.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "verification",
      "mphil",
      "minhaj university"
    ]
  },
  {
    "id": "verify-ba-pu",
    "title": "Bachelor of Arts (B.A.) Official Verification Letter",
    "issuer": "Controller of Examinations, University of the Punjab",
    "year": "March 2010 (Ref 3233-V)",
    "category": "Official Verifications",
    "downloadName": "Dr-Farooq-Ali-Verification-BA-Punjab-University.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 148820,
    "sizeLabel": "145 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/verify-ba-pu.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "verification",
      "ba",
      "punjab university",
      "pu"
    ]
  },
  {
    "id": "verify-almia-tanzim",
    "title": "Shahadat-ul-Almia Official Verification (Tasdeeq Nama)",
    "issuer": "Tanzeem-ul-Madaris (Ahl-e-Sunnat) Pakistan",
    "year": "April 06, 2010 (Ref T-1352/10)",
    "category": "Official Verifications",
    "downloadName": "Dr-Farooq-Ali-Verification-Almia-Tanzeem-ul-Madaris.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 127185,
    "sizeLabel": "124 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/verify-almia-tanzim.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "verification",
      "almia",
      "tanzeem ul madaris",
      "tasdeeq"
    ]
  },
  {
    "id": "verify-almia-bhera",
    "title": "Al-Shahadat-ul-Almiyya Official Verification (Bhera)",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif",
    "year": "Degree No. 1672",
    "category": "Official Verifications",
    "downloadName": "Dr-Farooq-Ali-Verification-Almia-Bhera-Sharif.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 154705,
    "sizeLabel": "151 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/verify-almia-bhera.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "verification",
      "almia",
      "ma arabic",
      "bhera sharif"
    ]
  },
  {
    "id": "verify-fazil-bhera",
    "title": "Al-Shahadat-ul-Aaliya (Fazil) Verification (Bhera)",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif",
    "year": "Degree No. 000552",
    "category": "Official Verifications",
    "downloadName": "Dr-Farooq-Ali-Verification-Fazil-Bhera-Sharif.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 157918,
    "sizeLabel": "154 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/verify-fazil-bhera.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "verification",
      "fazil",
      "aaliya",
      "bhera sharif"
    ]
  },
  {
    "id": "verify-adeeb-bhera",
    "title": "Al-Shahadat-ul-Thanawiyya al-Khassa Verification (Bhera)",
    "issuer": "Dar-ul-Uloom Muhammadia Ghousia, Bhera Sharif",
    "year": "Degree No. 00302",
    "category": "Official Verifications",
    "downloadName": "Dr-Farooq-Ali-Verification-Adeeb-Arabi-Bhera-Sharif.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 156768,
    "sizeLabel": "153 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/verify-adeeb-bhera.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "verification",
      "adeeb",
      "khassa",
      "bhera sharif"
    ]
  },
  {
    "id": "exp-ncbae",
    "title": "NCBA&E Assistant Professor Experience Certificate (Original)",
    "issuer": "National College of Business Administration & Economics, DHA Lahore",
    "year": "July 2023 – Present",
    "category": "Experience & Courses",
    "downloadName": "Dr-Farooq-Ali-NCBAE-Experience-Certificate-Original.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 93642,
    "sizeLabel": "91 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/exp-ncbae.enc",
    "privateOnly": false,
    "unredactedOriginal": true,
    "tags": [
      "experience",
      "ncbae",
      "assistant professor",
      "service",
      "unmasked"
    ]
  },
  {
    "id": "exp-jamia",
    "title": "Jamia Sher-e-Rabbani Principal Experience Certificate",
    "issuer": "Jamia Sher-e-Rabbani, Manawala",
    "year": "June 2022 – Present",
    "category": "Experience & Courses",
    "downloadName": "Dr-Farooq-Ali-Jamia-Shere-Rabbani-Experience-Certificate.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 130415,
    "sizeLabel": "127 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/exp-jamia.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "experience",
      "jamia",
      "principal",
      "vice chancellor"
    ]
  },
  {
    "id": "exp-govt-school",
    "title": "Govt. High School Wali Pur Bura Service Certificate (Original)",
    "issuer": "Punjab Education Department (17+ Years Permanent Teacher)",
    "year": "July 2009 – Present",
    "category": "Experience & Courses",
    "downloadName": "Dr-Farooq-Ali-Govt-High-School-Service-Certificate-Original.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 285474,
    "sizeLabel": "279 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/exp-govt-school.enc",
    "privateOnly": false,
    "unredactedOriginal": true,
    "tags": [
      "experience",
      "govt high school",
      "teacher",
      "service",
      "unmasked"
    ]
  },
  {
    "id": "exp-mcmt",
    "title": "MCMT Manawala Lecturer Experience Certificate",
    "issuer": "Minhaj College of Management & Technology (MCMT)",
    "year": "Ref: MCM/139/26",
    "category": "Experience & Courses",
    "downloadName": "Dr-Farooq-Ali-MCMT-Lecturer-Experience-Certificate.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 105496,
    "sizeLabel": "103 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/exp-mcmt.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "experience",
      "mcmt",
      "lecturer",
      "minhaj college"
    ]
  },
  {
    "id": "course-chinese",
    "title": "Chinese Language Student Card — PJCC Lahore (Original)",
    "issuer": "Punjab Jiangsu Cultural Center (Govt. of the Punjab)",
    "year": "Valid up to Feb 2016",
    "category": "Experience & Courses",
    "downloadName": "Dr-Farooq-Ali-Chinese-Language-Card-PJCC-Original.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 45847,
    "sizeLabel": "45 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/course-chinese.enc",
    "privateOnly": false,
    "unredactedOriginal": true,
    "tags": [
      "chinese",
      "language",
      "pjcc",
      "punjab",
      "unmasked"
    ]
  },
  {
    "id": "test-nts",
    "title": "National Testing Service (NTS) Result Card",
    "issuer": "National Testing Service (NTS), Pakistan",
    "year": "Roll No. 2003 (Score 68)",
    "category": "Experience & Courses",
    "downloadName": "Dr-Farooq-Ali-NTS-Result-Card.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 154595,
    "sizeLabel": "151 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/test-nts.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "nts",
      "test",
      "result card"
    ]
  },
  {
    "id": "course-numl",
    "title": "English Short Summer Course Certificate (NUML)",
    "issuer": "National University of Modern Languages (NUML), Islamabad",
    "year": "June – July 2014",
    "category": "Experience & Courses",
    "downloadName": "Dr-Farooq-Ali-NUML-English-Course-Certificate.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 413160,
    "sizeLabel": "403 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/course-numl.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "numl",
      "english",
      "course",
      "certificate"
    ]
  },
  {
    "id": "course-computer",
    "title": "Computer Diploma (D.C.P.) Certificate of Honour",
    "issuer": "Al-Karam Computer Lab, Bhera Sharif",
    "year": "2001 – 2002",
    "category": "Experience & Courses",
    "downloadName": "Dr-Farooq-Ali-Computer-Diploma-DCP-Certificate.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 529201,
    "sizeLabel": "517 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/course-computer.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "computer",
      "diploma",
      "dcp",
      "certificate"
    ]
  },
  {
    "id": "article-ai-cjssr-2025",
    "title": "Published Article PDF: AI in Islamic Studies (CJSSR)",
    "issuer": "Contemporary Journal of Social Science Review • Vol. 03, No. 02",
    "year": "June 2025",
    "category": "Research PDFs & Portrait",
    "downloadName": "Dr-Farooq-Ali-AI-in-Islamic-Studies-CJSSR-June-2025.pdf",
    "mimeType": "application/pdf",
    "ext": "PDF",
    "sizeBytes": 937411,
    "sizeLabel": "915 KB",
    "sourceKind": "article-pdf",
    "storagePath": "public/articles/ai-in-islamic-studies-cjssr-june-2025.pdf",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "article",
      "pdf",
      "cjssr",
      "ai",
      "artificial intelligence",
      "research"
    ]
  },
  {
    "id": "article-governance-cjssr-2025",
    "title": "Published Article PDF: Islamic & Chinese Governance (CJSSR)",
    "issuer": "Contemporary Journal of Social Science Review • Vol. 03, No. 01",
    "year": "March 2025",
    "category": "Research PDFs & Portrait",
    "downloadName": "Dr-Farooq-Ali-Governance-Justice-Islamic-Chinese-CJSSR-March-2025.pdf",
    "mimeType": "application/pdf",
    "ext": "PDF",
    "sizeBytes": 1003130,
    "sizeLabel": "980 KB",
    "sourceKind": "article-pdf",
    "storagePath": "public/articles/governance-and-justice-islamic-chinese-cjssr-march-2025.pdf",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "article",
      "pdf",
      "cjssr",
      "governance",
      "chinese",
      "research"
    ]
  },
  {
    "id": "article-labor-jibas-2022",
    "title": "Published Article PDF: Hard Work & Labor in Seerah (JIBAS)",
    "issuer": "JIBAS (HEC Y Category) • Vol. 02, No. 04",
    "year": "December 2022",
    "category": "Research PDFs & Portrait",
    "downloadName": "Dr-Farooq-Ali-Importance-of-Hard-Work-and-Labor-JIBAS-2022.pdf",
    "mimeType": "application/pdf",
    "ext": "PDF",
    "sizeBytes": 1193640,
    "sizeLabel": "1.14 MB",
    "sourceKind": "article-pdf",
    "storagePath": "public/articles/hard-work-and-labor-seerah-jibas-2022.pdf",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "article",
      "pdf",
      "jibas",
      "seerah",
      "labor",
      "research"
    ]
  },
  {
    "id": "article-women-jibas-2022",
    "title": "Published Article PDF: Student Rights & Women Protection (JIBAS)",
    "issuer": "JIBAS (HEC Y Category) • Vol. 02, No. 03",
    "year": "September 2022",
    "category": "Research PDFs & Portrait",
    "downloadName": "Dr-Farooq-Ali-Student-Rights-Women-Protection-JIBAS-2022.pdf",
    "mimeType": "application/pdf",
    "ext": "PDF",
    "sizeBytes": 1225593,
    "sizeLabel": "1.17 MB",
    "sourceKind": "article-pdf",
    "storagePath": "public/articles/student-rights-women-protection-seerah-jibas-2022.pdf",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "article",
      "pdf",
      "jibas",
      "seerah",
      "women",
      "students",
      "research"
    ]
  },
  {
    "id": "article-shah-waliullah-noor-islam",
    "title": "Published Article PDF: Shah Waliullah ki Hayat-e-Mubaraka (Mahana Noor-e-Islam)",
    "issuer": "Mahana Noor-e-Islam • Dr. Farooq Ali Rabbani",
    "year": "Archival Publication",
    "category": "Research PDFs & Portrait",
    "downloadName": "Dr-Farooq-Ali-Rabbani-Shah-Waliullah-Hayat-Mubaraka-Noor-e-Islam.pdf",
    "mimeType": "application/pdf",
    "ext": "PDF",
    "sizeBytes": 212956,
    "sizeLabel": "208 KB",
    "sourceKind": "article-pdf",
    "storagePath": "public/articles/shah-waliullah-hayat-mubaraka-mahana-noor-e-islam.pdf",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "article",
      "pdf",
      "noor-e-islam",
      "shah waliullah",
      "quran",
      "urdu",
      "research"
    ]
  },
  {
    "id": "official-portrait",
    "title": "Dr. Farooq Ali — Official High-Res Portrait Photo",
    "issuer": "Official Academic Profile Photograph",
    "year": "High-Resolution JPG",
    "category": "Research PDFs & Portrait",
    "downloadName": "Dr-Farooq-Ali-Official-Portrait.jpg",
    "mimeType": "image/jpeg",
    "ext": "JPG",
    "sizeBytes": 151552,
    "sizeLabel": "148 KB",
    "sourceKind": "encrypted",
    "storagePath": "private-vault/official-portrait.enc",
    "privateOnly": false,
    "unredactedOriginal": false,
    "tags": [
      "photo",
      "portrait",
      "picture",
      "image",
      "dr farooq ali"
    ]
  }
];

export function getVaultDocumentById(id: string): VaultDocument | undefined {
  return VAULT_DOCUMENTS.find((doc) => doc.id === id);
}
