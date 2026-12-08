(function () {
  var LANGS = [
    { code: "mn", label: "🇲🇳 Монгол" },
    { code: "en", label: "🇺🇸 English" },
    { code: "ko", label: "🇰🇷 한국어" },
    { code: "vi", label: "🇻🇳 Tiếng Việt" },
    { code: "ru", label: "🇷🇺 Русский" },
    { code: "my", label: "🇲🇲 မြန်မာ" },
    { code: "bn", label: "🇧🇩 বাংলা" },
    { code: "uz", label: "🇺🇿 Oʻzbekcha" },
    { code: "ur", label: "🇵🇰 اردو" }
  ];

  var T = {
    mn: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "E-7-4R (Бүс нутгийн мэргэшсэн ажилтан) виз солих гарын авлага",
      sub: "E-9 · E-10 · H-2 ажилчдад зориулсан онооны систем, бүс нутаг ба бичиг баримт",
      tabs: ["1. Оноо тооцоолуур", "2. Бүс нутаг · Бичиг баримт", "3. Хүсэлт илгээх (Мессенжер)"],
      eligTitle: "✅ Үндсэн шаардлага ба хамрах хүрээ",
      eligList: [
        { t: "1) Оршин суух хугацаа", b: "Сүүлийн 10 жилд E-9, E-10, H-2 визээр 2 жил+ ажиллаж байгаа одоогийн ажилтан (хүн ам цөөрсөн бүсэд D-10 ажил хайгч боломжтой)." },
        { t: "2) Зөвлөмжийн бичиг", b: "Муж/хотын даргын зөвлөмж (хүчинтэй хугацаа 3 сар) + одоогийн 1 жил+ ажилласан компанийн зөвлөмж." },
        { t: "3) Бүс нутаг ба гэрээ", b: "Зөвлөмжийн бүсэд 3 жил+ оршин сууж ажиллах, жилийн цалин 26 сая вон+ (хөдөө аж ахуй·загас агнуур 25.89 сая+), 2 жил+ гэрээ." },
        { t: "4) Онооны болзол", b: "Нийт 300 онооноос 200+ (дундаж орлого 50+ ба солонгос хэл 50+ тус бүр заавал). 2026.12.31 хүртэл солонгос хэлний түр хөнгөлөлтөөр 150+ оноо боломжтой." }
      ],
      calcTitle: "🧮 E-7-4R Оноо тооцоолуур (300 оноо)",
      calcSub: "Өөрийн мэдээллийг сонгоод тэнцэх эсэхийг шууд шалгаарай.",
      scorePass: "✅ ТЭНЦЛЭЭ! (Үндсэн болзол 200+)",
      scoreKip: "⚠️ Солонгос хэлний түр хөнгөлөлтөөр боломжтой (150+, анхны сунгалтаар нөхнө)",
      scoreFail: "❌ Оноо дутуу байна (200+ ба орлого·хэл тус бүр 50+ шаардлагатай)",
      qInc: "① Сүүлийн 2 жилийн дундаж орлого (хамгийн ихдээ 120)",
      incOpts: [
        { id: "i0", label: "25 сая воноос доош", pts: 0 },
        { id: "i50", label: "25 сая~ (ХАА·загас 24 сая~)", pts: 50 },
        { id: "i65", label: "30 сая~", pts: 65 },
        { id: "i80", label: "35 сая~", pts: 80 },
        { id: "i95", label: "40 сая~", pts: 95 },
        { id: "i110", label: "45 сая~", pts: 110 },
        { id: "i120", label: "50 сая~", pts: 120 }
      ],
      qKor: "② Солонгос хэлний чадвар (хамгийн ихдээ 120)",
      korOpts: [
        { id: "k0", label: "Байхгүй (2026 он хүртэл түр чөлөөлөлт)", pts: 0 },
        { id: "k50", label: "2-р зэрэг / KIIP 2 шат / 41~60 оноо", pts: 50 },
        { id: "k80", label: "3-р зэрэг / KIIP 3 шат / 61~80 оноо", pts: 80 },
        { id: "k120", label: "4-р зэрэг+ / KIIP 4 шат+ / 81+ оноо", pts: 120 }
      ],
      qAge: "③ Нас (хамгийн ихдээ 60)",
      ageOpts: [
        { id: "a40", label: "19~26 нас", pts: 40 },
        { id: "a60", label: "27~33 нас", pts: 60 },
        { id: "a30", label: "34~40 нас", pts: 30 },
        { id: "a10", label: "41 нас+", pts: 10 }
      ],
      qBonus: "④ Нэмэлт оноо (олон сонголт боломжтой)",
      bonusOpts: [
        { id: "bProv", label: "Муж/хотын даргын зөвлөмж (+50)", pts: 50 },
        { id: "bCorp", label: "Ажил олгогчийн зөвлөмж (+50)", pts: 50 },
        { id: "bWork3", label: "Одоогийн газар 3~5 жил ажилласан (+20)", pts: 20 },
        { id: "bWork5", label: "Одоогийн газар 5 жил+ ажилласан (+30)", pts: 30 },
        { id: "bDep", label: "Хүн ам цөөрсөн/сум бүсэд 3 жил+ (+20)", pts: 20 },
        { id: "bLic", label: "Солонгос мэргэжлийн гэрчилгээ эсвэл диплом (+20)", pts: 20 },
        { id: "bDrv", label: "Солонгос жолооны үнэмлэх 2-р зэрэг+ (+10)", pts: 10 }
      ],
      qPen: "⑤ Хасагдах оноо (хамгийн ихдээ -50)",
      penOpts: [
        { id: "p0", label: "Зөрчил байхгүй (0)", pts: 0 },
        { id: "p5", label: "3 сая воноос доош торгууль/татварын/хилийн 1 удаа (-5)", pts: -5 },
        { id: "p10", label: "Дээрх зөрчил 2 удаа (-10)", pts: -10 },
        { id: "p15", label: "Татвар/хилийн зөрчил 3 удаа (-15)", pts: -15 },
        { id: "p20", label: "Торгууль 3 удаа+ (-20)", pts: -20 }
      ],
      goFormBtn: "📩 Нэмэлт зөвлөгөө · виз мэдүүлэх хүсэлт илгээх →",
      serviceNote: "✨ Манайх таны материалыг чанарын өндөр түвшинд бэлтгэж өгнө. Манайд хандаарай.",
      regTitle: "🗺️ 2025~2026 оны Бүс нутаг ба Хуваарилалт",
      regList: [
        { r: "Пусан (300)", d: "Дон-гү, Со-гү, Ёндо-гү" },
        { r: "Дэгү (150)", d: "Нам-гү, Со-гү" },
        { r: "Гёнги (130)", d: "Ёнчон-гүн, Гапён-гүн" },
        { r: "Ганвон (229)", d: "Самчок, Хончон, Хёнсон, Ёнвол, Госон, Янян, Чолвон" },
        { r: "Чүнбүг (311)", d: "Жэчон, Боын, Угчон, Ёндон, Гөсан, Даньян" },
        { r: "Чүннам (798)", d: "Гонжү, Бурён, Нонсан, Гымсан, Буё, Сочон, Чонъян, Есан, Тэан" },
        { r: "Жонбүг (796)", d: "Жонып, Намвон, Гимжэ, Жинъан, Мүжү, Жансү, Имшил, Сүнчан, Гучан, Буан" },
        { r: "Жоннам (386)", d: "Гүгсон, Гохын, Хвасүн, Жанхын, Ганжин, Хэнам, Ёнам, Ёнгван, Жансон, Жинду, Шинъан, Дамян, Босон" },
        { r: "Гёнбүг (781)", d: "Андун, Ёнжү, Ёнчон, Санжү, Мүнгён, Ыйсон, Чонсун, Ёнян, Ёндок, Чонду, Горён, Сонжү, Бонхва, Үлжин, Үллын" },
        { r: "Гённам (1,191)", d: "Мирян, Ыйрён, Хаман, Чаннён, Госон, Намхэ, Хадун, Санчон, Хамян, Гочан, Хапчон" }
      ],
      docTitle: "📋 Заавал бүрдүүлэх 13 бичиг баримт",
      docs: [
        { t: "1. Нэгдсэн өргөдөл (Маягт 34), паспорт, цээж зураг, ARC", d: "Үндсэн өргөдлийн багц." },
        { t: "2. Онооны өөрийн үнэлгээний хуудас", d: "Өргөдөл гаргагч өөрөө бөглөж гарын үсэг зурна." },
        { t: "3. Хувийн танилцуулга", d: "Боловсрол, гэр бүлийн мэдээлэл багтана." },
        { t: "4. Стандарт хөдөлмөрийн гэрээ (E-7-4R)", d: "Цалин 26 сая+ (ХАА/загас 25.89 сая+), 2 жил+ хүчинтэй." },
        { t: "5. Орлогын тодорхойлолт", d: "Сүүлийн 2 жилийн дундаж орлогыг баталгаажуулна." },
        { t: "6. Солонгос хэлний гэрчилгээ (TOPIK / KIIP)", d: "TOPIK оноо эсвэл KIIP гэрчилгээ (2026 он хүртэл түр чөлөөлөлт бий)." },
        { t: "7. Батлан даалтын бичиг", d: "Ажил олгогч батлан даана." },
        { t: "8. Оршин суух хаягийн баримт", d: "Түрээсийн гэрээ эсвэл үл хөдлөхийн гэрчилгээ." },
        { t: "9. Компанийн бүртгэлийн гэрчилгээ", d: "Одоогийн эсвэл ажилд авах компанийнх." },
        { t: "10. Компанийн татварын өргүй тодорхойлолт", d: "Улсын татвар болон орон нутгийн татварын гэрчилгээ." },
        { t: "11. 4 төрлийн даатгалын жагсаалт", d: "Ажил олгогчийн солонгос ажилчдын тоог шалгана." },
        { t: "12. Ажил олгогчийн зөвлөмжийн бичиг + захирлын үнэмлэх", d: "1 жил+ ажилласан байх (хүн ам цөөрсөн бүсэд хязгааргүй)." },
        { t: "13. Муж/хотын даргын зөвлөмжийн бичиг", d: "Олгосон өдрөөс хойш 3 сарын дотор хүчинтэй." }
      ],
      rule5Title: "📅 HiKorea онлайн мэдүүлэг — Төрсөн оны сүүлийн оронгоор 5 өдрийн хуваарь",
      rule5Body: "Даваа (1, 6) · Мягмар (2, 7) · Лхагва (3, 8) · Пүрэв (4, 9) · Баасан (5, 0)",
      formTitle: "📩 E-7-4R нэмэлт мэдүүлэг · зөвлөгөө авах",
      formDesc: "Мэдээллээ бөглөөд товчийг дарахад автоматаар хуулагдаж манай Facebook Мессенжер рүү орно.",
      fName: "Овог нэр (Англиар — ARC дээрх нэр)",
      fNamePh: "Ж: BATBAYAR BOLD",
      fBirth: "Гадаадын иргэний бүртгэлийн дугаар (ARC)",
      fBirthPh: "Ж: 900101-5123456",
      fPhone: "Холбоо барих утас",
      fPhonePh: "Ж: 010-1234-5678",
      fVisa: "Одоогийн виз",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (Шилжих)"],
      fNote: "Хүсэж буй бүс нутаг / Нэмэлт тэмдэглэл",
      fNotePh: "Ж: Гённам Мирян, оноо 215, компани зөвлөмж өгөх боломжтой",
      submitBtn: "📩 Мессенжерээр хүсэлт илгээх →",
      errReq: "Овог нэр болон утасны дугаараа заавал оруулна уу.",
      copiedOk: "✅ Мэдээлэл хуулагдлаа! Нээгдэх Мессенжер цонхонд Paste (буулгах) хийгээд илгээнэ үү.",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "БНСУ-ын виз, цагаачлал болон захиргааны эрх зүйн зөвлөгөө",
      footerTel: "📞 Солонгос: 010-7501-1345 / 010-8676-3388 · Монгол: 7255-1345 / 7212-0021",
      footerLink: "Facebook хуудас руу орох →"
    },
    en: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/profile.php?id=61596826095438",
      meUrl: "https://m.me/61596826095438",
      title: "E-7-4R Regional Skilled Worker Visa Guide",
      sub: "Points Calculator, Target Regions & Application Checklist for E-9 · E-10 · H-2 Holders",
      tabs: ["1. Points Calculator", "2. Regions & Documents", "3. Apply via Messenger"],
      eligTitle: "✅ Basic Eligibility & Requirements",
      eligList: [
        { t: "1) Stay History", b: "2+ years in Korea on E-9, E-10, or H-2 within the last 10 years, currently employed (D-10 job seekers eligible in depopulation areas)." },
        { t: "2) Recommendations", b: "Metropolitan/Provincial Governor recommendation (valid 3 months) + Employer recommendation (1+ year employed)." },
        { t: "3) Region & Contract", b: "Reside & work in the recommended region for 3+ years; annual salary 26M KRW+ (Agri/Fishery 25.89M+); 2+ year contract." },
        { t: "4) Points Requirement", b: "200+ out of 300 points (50+ each in Income and Korean). Until Dec 31, 2026, Korean is temporarily waived (150+ total)." }
      ],
      calcTitle: "🧮 E-7-4R Points Calculator (300 pts)",
      calcSub: "Select your criteria below to check your score in real time.",
      scorePass: "✅ ELIGIBLE! (200+ pts & base criteria met)",
      scoreKip: "⚠️ Eligible under 2026 Korean Waiver (150+ pts, must complete before 1st extension)",
      scoreFail: "❌ Below minimum score (need 200+ total, 50+ Income & 50+ Korean)",
      qInc: "① 2-Year Average Income (Max 120)",
      incOpts: [
        { id: "i0", label: "Under 25M KRW", pts: 0 },
        { id: "i50", label: "25M+ (Agri/Fish 24M+)", pts: 50 },
        { id: "i65", label: "30M+", pts: 65 },
        { id: "i80", label: "35M+", pts: 80 },
        { id: "i95", label: "40M+", pts: 95 },
        { id: "i110", label: "45M+", pts: 110 },
        { id: "i120", label: "50M+", pts: 120 }
      ],
      qKor: "② Korean Proficiency (Max 120)",
      korOpts: [
        { id: "k0", label: "None (2026 Temporary Waiver)", pts: 0 },
        { id: "k50", label: "TOPIK 2 / KIIP Lv 2 / 41~60", pts: 50 },
        { id: "k80", label: "TOPIK 3 / KIIP Lv 3 / 61~80", pts: 80 },
        { id: "k120", label: "TOPIK 4+ / KIIP Lv 4+ / 81+", pts: 120 }
      ],
      qAge: "③ Age (Max 60)",
      ageOpts: [
        { id: "a40", label: "19~26", pts: 40 },
        { id: "a60", label: "27~33", pts: 60 },
        { id: "a30", label: "34~40", pts: 30 },
        { id: "a10", label: "41+", pts: 10 }
      ],
      qBonus: "④ Bonus Points (Multi-select)",
      bonusOpts: [
        { id: "bProv", label: "Provincial Governor Rec (+50)", pts: 50 },
        { id: "bCorp", label: "Employer Rec (+50)", pts: 50 },
        { id: "bWork3", label: "Current Workplace 3~5 yrs (+20)", pts: 20 },
        { id: "bWork5", label: "Current Workplace 5+ yrs (+30)", pts: 30 },
        { id: "bDep", label: "Depopulation/Rural Area 3+ yrs (+20)", pts: 20 },
        { id: "bLic", label: "Korean Tech License or Degree (+20)", pts: 20 },
        { id: "bDrv", label: "Korean Driver's License Class 2+ (+10)", pts: 10 }
      ],
      qPen: "⑤ Deductions (Max -50)",
      penOpts: [
        { id: "p0", label: "No violations (0)", pts: 0 },
        { id: "p5", label: "1 violation: Fine <3M / Tax / Immigration (-5)", pts: -5 },
        { id: "p10", label: "2 violations (-10)", pts: -10 },
        { id: "p15", label: "3 tax/immigration violations (-15)", pts: -15 },
        { id: "p20", label: "3+ fines (-20)", pts: -20 }
      ],
      goFormBtn: "📩 Apply / Request Consultation via Messenger →",
      serviceNote: "✨ We prepare your documents with the highest quality and care. Please contact us.",
      regTitle: "🗺️ 2025~2026 Target Regions & Quotas",
      regList: [
        { r: "Busan (300)", d: "Dong-gu, Seo-gu, Yeongdo-gu" },
        { r: "Daegu (150)", d: "Nam-gu, Seo-gu" },
        { r: "Gyeonggi (130)", d: "Yeoncheon-gun, Gapyeong-gun" },
        { r: "Gangwon (229)", d: "Samcheok, Hongcheon, Hoengseong, Yeongwol, Goseong, Yangyang, Cheorwon" },
        { r: "Chungbuk (311)", d: "Jecheon, Boeun, Okcheon, Yeongdong, Goesan, Danyang" },
        { r: "Chungnam (798)", d: "Gongju, Boryeong, Nonsan, Geumsan, Buyeo, Seocheon, Cheongyang, Yesan, Taean" },
        { r: "Jeonbuk (796)", d: "Jeongeup, Namwon, Gimje, Jinan, Muju, Jangsu, Imsil, Sunchang, Gochang, Buan" },
        { r: "Jeonnam (386)", d: "Gokseong, Goheung, Hwasun, Jangheung, Gangjin, Haenam, Yeongam, Yeonggwang, Jangseong, Jindo, Sinan, Damyang, Boseong" },
        { r: "Gyeongbuk (781)", d: "Andong, Yeongju, Yeongcheon, Sangju, Mungyeong, Uiseong, Cheongsong, Yeongyang, Yeongdeok, Cheongdo, Goryeong, Seongju, Bonghwa, Uljin, Ulleung" },
        { r: "Gyeongnam (1,191)", d: "Miryang, Uiryeong, Haman, Changnyeong, Goseong, Namhae, Hadong, Sancheong, Hamyang, Geochang, Hapcheon" }
      ],
      docTitle: "📋 13 Required Documents Checklist",
      docs: [
        { t: "1. Unified Application Form (#34), Passport, Photo, ARC", d: "Basic application set." },
        { t: "2. Self-Assessment Score Sheet", d: "Filled out and signed by the applicant." },
        { t: "3. Personal Statement", d: "Includes education & family details." },
        { t: "4. Standard Employment Contract (E-7-4R)", d: "26M KRW+/yr (Agri/Fish 25.89M+), 2+ years." },
        { t: "5. Income Amount Certificate", d: "Issued by Tax Office for last 2 years." },
        { t: "6. Korean Proficiency Proof (TOPIK / KIIP)", d: "2026 temporary waiver available if other criteria met." },
        { t: "7. Letter of Guarantee", d: "Signed by the employer." },
        { t: "8. Proof of Residence", d: "Lease agreement or property register." },
        { t: "9. Company Business Registration", d: "Current or prospective employer." },
        { t: "10. Company National & Local Tax Clearance", d: "Must have zero tax arrears." },
        { t: "11. 4 Major Insurance Subscribers List", d: "To verify Korean employee quota." },
        { t: "12. Employer Recommendation + CEO ID Copy", d: "1+ year employed (waived in depopulation areas)." },
        { t: "13. Provincial Governor Recommendation", d: "Valid for 3 months from issue date." }
      ],
      rule5Title: "📅 HiKorea Online Filing — 5-Day Rotation by Birth Year Last Digit",
      rule5Body: "Mon (1, 6) · Tue (2, 7) · Wed (3, 8) · Thu (4, 9) · Fri (5, 0)",
      formTitle: "📩 E-7-4R Application / Consultation Request",
      formDesc: "Fill in your details below and click the button to copy and open Facebook Messenger automatically.",
      fName: "Full Name (English — as on ARC)",
      fNamePh: "e.g. BATBAYAR BOLD",
      fBirth: "Alien Registration Number (ARC)",
      fBirthPh: "e.g. 900101-5123456",
      fPhone: "Phone Number",
      fPhonePh: "e.g. 010-1234-5678",
      fVisa: "Current Visa",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (Switch)"],
      fNote: "Target Region / Additional Note",
      fNotePh: "e.g. Miryang, 215 pts, employer can recommend",
      submitBtn: "📩 Send Request via Messenger →",
      errReq: "Please enter your name and phone number.",
      copiedOk: "✅ Copied! Paste and send your details in the Messenger window that opens.",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "Korea Visa, Immigration & Administrative Legal Consultation",
      footerTel: "📞 Korea: 010-7501-1345 / 010-8676-3388 · Mongolia: 7255-1345 / 7212-0021",
      footerLink: "Visit Facebook Page →"
    },
    ko: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "E-7-4R (지역특화형 숙련기능인력) 자격변경 안내",
      sub: "E-9·E-10·H-2 근로자를 위한 점수제 계산기, 사업지역(107개) 및 제출서류 정리",
      tabs: ["1. 점수 계산기", "2. 지역·제출서류", "3. 추가 신청 (메신저)"],
      eligTitle: "✅ 기본 대상 및 핵심 요건",
      eligList: [
        { t: "1) 체류자격", b: "최근 10년간 E-9·E-10·H-2로 2년 이상 체류 중인 현 근무처 정상 근무자 (인구감소지역 특례 시 구직 D-10 등 가능)." },
        { t: "2) 추천서", b: "광역지자체장 추천서(발급 후 3개월 유효) + 현 1년 이상 근무 기업 추천서(인구감소지역 특례 시 예정 기업 추천)." },
        { t: "3) 거주·계약", b: "추천지역 3년 이상 거주·취업, 연봉 2,600만 원 이상(농·축산·어업·내항상선 2,589만 원+), 2년 이상 근로계약." },
        { t: "4) 점수 요건", b: "300점 중 200점 이상(평균소득·한국어 각 50점 이상 필수). 2026.12.31까지 한국어 한시적 유예 특례(150점+) 가능." }
      ],
      calcTitle: "🧮 E-7-4R 점수제 자체 계산기 (300점)",
      calcSub: "해당 항목을 눌러 합격 여부를 바로 계산해 보세요.",
      scorePass: "✅ 합격 기준 충족! (200점 이상 · 기본요건 충족)",
      scoreKip: "⚠️ 한국어 한시 특례 해당 (150점+, 최초 연장 시 보완 조건)",
      scoreFail: "❌ 점수 부족 (총점 200점+ 및 소득·한국어 각 50점+ 필요)",
      qInc: "① 최근 2년 연간 평균소득 (최대 120점)",
      incOpts: [
        { id: "i0", label: "2,500만 원 미만", pts: 0 },
        { id: "i50", label: "2,500만~(농축어업 2,400만~)", pts: 50 },
        { id: "i65", label: "3,000만~", pts: 65 },
        { id: "i80", label: "3,500만~", pts: 80 },
        { id: "i95", label: "4,000만~", pts: 95 },
        { id: "i110", label: "4,500만~", pts: 110 },
        { id: "i120", label: "5,000만~", pts: 120 }
      ],
      qKor: "② 한국어 능력 (최대 120점)",
      korOpts: [
        { id: "k0", label: "없음 (2026.12.31까지 한시 유예)", pts: 0 },
        { id: "k50", label: "2급 / KIIP 2단계 / 41~60점", pts: 50 },
        { id: "k80", label: "3급 / KIIP 3단계 / 61~80점", pts: 80 },
        { id: "k120", label: "4급+ / KIIP 4단계+ / 81점+", pts: 120 }
      ],
      qAge: "③ 나이 (만 나이, 최대 60점)",
      ageOpts: [
        { id: "a40", label: "19~26세", pts: 40 },
        { id: "a60", label: "27~33세", pts: 60 },
        { id: "a30", label: "34~40세", pts: 30 },
        { id: "a10", label: "41세~", pts: 10 }
      ],
      qBonus: "④ 가점 항목 (중복 선택 가능)",
      bonusOpts: [
        { id: "bProv", label: "광역지자체 추천 (+50)", pts: 50 },
        { id: "bCorp", label: "고용기업체 추천 (+50)", pts: 50 },
        { id: "bWork3", label: "현 근무처 3~5년 근속 (+20)", pts: 20 },
        { id: "bWork5", label: "현 근무처 5년 이상 근속 (+30)", pts: 30 },
        { id: "bDep", label: "인구감소·읍면지역 3년+ 근무 (+20)", pts: 20 },
        { id: "bLic", label: "국내 자격증 또는 국내 학위 (+20)", pts: 20 },
        { id: "bDrv", label: "국내 운전면허증 2종 보통+ (+10)", pts: 10 }
      ],
      qPen: "⑤ 감점 항목 (최대 -50점)",
      penOpts: [
        { id: "p0", label: "해당 없음 (0)", pts: 0 },
        { id: "p5", label: "벌금 300만 미만/체납/출입국법 1회 (-5)", pts: -5 },
        { id: "p10", label: "위 사항 2회 (-10)", pts: -10 },
        { id: "p15", label: "체납/출입국법 3회 (-15)", pts: -15 },
        { id: "p20", label: "벌금 3회 이상 (-20)", pts: -20 }
      ],
      goFormBtn: "📩 추가 신청 · 상담 요청하기 (메신저) →",
      serviceNote: "✨ 저희가 고객님의 서류를 높은 수준으로 정성껏 준비해 드립니다. 저희에게 문의해 주세요.",
      regTitle: "🗺️ 2025~2026년 사업지역 및 배정인원",
      regList: [
        { r: "부산 (300명)", d: "동구, 서구, 영도구" },
        { r: "대구 (150명)", d: "남구, 서구" },
        { r: "경기 (130명)", d: "연천군, 가평군" },
        { r: "강원 (229명)", d: "삼척, 홍천, 횡성, 영월, 고성, 양양, 철원" },
        { r: "충북 (311명)", d: "제천, 보은, 옥천, 영동, 괴산, 단양" },
        { r: "충남 (798명)", d: "공주, 보령, 논산, 금산, 부여, 서천, 청양, 예산, 태안" },
        { r: "전북 (796명)", d: "정읍, 남원, 김제, 진안, 무주, 장수, 임실, 순창, 고창, 부안" },
        { r: "전남 (386명)", d: "곡성, 고흥, 화순, 장흥, 강진, 해남, 영암, 영광, 장성, 진도, 신안, 담양, 보성" },
        { r: "경북 (781명)", d: "안동, 영주, 영천, 상주, 문경, 의성, 청송, 영양, 영덕, 청도, 고령, 성주, 봉화, 울진, 울릉" },
        { r: "경남 (1,191명)", d: "밀양, 의령, 함안, 창녕, 고성, 남해, 하동, 산청, 함양, 거창, 합천" }
      ],
      docTitle: "📋 필수 제출서류 13종 체크리스트",
      docs: [
        { t: "1. 통합신청서(별지 제34호), 여권사본, 사진, 외국인등록증", d: "기본 신청 서류" },
        { t: "2. 점수제 자체 심사표", d: "외국인 본인이 직접 작성" },
        { t: "3. 외국인 신상 기술서", d: "최종학력 및 가족관계 기재" },
        { t: "4. 표준근로계약서 (E-7-4R)", d: "연봉 2,600만 원 이상(농축어업 2,589만 원+), 2년 이상" },
        { t: "5. 소득금액증명원 (세무서 발행)", d: "최근 2년간 평균소득 확인용" },
        { t: "6. 한국어능력 입증서류", d: "TOPIK 또는 KIIP 이수증/사전평가 (2026년까지 유예 특례)" },
        { t: "7. 신원보증서 (별지 제129호)", d: "고용주가 신원보증인" },
        { t: "8. 거주지 입증서류", d: "부동산임대차계약서 등" },
        { t: "9. 사업자등록증 사본 (또는 농업경영체등록)", d: "현재/예정 근무처" },
        { t: "10. 회사 납세증명서 · 지방세납세증명서", d: "세금 체납 시 신청 불가" },
        { t: "11. 4대 보험 가입자 명부", d: "내국인 고용인원 확인용" },
        { t: "12. 고용기업 추천서 및 추천자 신분증 사본", d: "1년 이상 근무 기업 대표자 서명" },
        { t: "13. 광역지자체장 추천서", d: "발급일로부터 3개월 이내 유효" }
      ],
      rule5Title: "📅 하이코리아 온라인 접수 — 출생연도 끝자리 5부제",
      rule5Body: "월(1, 6) · 화(2, 7) · 수(3, 8) · 목(4, 9) · 금(5, 0)",
      formTitle: "📩 E-7-4R 추가 신청 · 상담 접수",
      formDesc: "인적사항을 입력하고 버튼을 누르면 내용이 자동 복사되어 페이스북 메신저로 바로 연결됩니다.",
      fName: "성명 (영문 — ARC 표기 기준)",
      fNamePh: "예: BATBAYAR BOLD",
      fBirth: "외국인등록번호 (ARC)",
      fBirthPh: "예: 900101-5123456",
      fPhone: "연락처",
      fPhonePh: "예: 010-1234-5678",
      fVisa: "현재 체류자격",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (전환)"],
      fNote: "희망 근무지역 / 추가 메모",
      fNotePh: "예: 경남 밀양, 215점, 회사 추천 가능",
      submitBtn: "📩 메신저로 신청 보내기 →",
      errReq: "영문 성명과 연락처를 꼭 입력해 주세요.",
      copiedOk: "✅ 내용이 복사되었습니다! 열리는 메신저 창에 붙여넣기(Paste) 후 전송해 주세요.",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "비자 · 체류자격 · 행정 법률 전문 상담",
      footerTel: "📞 한국: 010-7501-1345 / 010-8676-3388 · 몽골: 7255-1345 / 7212-0021",
      footerLink: "페이스북 페이지 바로가기 →"
    },
    vi: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "Hướng dẫn chuyển đổi visa E-7-4R (Lao động tay nghề vùng)",
      sub: "Công cụ tính điểm, khu vực áp dụng & danh sách hồ sơ cho lao động E-9 · E-10 · H-2",
      tabs: ["1. Tính điểm", "2. Khu vực & Hồ sơ", "3. Đăng ký (Messenger)"],
      eligTitle: "✅ Điều kiện cơ bản",
      eligList: [
        { t: "1) Thời gian cư trú", b: "Làm việc hợp pháp 2+ năm bằng visa E-9, E-10, H-2 trong 10 năm gần đây (người tìm việc D-10 được áp dụng tại vùng giảm dân số)." },
        { t: "2) Thư giới thiệu", b: "Thư giới thiệu của Tỉnh/Thành phố (hạn 3 tháng) + Thư giới thiệu của công ty đang làm 1+ năm." },
        { t: "3) Khu vực & Hợp đồng", b: "Cư trú & làm việc tại vùng chỉ định 3+ năm; lương năm 26 triệu KRW+ (Nông/Ngư 25.89 triệu+); hợp đồng 2+ năm." },
        { t: "4) Điều kiện điểm", b: "Đạt 200+/300 điểm (Thu nhập 50+ & Tiếng Hàn 50+). Đến 31/12/2026 được tạm miễn tiếng Hàn (cần 150+ điểm)." }
      ],
      calcTitle: "🧮 Công cụ tính điểm E-7-4R (300 điểm)",
      calcSub: "Chọn thông tin bên dưới để kiểm tra kết quả ngay.",
      scorePass: "✅ ĐỦ ĐIỀU KIỆN! (Đạt 200+ điểm & tiêu chuẩn cơ bản)",
      scoreKip: "⚠️ Đủ điều kiện theo diện tạm miễn tiếng Hàn 2026 (150+ điểm)",
      scoreFail: "❌ Chưa đủ điểm (Cần 200+ điểm, Thu nhập 50+ & Tiếng Hàn 50+)",
      qInc: "① Thu nhập trung bình 2 năm gần nhất (Tối đa 120)",
      incOpts: [
        { id: "i0", label: "Dưới 25 triệu KRW", pts: 0 },
        { id: "i50", label: "25 triệu+ (Nông/Ngư 24tr+)", pts: 50 },
        { id: "i65", label: "30 triệu+", pts: 65 },
        { id: "i80", label: "35 triệu+", pts: 80 },
        { id: "i95", label: "40 triệu+", pts: 95 },
        { id: "i110", label: "45 triệu+", pts: 110 },
        { id: "i120", label: "50 triệu+", pts: 120 }
      ],
      qKor: "② Năng lực tiếng Hàn (Tối đa 120)",
      korOpts: [
        { id: "k0", label: "Chưa có (Tạm miễn đến 2026)", pts: 0 },
        { id: "k50", label: "TOPIK 2 / KIIP cấp 2 / 41~60đ", pts: 50 },
        { id: "k80", label: "TOPIK 3 / KIIP cấp 3 / 61~80đ", pts: 80 },
        { id: "k120", label: "TOPIK 4+ / KIIP cấp 4+ / 81+đ", pts: 120 }
      ],
      qAge: "③ Độ tuổi (Tối đa 60)",
      ageOpts: [
        { id: "a40", label: "19~26 tuổi", pts: 40 },
        { id: "a60", label: "27~33 tuổi", pts: 60 },
        { id: "a30", label: "34~40 tuổi", pts: 30 },
        { id: "a10", label: "41 tuổi+", pts: 10 }
      ],
      qBonus: "④ Điểm cộng (Chọn nhiều mục)",
      bonusOpts: [
        { id: "bProv", label: "Giới thiệu Tỉnh/Thành (+50)", pts: 50 },
        { id: "bCorp", label: "Giới thiệu Doanh nghiệp (+50)", pts: 50 },
        { id: "bWork3", label: "Làm công ty hiện tại 3~5 năm (+20)", pts: 20 },
        { id: "bWork5", label: "Làm công ty hiện tại 5+ năm (+30)", pts: 30 },
        { id: "bDep", label: "Làm tại vùng giảm dân số 3+ năm (+20)", pts: 20 },
        { id: "bLic", label: "Chứng chỉ nghề hoặc Bằng ĐH Hàn (+20)", pts: 20 },
        { id: "bDrv", label: "Bằng lái xe Hàn Quốc hạng 2+ (+10)", pts: 10 }
      ],
      qPen: "⑤ Điểm trừ (Tối đa -50)",
      penOpts: [
        { id: "p0", label: "Không vi phạm (0)", pts: 0 },
        { id: "p5", label: "Vi phạm 1 lần: Phạt <3tr / Thuế / Xuất nhập cảnh (-5)", pts: -5 },
        { id: "p10", label: "Vi phạm 2 lần (-10)", pts: -10 },
        { id: "p15", label: "Vi phạm thuế/xuất nhập cảnh 3 lần (-15)", pts: -15 },
        { id: "p20", label: "Phạt tiền 3+ lần (-20)", pts: -20 }
      ],
      goFormBtn: "📩 Đăng ký tư vấn · nộp hồ sơ qua Messenger →",
      serviceNote: "✨ Chúng tôi sẽ chuẩn bị hồ sơ cho bạn với chất lượng cao nhất. Hãy liên hệ với chúng tôi.",
      regTitle: "🗺️ Khu vực & Chỉ tiêu 2025~2026",
      regList: [
        { r: "Busan (300)", d: "Dong-gu, Seo-gu, Yeongdo-gu" },
        { r: "Daegu (150)", d: "Nam-gu, Seo-gu" },
        { r: "Gyeonggi (130)", d: "Yeoncheon-gun, Gapyeong-gun" },
        { r: "Gangwon (229)", d: "Samcheok, Hongcheon, Hoengseong, Yeongwol, Goseong, Yangyang, Cheorwon" },
        { r: "Chungbuk (311)", d: "Jecheon, Boeun, Okcheon, Yeongdong, Goesan, Danyang" },
        { r: "Chungnam (798)", d: "Gongju, Boryeong, Nonsan, Geumsan, Buyeo, Seocheon, Cheongyang, Yesan, Taean" },
        { r: "Jeonbuk (796)", d: "Jeongeup, Namwon, Gimje, Jinan, Muju, Jangsu, Imsil, Sunchang, Gochang, Buan" },
        { r: "Jeonnam (386)", d: "Gokseong, Goheung, Hwasun, Jangheung, Gangjin, Haenam, Yeongam, Yeonggwang, Jangseong, Jindo, Sinan, Damyang, Boseong" },
        { r: "Gyeongbuk (781)", d: "Andong, Yeongju, Yeongcheon, Sangju, Mungyeong, Uiseong, Cheongsong, Yeongyang, Yeongdeok, Cheongdo, Goryeong, Seongju, Bonghwa, Uljin, Ulleung" },
        { r: "Gyeongnam (1,191)", d: "Miryang, Uiryeong, Haman, Changnyeong, Goseong, Namhae, Hadong, Sancheong, Hamyang, Geochang, Hapcheon" }
      ],
      docTitle: "📋 Danh sách 13 giấy tờ bắt buộc",
      docs: [
        { t: "1. Đơn tổng hợp (#34), Hộ chiếu, Ảnh, Thẻ ARC", d: "Bộ hồ sơ cơ bản" },
        { t: "2. Bảng tự chấm điểm", d: "Người nộp đơn tự điền và ký" },
        { t: "3. Bản khai nhân thân", d: "Ghi học vấn và quan hệ gia đình" },
        { t: "4. Hợp đồng lao động chuẩn (E-7-4R)", d: "Lương 26tr+/năm (Nông/Ngư 25.89tr+), từ 2 năm trở lên" },
        { t: "5. Giấy xác nhận thu nhập", d: "Do cơ quan thuế cấp (2 năm gần nhất)" },
        { t: "6. Chứng chỉ tiếng Hàn (TOPIK / KIIP)", d: "Có quy định tạm miễn đến hết 2026" },
        { t: "7. Giấy bảo lãnh nhân thân", d: "Chủ sử dụng lao động ký bảo lãnh" },
        { t: "8. Giấy tờ chứng minh nơi ở", d: "Hợp đồng thuê nhà hoặc sổ nhà đất" },
        { t: "9. Giấy phép kinh doanh công ty", d: "Công ty hiện tại hoặc dự kiến làm" },
        { t: "10. Giấy hoàn thành thuế công ty", d: "Thuế quốc gia & thuế địa phương" },
        { t: "11. Danh sách tham gia 4 loại bảo hiểm", d: "Xác nhận số lao động Hàn Quốc" },
        { t: "12. Thư giới thiệu doanh nghiệp + CMND giám đốc", d: "Công ty đã làm việc 1+ năm" },
        { t: "13. Thư giới thiệu của Tỉnh/Thành phố", d: "Có giá trị trong 3 tháng kể từ ngày cấp" }
      ],
      rule5Title: "📅 Nộp online HiKorea — Chia theo số cuối năm sinh",
      rule5Body: "Thứ 2 (1, 6) · Thứ 3 (2, 7) · Thứ 4 (3, 8) · Thứ 5 (4, 9) · Thứ 6 (5, 0)",
      formTitle: "📩 Đăng ký tư vấn · làm hồ sơ E-7-4R",
      formDesc: "Điền thông tin bên dưới và nhấn nút, nội dung sẽ tự động sao chép và mở Facebook Messenger.",
      fName: "Họ và tên (Tiếng Anh theo thẻ ARC)",
      fNamePh: "VD: NGUYEN VAN AN",
      fBirth: "Số thẻ cư trú người nước ngoài (ARC)",
      fBirthPh: "VD: 900101-5123456",
      fPhone: "Số điện thoại",
      fPhonePh: "VD: 010-1234-5678",
      fVisa: "Visa hiện tại",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (Chuyển đổi)"],
      fNote: "Khu vực mong muốn / Ghi chú",
      fNotePh: "VD: Miryang, 215 điểm, công ty hỗ trợ giới thiệu",
      submitBtn: "📩 Gửi yêu cầu qua Messenger →",
      errReq: "Vui lòng nhập họ tên và số điện thoại.",
      copiedOk: "✅ Đã sao chép! Hãy dán (Paste) và gửi trong cửa sổ Messenger vừa mở.",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "Tư vấn Visa, Cư trú & Pháp lý hành chính Hàn Quốc",
      footerTel: "📞 Hàn Quốc: 010-7501-1345 / 010-8676-3388 · Mông Cổ: 7255-1345 / 7212-0021",
      footerLink: "Xem trang Facebook →"
    },
    ru: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "Гид по смене визы на E-7-4R (Региональный специалист)",
      sub: "Калькулятор баллов, регионы и список документов для держателей E-9 · E-10 · H-2",
      tabs: ["1. Калькулятор баллов", "2. Регионы и документы", "3. Заявка (Messenger)"],
      eligTitle: "✅ Основные требования",
      eligList: [
        { t: "1) Стаж пребывания", b: "2+ года по визам E-9, E-10, H-2 за последние 10 лет (владельцы D-10 могут подать в регионах депопуляции)." },
        { t: "2) Рекомендации", b: "Рекомендация губернатора/мэра (действует 3 мес.) + рекомендация работодателя (стаж 1+ год)." },
        { t: "3) Регион и контракт", b: "Проживание и работа в регионе 3+ года; зарплата от 26 млн KRW/год (сельское/рыбное хоз. от 25.89 млн); контракт от 2 лет." },
        { t: "4) Балльная система", b: "От 200 из 300 баллов (минимум 50 за доход и 50 за корейский). До 31.12.2026 действует отсрочка по корейскому (от 150 баллов)." }
      ],
      calcTitle: "🧮 Калькулятор баллов E-7-4R (300 баллов)",
      calcSub: "Выберите свои параметры для мгновенного расчёта.",
      scorePass: "✅ ПРОХОДИТ! (200+ баллов и базовые требования выполнены)",
      scoreKip: "⚠️ Проходит по временной льготе 2026 (150+ баллов, язык сдать до продления)",
      scoreFail: "❌ Недостаточно баллов (нужно 200+, доход 50+ и корейский 50+)",
      qInc: "① Средний доход за 2 года (Макс. 120)",
      incOpts: [
        { id: "i0", label: "Менее 25 млн KRW", pts: 0 },
        { id: "i50", label: "25 млн+ (С/х, рыбн. 24 млн+)", pts: 50 },
        { id: "i65", label: "30 млн+", pts: 65 },
        { id: "i80", label: "35 млн+", pts: 80 },
        { id: "i95", label: "40 млн+", pts: 95 },
        { id: "i110", label: "45 млн+", pts: 110 },
        { id: "i120", label: "50 млн+", pts: 120 }
      ],
      qKor: "② Уровень корейского языка (Макс. 120)",
      korOpts: [
        { id: "k0", label: "Нет (льгота до конца 2026)", pts: 0 },
        { id: "k50", label: "TOPIK 2 / KIIP 2 ур. / 41~60", pts: 50 },
        { id: "k80", label: "TOPIK 3 / KIIP 3 ур. / 61~80", pts: 80 },
        { id: "k120", label: "TOPIK 4+ / KIIP 4 ур.+ / 81+", pts: 120 }
      ],
      qAge: "③ Возраст (Макс. 60)",
      ageOpts: [
        { id: "a40", label: "19~26 лет", pts: 40 },
        { id: "a60", label: "27~33 года", pts: 60 },
        { id: "a30", label: "34~40 лет", pts: 30 },
        { id: "a10", label: "41 год+", pts: 10 }
      ],
      qBonus: "④ Дополнительные баллы (Можно выбрать несколько)",
      bonusOpts: [
        { id: "bProv", label: "Рекомендация провинции (+50)", pts: 50 },
        { id: "bCorp", label: "Рекомендация работодателя (+50)", pts: 50 },
        { id: "bWork3", label: "Стаж на текущем месте 3~5 лет (+20)", pts: 20 },
        { id: "bWork5", label: "Стаж на текущем месте 5+ лет (+30)", pts: 30 },
        { id: "bDep", label: "Работа в целевом районе 3+ года (+20)", pts: 20 },
        { id: "bLic", label: "Корейский сертификат или диплом (+20)", pts: 20 },
        { id: "bDrv", label: "Корейские водительские права (+10)", pts: 10 }
      ],
      qPen: "⑤ Штрафные баллы (Макс. -50)",
      penOpts: [
        { id: "p0", label: "Нарушений нет (0)", pts: 0 },
        { id: "p5", label: "1 нарушение: штраф <3 млн / налоги / иммигр. (-5)", pts: -5 },
        { id: "p10", label: "2 нарушения (-10)", pts: -10 },
        { id: "p15", label: "3 нарушения налогов/иммигр. (-15)", pts: -15 },
        { id: "p20", label: "3+ штрафа (-20)", pts: -20 }
      ],
      goFormBtn: "📩 Подать заявку / консультацию в Messenger →",
      serviceNote: "✨ Мы подготовим ваши документы на высоком уровне и с заботой. Обращайтесь к нам.",
      regTitle: "🗺️ Регионы и квоты 2025~2026",
      regList: [
        { r: "Пусан (300)", d: "Тон-гу, Со-гу, Ёндо-гу" },
        { r: "Тэгу (150)", d: "Нам-гу, Со-гу" },
        { r: "Кёнги (130)", d: "Ёнчхон-гун, Капхён-гун" },
        { r: "Канвон (229)", d: "Самчхок, Хончхон, Хвенсон, Ёнволь, Косон, Янъян, Чхорвон" },
        { r: "Чхунбук (311)", d: "Чечхон, Поын, Окчхон, Ёндон, Квесан, Танян" },
        { r: "Чхуннам (798)", d: "Конджу, Порён, Нонсан, Кымсан, Пуё, Сочхон, Чхонян, Есан, Тхэан" },
        { r: "Чонбук (796)", d: "Чонып, Намвон, Кимдже, Чинан, Муджу, Чансу, Имсиль, Сунчхан, Кочхан, Пуан" },
        { r: "Чоннам (386)", d: "Коксон, Кохын, Хвасун, Чанхын, Канджин, Хэнам, Ёнам, Ёнгван, Чансон, Чиндо, Синан, Тамян, Посон" },
        { r: "Кёнбук (781)", d: "Андон, Ёнджу, Ёнчхон, Санджу, Мунгён, Ыйсон, Чхонсон, Ёнъян, Ёндок, Чхондо, Корён, Сонджу, Понхва, Ульджин, Уллын" },
        { r: "Кённам (1,191)", d: "Мирян, Ыйрён, Хаман, Чханнён, Косон, Намхэ, Хадон, Санчхон, Хамян, Кочхан, Хапчхон" }
      ],
      docTitle: "📋 13 обязательных документов",
      docs: [
        { t: "1. Единая анкета (#34), паспорт, фото, карта ARC", d: "Базовый пакет" },
        { t: "2. Анкета самооценки баллов", d: "Заполняется и подписывается заявителем" },
        { t: "3. Личная анкета", d: "Образование и данные о семье" },
        { t: "4. Стандартный трудовой договор (E-7-4R)", d: "Зарплата 26 млн+/год, срок от 2 лет" },
        { t: "5. Справка о доходах", d: "Из налоговой за 2 года" },
        { t: "6. Подтверждение корейского (TOPIK / KIIP)", d: "Отсрочка до конца 2026 года" },
        { t: "7. Гарантийное письмо", d: "Подписывает работодатель" },
        { t: "8. Подтверждение адреса проживания", d: "Договор аренды жилья" },
        { t: "9. Свидетельство о регистрации бизнеса", d: "Текущая или будущая компания" },
        { t: "10. Справки об отсутствии долгов по налогам компании", d: "Государственные и местные налоги" },
        { t: "11. Список застрахованных (4 вида страхования)", d: "Проверка числа корейских сотрудников" },
        { t: "12. Рекомендация компании + ID директора", d: "Стаж 1+ год (без ограничений в целевых зонах)" },
        { t: "13. Рекомендация главы провинции/города", d: "Действительна 3 месяца" }
      ],
      rule5Title: "📅 Подача онлайн HiKorea — график по последней цифре года рождения",
      rule5Body: "Пн (1, 6) · Вт (2, 7) · Ср (3, 8) · Чт (4, 9) · Пт (5, 0)",
      formTitle: "📩 Заявка на оформление / консультацию E-7-4R",
      formDesc: "Заполните данные и нажмите кнопку — текст скопируется и откроется Facebook Messenger.",
      fName: "ФИО (латиницей, как в карте ARC)",
      fNamePh: "Напр.: IVANOV IVAN",
      fBirth: "Номер карты иностранца (ARC)",
      fBirthPh: "Напр.: 900101-5123456",
      fPhone: "Телефон",
      fPhonePh: "Напр.: 010-1234-5678",
      fVisa: "Текущая виза",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (Переход)"],
      fNote: "Желаемый регион / Примечание",
      fNotePh: "Напр.: Мирян, 215 баллов, компания готова дать рекомендацию",
      submitBtn: "📩 Отправить в Messenger →",
      errReq: "Пожалуйста, укажите ФИО и телефон.",
      copiedOk: "✅ Скопировано! Вставьте (Paste) и отправьте в открывшемся окне Messenger.",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "Консультации по визам, пребыванию и административному праву в Корее",
      footerTel: "📞 Корея: 010-7501-1345 / 010-8676-3388 · Монголия: 7255-1345 / 7212-0021",
      footerLink: "Перейти на страницу Facebook →"
    },
    my: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "E-7-4R (ဒေသဆိုင်ရာ ကျွမ်းကျင်လုပ်သား) ဗီဇာပြောင်းလဲခြင်း လမ်းညွှန်",
      sub: "E-9 · E-10 · H-2 လုပ်သားများအတွက် အမှတ်တွက်ချက်စက်၊ ဒေသများနှင့် စာရွက်စာတမ်း",
      tabs: ["၁. အမှတ်တွက်စက်", "၂. ဒေသနှင့် စာရွက်စာတမ်း", "၃. လျှောက်ထားရန် (Messenger)"],
      eligTitle: "✅ အခြေခံ သတ်မှတ်ချက်များ",
      eligList: [
        { t: "၁) နေထိုင်မှုသက်တမ်း", b: "လွန်ခဲ့သော ၁၀ နှစ်အတွင်း E-9, E-10, H-2 ဖြင့် ၂ နှစ်+ လုပ်ကိုင်နေသူ (လူဦးရေနည်းဒေသတွင် D-10 လျှောက်နိုင်)။" },
        { t: "၂) ထောက်ခံစာ", b: "ပြည်နယ်/မြို့တော်ဝန် ထောက်ခံစာ (၃ လသက်တမ်း) + လက်ရှိ ၁ နှစ်+ လုပ်ကိုင်သော ကုမ္ပဏီထောက်ခံစာ။" },
        { t: "၃) ဒေသနှင့် စာချုပ်", b: "ဒေသတွင် ၃ နှစ်+ နေထိုင်လုပ်ကိုင်ရန်၊ နှစ်စဉ်လစာ ဝမ် ၂၆ သန်း+ (စိုက်/မွေး/ငါး ၂၅.၈၉ သန်း+)၊ စာချုပ် ၂ နှစ်+။" },
        { t: "၄) အမှတ်သတ်မှတ်ချက်", b: "၃၀၀ မှတ်တွင် ၂၀၀+ (ဝင်ငွေ ၅၀+ နှင့် ကိုရီးယားဘာသာ ၅၀+)။ ၂၀၂၆.၁၂.၃၁ အထိ ဘာသာစကား ယာယီကင်းလွတ်ခွင့် (၁၅၀+) ရှိသည်။" }
      ],
      calcTitle: "🧮 E-7-4R အမှတ်တွက်စက် (၃၀၀ မှတ်)",
      calcSub: "သင့်အချက်အလက်များကို ရွေးချယ်ပြီး ချက်ချင်းစစ်ဆေးပါ။",
      scorePass: "✅ အောင်မြင်ပါသည်! (၂၀၀+ မှတ် ပြည့်မီပါသည်)",
      scoreKip: "⚠️ ၂၀၂၆ ကိုရီးယားစာ ယာယီကင်းလွတ်ခွင့်ဖြင့် လျှောက်နိုင်သည် (၁၅၀+)",
      scoreFail: "❌ အမှတ်မပြည့်သေးပါ (စုစုပေါင်း ၂၀၀+၊ ဝင်ငွေ ၅၀+ နှင့် ဘာသာစကား ၅၀+ လိုအပ်)",
      qInc: "① ၂ နှစ် ပျမ်းမျှဝင်ငွေ (အများဆုံး ၁၂၀)",
      incOpts: [
        { id: "i0", label: "ဝမ် ၂၅ သန်းအောက်", pts: 0 },
        { id: "i50", label: "၂၅ သန်း+ (စိုက်/ငါး ၂၄ သန်း+)", pts: 50 },
        { id: "i65", label: "၃၀ သန်း+", pts: 65 },
        { id: "i80", label: "၃၅ သန်း+", pts: 80 },
        { id: "i95", label: "၄၀ သန်း+", pts: 95 },
        { id: "i110", label: "၄၅ သန်း+", pts: 110 },
        { id: "i120", label: "၅၀ သန်း+", pts: 120 }
      ],
      qKor: "② ကိုရီးယားဘာသာစကား (အများဆုံး ၁၂၀)",
      korOpts: [
        { id: "k0", label: "မရှိသေး (၂၀၂၆ အထိ ယာယီကင်းလွတ်)", pts: 0 },
        { id: "k50", label: "TOPIK 2 / KIIP အဆင့် ၂ / ၄၁~၆၀", pts: 50 },
        { id: "k80", label: "TOPIK 3 / KIIP အဆင့် ၃ / ၆၁~၈၀", pts: 80 },
        { id: "k120", label: "TOPIK 4+ / KIIP အဆင့် ၄+ / ၈၁+", pts: 120 }
      ],
      qAge: "③ အသက် (အများဆုံး ၆၀)",
      ageOpts: [
        { id: "a40", label: "၁၉~၂၆ နှစ်", pts: 40 },
        { id: "a60", label: "၂၇~၃၃ နှစ်", pts: 60 },
        { id: "a30", label: "၃၄~၄၀ နှစ်", pts: 30 },
        { id: "a10", label: "၄၁ နှစ်+", pts: 10 }
      ],
      qBonus: "④ အပိုအမှတ်များ (အများအပြား ရွေးနိုင်သည်)",
      bonusOpts: [
        { id: "bProv", label: "ပြည်နယ်/မြို့တော် ထောက်ခံစာ (+၅၀)", pts: 50 },
        { id: "bCorp", label: "ကုမ္ပဏီ ထောက်ခံစာ (+၅၀)", pts: 50 },
        { id: "bWork3", label: "လက်ရှိနေရာ ၃~၅ နှစ် (+၂၀)", pts: 20 },
        { id: "bWork5", label: "လက်ရှိနေရာ ၅ နှစ်+ (+၃၀)", pts: 30 },
        { id: "bDep", label: "လူဦးရေနည်းဒေသ ၃ နှစ်+ (+၂၀)", pts: 20 },
        { id: "bLic", label: "ပြည်တွင်းလက်မှတ် သို့ ဘွဲ့ (+၂၀)", pts: 20 },
        { id: "bDrv", label: "ကိုရီးယား ယာဉ်မောင်းလိုင်စင် (+၁၀)", pts: 10 }
      ],
      qPen: "⑤ နုတ်အမှတ်များ (အများဆုံး -၅၀)",
      penOpts: [
        { id: "p0", label: "ချိုးဖောက်မှု မရှိ (၀)", pts: 0 },
        { id: "p5", label: "၁ ကြိမ် ဒဏ်ငွေ/အခွန်/လဝက (-၅)", pts: -5 },
        { id: "p10", label: "၂ ကြိမ် (-၁၀)", pts: -10 },
        { id: "p15", label: "အခွန်/လဝက ၃ ကြိမ် (-၁၅)", pts: -15 },
        { id: "p20", label: "ဒဏ်ငွေ ၃ ကြိမ်+ (-၂၀)", pts: -20 }
      ],
      goFormBtn: "📩 Messenger မှတဆင့် လျှောက်ထားရန် →",
      serviceNote: "✨ ကျွန်ုပ်တို့သည် သင်၏စာရွက်စာတမ်းများကို အရည်အသွေးအမြင့်ဆုံးဖြင့် ပြင်ဆင်ပေးပါမည်။ ကျွန်ုပ်တို့ထံ ဆက်သွယ်ပါ။",
      regTitle: "🗺️ ၂၀၂၅~၂၀၂၆ သတ်မှတ်ဒေသများနှင့် ဦးရေ",
      regList: [
        { r: "ဘူဆန် (၃၀၀)", d: "ဒုံဂူ၊ ဆောဂူ၊ ယောင်ဒိုဂူ" },
        { r: "ဒယ်ဂူး (၁၅၀)", d: "နမ်ဂူ၊ ဆောဂူ" },
        { r: "ဂယောင်းဂီ (၁၃၀)", d: "ယွန်းချွန်းဂွန်၊ ဂါဖျောင်းဂွန်" },
        { r: "ဂန်ဝန် (၂၂၉)", d: "ဆမ်ချော့၊ ဟုန်ချွန်း၊ ဟွမ်းဆောင်း၊ ယောင်ဝေါလ်၊ ဂိုဆောင်း၊ ယန်ယန်း၊ ချောလ်ဝန်" },
        { r: "ချွန်းဘွတ် (၃၁၁)", d: "ဂျယ်ချွန်း၊ ဘိုအွန်း၊ အုတ်ချွန်း၊ ယောင်ဒုံ၊ ဂွယ်ဆန်၊ ဒန်ယန်း" },
        { r: "ချွန်းနမ် (၇၉၈)", d: "ဂုံဂျူး၊ ဘိုယောင်း၊ နွန်ဆန်၊ ဂွမ်ဆန်၊ ဘူယော၊ ဆောချွန်း၊ ချောင်းယန်း၊ ယယ်ဆန်၊ ထယ်အန်" },
        { r: "ဂျွန်ဘွတ် (၇၉၆)", d: "ဂျောင်အွပ်၊ နမ်ဝန်၊ ဂင်ဂျယ်၊ ဂျင်အန်၊ မူဂျူး၊ ဂျန်ဆူး၊ အင်မ်ရှီလ်၊ ဆွန်းချန်၊ ဂိုချန်၊ ဘူအန်" },
        { r: "ဂျွန်နမ် (၃၈၆)", d: "ဂုတ်ဆောင်း၊ ဂိုဟွန်း၊ ဟွာဆွန်း၊ ဂျန်ဟွန်း၊ ဂန်ဂျင်၊ ဟယ်နမ်၊ ယောင်အမ်၊ ယောင်ဂွမ်၊ ဂျန်ဆောင်း၊ ဂျင်ဒို၊ ရှင်အန်၊ ဒမ်ယန်း၊ ဘိုဆောင်း" },
        { r: "ဂယောင်းဘွတ် (၇၈၁)", d: "အန်ဒုံ၊ ယောင်ဂျူး၊ ယောင်ချွန်း၊ ဆန်ဂျူး၊ မွန်ဂယောင်း၊ အွီဆောင်း၊ ချောင်းဆုန်၊ ယောင်ယန်း၊ ယောင်ဒေါ့၊ ချောင်းဒို၊ ဂိုယောင်း၊ ဆောင်းဂျူး၊ ဘုံဟွာ၊ အူလ်ဂျင်၊ အူလ်လွန်း" },
        { r: "ဂယောင်းနမ် (၁,၁၉၁)", d: "မီလ်ယန်း၊ အွီယောင်း၊ ဟာမန်၊ ချန်ညောင်း၊ ဂိုဆောင်း၊ နမ်ဟယ်၊ ဟာဒုံ၊ ဆန်ချောင်း၊ ဟာမြန်၊ ဂေါ်ချန်၊ ဟပ်ချွန်း" }
      ],
      docTitle: "📋 မဖြစ်မနေ တင်ပြရမည့် စာရွက်စာတမ်း ၁၃ မျိုး",
      docs: [
        { t: "၁. လျှောက်လွှာ (#၃၄)၊ နိုင်ငံကူးလက်မှတ်၊ ဓာတ်ပုံ၊ ARC", d: "အခြေခံစာရွက်စာတမ်း" },
        { t: "၂. ကိုယ်တိုင်အမှတ်စစ်ဆေးလွှာ", d: "လျှောက်ထားသူကိုယ်တိုင် ဖြည့်စွက်လက်မှတ်ထိုးရန်" },
        { t: "၃. ကိုယ်ရေးရာဇဝင်", d: "ပညာရေးနှင့် မိသားစုအချက်အလက်" },
        { t: "၄. စံနှုန်းအလုပ်စာချုပ် (E-7-4R)", d: "နှစ်စဉ်လစာ ၂၆ သန်း+၊ ၂ နှစ်+ စာချုပ်" },
        { t: "၅. ဝင်ငွေအခွန်ထောက်ခံစာ", d: "၂ နှစ်စာ ပျမ်းမျှဝင်ငွေ စစ်ဆေးရန်" },
        { t: "၆. ကိုရီးယားဘာသာ လက်မှတ် (TOPIK / KIIP)", d: "၂၀၂၆ အထိ ယာယီကင်းလွတ်ခွင့် ရှိသည်" },
        { t: "၇. အာမခံစာ", d: "အလုပ်ရှင်မှ အာမခံရန်" },
        { t: "၈. နေထိုင်ရာလိပ်စာ အထောက်အထား", d: "အိမ်ငှားစာချုပ် စသည်" },
        { t: "၉. ကုမ္ပဏီလုပ်ငန်းလိုင်စင်", d: "လက်ရှိ သို့မဟုတ် အလုပ်ဝင်မည့်ကုမ္ပဏီ" },
        { t: "၁၀. ကုမ္ပဏီ အခွန်ကြွေးကျန်မရှိကြောင်း ထောက်ခံစာ", d: "အခွန်ကြွေးကျန်ရှိပါက မရပါ" },
        { t: "၁၁. အာမခံ ၄ မျိုး စာရင်း", d: "ကိုရီးယားဝန်ထမ်းဦးရေ စစ်ဆေးရန်" },
        { t: "၁၂. ကုမ္ပဏီထောက်ခံစာ + သူဌေးမှတ်ပုံတင်", d: "၁ နှစ်+ လုပ်ကိုင်သော ကုမ္ပဏီ" },
        { t: "၁၃. ပြည်နယ်/မြို့တော်ဝန် ထောက်ခံစာ", d: "ထုတ်ပေးသည့်နေ့မှ ၃ လအတွင်း အကျုံးဝင်သည်" }
      ],
      rule5Title: "📅 HiKorea အွန်လိုင်းလျှောက်ထားမှု — မွေးနှစ်နောက်ဆုံးဂဏန်း ၅ ရက်စနစ်",
      rule5Body: "တနင်္လာ (1, 6) · အင်္ဂါ (2, 7) · ဗုဒ္ဓဟူး (3, 8) · ကြာသပတေး (4, 9) · သောကြာ (5, 0)",
      formTitle: "📩 E-7-4R လျှောက်ထားရန် · တိုင်ပင်ဆွေးနွေးရန်",
      formDesc: "အောက်ပါအချက်အလက်များကို ဖြည့်ပြီး ခလုတ်နှိပ်ပါက Facebook Messenger သို့ အလိုအလျောက် ပွင့်သွားပါမည်။",
      fName: "အမည် (အင်္ဂလိပ်လို — ARC အတိုင်း)",
      fNamePh: "ဥပမာ: KYAW ZIN",
      fBirth: "နိုင်ငံခြားသား မှတ်ပုံတင်နံပါတ် (ARC)",
      fBirthPh: "ဥပမာ: 900101-5123456",
      fPhone: "ဖုန်းနံပါတ်",
      fPhonePh: "ဥပမာ: 010-1234-5678",
      fVisa: "လက်ရှိဗီဇာ",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (ပြောင်း)"],
      fNote: "လျှောက်ထားလိုသော ဒေသ / မှတ်ချက်",
      fNotePh: "ဥပမာ: Miryang, 215 မှတ်, ကုမ္ပဏီထောက်ခံစာ ရနိုင်သည်",
      submitBtn: "📩 Messenger မှတဆင့် ပေးပို့ရန် →",
      errReq: "အမည်နှင့် ဖုန်းနံပါတ်ကို ဖြည့်စွက်ပါ။",
      copiedOk: "✅ ကူးယူပြီးပါပြီ! ပွင့်လာသော Messenger တွင် Paste နှိပ်ပြီး ပေးပို့ပါ။",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "ကိုရီးယား ဗီဇာ၊ နေထိုင်ခွင့်နှင့် အုပ်ချုပ်ရေးဥပဒေ အကြံပေးရုံး",
      footerTel: "📞 ကိုရီးယား: 010-7501-1345 / 010-8676-3388 · မွန်ဂို: 7255-1345 / 7212-0021",
      footerLink: "Facebook စာမျက်နှာသို့ →"
    },
    bn: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "E-7-4R (আঞ্চলিক দক্ষ কর্মী) ভিসা পরিবর্তন নির্দেশিকা",
      sub: "E-9 · E-10 · H-2 কর্মীদের জন্য পয়েন্ট ক্যালকুলেটর, নির্ধারিত অঞ্চল ও কাগজপত্র",
      tabs: ["১. পয়েন্ট ক্যালকুলেটর", "২. অঞ্চল ও কাগজপত্র", "৩. আবেদন (Messenger)"],
      eligTitle: "✅ মূল যোগ্যতা ও শর্তাবলি",
      eligList: [
        { t: "১) বসবাসের সময়", b: "গত ১০ বছরে E-9, E-10, H-2 ভিসায় ২+ বছর বৈধভাবে কর্মরত (জনসংখ্যা হ্রাসপ্রাপ্ত এলাকায় D-10 কর্মপ্রার্থীও প্রযোজ্য)।" },
        { t: "২) সুপারিশপত্র", b: "প্রদেশ/সিটি মেয়রের সুপারিশ (মেয়াদ ৩ মাস) + ১+ বছর কর্মরত কোম্পানির সুপারিশ।" },
        { t: "৩) অঞ্চল ও চুক্তি", b: "সুপারিশকৃত অঞ্চলে ৩+ বছর বসবাস ও চাকরি; বার্ষিক বেতন ২৬ মিলিয়ন+ (কৃষি/মৎস্য ২৫.৮৯ মিলিয়ন+); ২+ বছর চুক্তি।" },
        { t: "৪) পয়েন্ট শর্ত", b: "৩০০-এর মধ্যে ২০০+ পয়েন্ট (আয় ৫০+ ও কোরিয়ান ৫০+ বাধ্যতামূলক)। ২০২৬.১২.৩১ পর্যন্ত কোরিয়ান ভাষায় সাময়িক ছাড় (১৫০+ পয়েন্ট) প্রযোজ্য।" }
      ],
      calcTitle: "🧮 E-7-4R পয়েন্ট ক্যালকুলেটর (৩০০ পয়েন্ট)",
      calcSub: "নিচের তথ্য নির্বাচন করে তাৎক্ষণিক ফলাফল দেখুন।",
      scorePass: "✅ যোগ্য! (২০০+ পয়েন্ট ও মূল শর্ত পূরণ হয়েছে)",
      scoreKip: "⚠️ ২০২৬ কোরিয়ান ভাষা ছাড়ের আওতায় যোগ্য (১৫০+ পয়েন্ট)",
      scoreFail: "❌ পর্যাপ্ত পয়েন্ট নেই (মোট ২০০+, আয় ৫০+ ও কোরিয়ান ৫০+ প্রয়োজন)",
      qInc: "① গত ২ বছরের গড় আয় (সর্বোচ্চ ১২০)",
      incOpts: [
        { id: "i0", label: "২৫ মিলিয়নের কম", pts: 0 },
        { id: "i50", label: "২৫ মিলিয়ন+ (কৃষি/মৎস্য ২৪মি+)", pts: 50 },
        { id: "i65", label: "৩০ মিলিয়ন+", pts: 65 },
        { id: "i80", label: "৩৫ মিলিয়ন+", pts: 80 },
        { id: "i95", label: "৪০ মিলিয়ন+", pts: 95 },
        { id: "i110", label: "৪৫ মিলিয়ন+", pts: 110 },
        { id: "i120", label: "৫০ মিলিয়ন+", pts: 120 }
      ],
      qKor: "② কোরিয়ান ভাষার দক্ষতা (সর্বোচ্চ ১২০)",
      korOpts: [
        { id: "k0", label: "নেই (২০২৬ পর্যন্ত সাময়িক ছাড়)", pts: 0 },
        { id: "k50", label: "TOPIK 2 / KIIP ২ / ৪১~৬০", pts: 50 },
        { id: "k80", label: "TOPIK 3 / KIIP ৩ / ৬১~৮০", pts: 80 },
        { id: "k120", label: "TOPIK 4+ / KIIP ৪+ / ৮১+", pts: 120 }
      ],
      qAge: "③ বয়স (সর্বোচ্চ ৬০)",
      ageOpts: [
        { id: "a40", label: "১৯~২৬ বছর", pts: 40 },
        { id: "a60", label: "২৭~৩৩ বছর", pts: 60 },
        { id: "a30", label: "৩৪~৪০ বছর", pts: 30 },
        { id: "a10", label: "৪১ বছর+", pts: 10 }
      ],
      qBonus: "④ বোনাস পয়েন্ট (একাধিক নির্বাচনযোগ্য)",
      bonusOpts: [
        { id: "bProv", label: "প্রদেশ/সিটি সুপারিশ (+৫০)", pts: 50 },
        { id: "bCorp", label: "নিয়োগকর্তার সুপারিশ (+৫০)", pts: 50 },
        { id: "bWork3", label: "বর্তমান কর্মস্থলে ৩~৫ বছর (+২০)", pts: 20 },
        { id: "bWork5", label: "বর্তমান কর্মস্থলে ৫+ বছর (+৩০)", pts: 30 },
        { id: "bDep", label: "জনসংখ্যা হ্রাসপ্রাপ্ত এলাকায় ৩+ বছর (+২০)", pts: 20 },
        { id: "bLic", label: "কোরিয়ান সনদ বা ডিগ্রি (+২০)", pts: 20 },
        { id: "bDrv", label: "কোরিয়ান ড্রাইভিং লাইসেন্স (+১০)", pts: 10 }
      ],
      qPen: "⑤ কর্তন পয়েন্ট (সর্বোচ্চ -৫০)",
      penOpts: [
        { id: "p0", label: "কোনো অপরাধ নেই (০)", pts: 0 },
        { id: "p5", label: "১ বার জরিমানা/কর/ইমিগ্রেশন (-৫)", pts: -5 },
        { id: "p10", label: "২ বার (-১০)", pts: -10 },
        { id: "p15", label: "কর/ইমিগ্রেশন ৩ বার (-১৫)", pts: -15 },
        { id: "p20", label: "জরিমানা ৩+ বার (-২০)", pts: -20 }
      ],
      goFormBtn: "📩 Messenger-এ আবেদন ও পরামর্শ পাঠান →",
      serviceNote: "✨ আমরা আপনার কাগজপত্র সর্বোচ্চ মানের সাথে যত্নসহকারে প্রস্তুত করে দেব। আমাদের সাথে যোগাযোগ করুন।",
      regTitle: "🗺️ ২০২৫~২০২৬ নির্ধারিত অঞ্চল ও কোটা",
      regList: [
        { r: "বুসান (৩০০)", d: "দং-গু, স-গু, ইয়ংদো-গু" },
        { r: "দেগু (১৫০)", d: "নাম-গু, স-গু" },
        { r: "গিয়ংগি (১৩০)", d: "ইয়নচন-গুন, গাপিয়ং-গুন" },
        { r: "গাংওন (২২৯)", d: "সামচক, হংচন, হোয়েংসিয়ং, ইয়ংওল, গোসিয়ং, ইয়াংইয়াং, চলওন" },
        { r: "চুংবুক (৩১১)", d: "জেচন, বোউন, ওকচন, ইয়ংদং, গোয়েসান, দানিয়াং" },
        { r: "চুংনাম (৭৯৮)", d: "গংজু, বোরিয়ং, ননসান, গুমসান, বুইয়ো, সচন, চংইয়াং, ইয়েসান, তেইয়ান" },
        { r: "জনবুক (৭৯৬)", d: "জংউপ, নামওন, গিমজে, জিনান, মুজু, জাংসু, ইমসিল, সুনচাং, গোচাং, বুয়ান" },
        { r: "জননাম (৩৮৬)", d: "গোকসিয়ং, গোহুং, হোয়াসুন, জাংহুং, গাংজিন, হেনাম, ইয়ংআম, ইয়ংগোয়াং, জাংসিয়ং, জিনদো, সিনান, দামইয়াং, বোসিয়ং" },
        { r: "গিয়ংবুক (৭৮১)", d: "আন্দং, ইয়ংজু, ইয়ংচন, সাংজু, মুনগিয়ং, উইসিয়ং, চংসিয়ং, ইয়ংইয়াং, ইয়ংদক, চংদো, গোরিয়ং, সিয়ংজু, বংহোয়া, উলজিন, উল্লুং" },
        { r: "গিয়ংনাম (১,১৯১)", d: "মিরিয়াং, উইরিয়ং, হামান, চাংনিয়ং, গোসিয়ং, নামহে, হাদং, সানচং, হামিয়াং, গোচাং, হাপচন" }
      ],
      docTitle: "📋 ১৩টি আবশ্যকীয় কাগজপত্র",
      docs: [
        { t: "১. সমন্বিত আবেদনপত্র (#৩৪), পাসপোর্ট, ছবি, ARC", d: "মূল আবেদন প্যাকেজ" },
        { t: "২. স্ব-মূল্যায়ন পয়েন্ট শিট", d: "আবেদনকারী নিজে পূরণ ও স্বাক্ষর করবেন" },
        { t: "৩. ব্যক্তিগত বিবরণী", d: "শিক্ষাগত যোগ্যতা ও পরিবারের তথ্য" },
        { t: "৪. আদর্শ শ্রম চুক্তি (E-7-4R)", d: "বেতন ২৬মি+/বছর, মেয়াদ ২+ বছর" },
        { t: "৫. আয় সনদপত্র", d: "গত ২ বছরের গড় আয়ের প্রমাণ" },
        { t: "৬. কোরিয়ান ভাষা সনদ (TOPIK / KIIP)", d: "২০২৬ পর্যন্ত সাময়িক ছাড় প্রযোজ্য" },
        { t: "৭. জামানতপত্র", d: "নিয়োগকর্তা স্বাক্ষর করবেন" },
        { t: "৮. ঠিকানার প্রমাণপত্র", d: "বাসা ভাড়ার চুক্তিপত্র" },
        { t: "৯. কোম্পানির ব্যবসায়িক নিবন্ধন", d: "বর্তমান বা নতুন কোম্পানি" },
        { t: "১০. কোম্পানির কর পরিশোধ সনদ", d: "বকেয়া কর থাকলে আবেদন অযোগ্য" },
        { t: "১১. ৪টি বীমা তালিকা", d: "কোরিয়ান কর্মী সংখ্যা যাচাইয়ের জন্য" },
        { t: "১২. কোম্পানির সুপারিশপত্র + মালিকের আইডি", d: "১+ বছর কর্মরত প্রতিষ্ঠান" },
        { t: "১৩. প্রদেশ/সিটি মেয়রের সুপারিশপত্র", d: "ইস্যুর তারিখ থেকে ৩ মাস মেয়াদ" }
      ],
      rule5Title: "📅 HiKorea অনলাইন আবেদন — জন্মসালের শেষ সংখ্যা অনুযায়ী ৫ দিন",
      rule5Body: "সোম (1, 6) · মঙ্গল (2, 7) · বুধ (3, 8) · বৃহঃ (4, 9) · শুক্র (5, 0)",
      formTitle: "📩 E-7-4R আবেদন · পরামর্শ অনুরোধ",
      formDesc: "নিচের তথ্য পূরণ করে বাটনে চাপ দিলে লেখা কপি হয়ে সরাসরি Facebook Messenger খুলবে।",
      fName: "পূর্ণ নাম (ইংরেজিতে — ARC অনুযায়ী)",
      fNamePh: "উদা: RAHMAN KARIM",
      fBirth: "বিদেশী নিবন্ধন নম্বর (ARC)",
      fBirthPh: "উদা: 900101-5123456",
      fPhone: "মোবাইল নম্বর",
      fPhonePh: "উদা: 010-1234-5678",
      fVisa: "বর্তমান ভিসা",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (পরিবর্তন)"],
      fNote: "কাঙ্ক্ষিত অঞ্চল / মন্তব্য",
      fNotePh: "উদা: মিরিয়াং, ২১৫ পয়েন্ট, কোম্পানি সুপারিশ করতে পারবে",
      submitBtn: "📩 Messenger-এ পাঠান →",
      errReq: "অনুগ্রহ করে নাম এবং মোবাইল নম্বর লিখুন।",
      copiedOk: "✅ কপি হয়েছে! খুলে যাওয়া Messenger-এ Paste করে পাঠিয়ে দিন।",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "কোরিয়া ভিসা, বসবাস ও প্রশাসনিক আইন পরামর্শ",
      footerTel: "📞 কোরিয়া: 010-7501-1345 / 010-8676-3388 · মঙ্গোলিয়া: 7255-1345 / 7212-0021",
      footerLink: "Facebook পেজ দেখুন →"
    },
    uz: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "E-7-4R (Hududiy malakali ishchi) vizasiga o‘tish qo‘llanmasi",
      sub: "E-9 · E-10 · H-2 ishchilari uchun ball kalkulyatori, hududlar va hujjatlar",
      tabs: ["1. Ball kalkulyatori", "2. Hududlar va hujjatlar", "3. Ariza (Messenger)"],
      eligTitle: "✅ Asosiy talablar",
      eligList: [
        { t: "1) Yashash muddati", b: "So‘nggi 10 yilda E-9, E-10, H-2 vizasi bilan 2+ yil ishlagan (aholisi kamaygan hududda D-10 ham mumkin)." },
        { t: "2) Tavsiyanoma", b: "Viloyat/shahar hokimi tavsiyanomasi (3 oy amal qiladi) + 1+ yil ishlagan korxona tavsiyanomasi." },
        { t: "3) Hudud va shartnoma", b: "Hududda 3+ yil yashash va ishlash; yillik maosh 26 mln KRW+ (Qishloq/baliqchilik 25.89 mln+); 2+ yillik shartnoma." },
        { t: "4) Ball talabi", b: "300 balldan 200+ (Daromad 50+ va Koreys tili 50+ shart). 2026.12.31 gacha koreys tilidan imtiyoz (150+ ball) mavjud." }
      ],
      calcTitle: "🧮 E-7-4R Ball Kalkulyatori (300 ball)",
      calcSub: "Natijani darhol ko‘rish uchun o‘z ma’lumotlaringizni tanlang.",
      scorePass: "✅ TALABGA JAVOB BERADI! (200+ ball)",
      scoreKip: "⚠️ 2026-yilgi koreys tili imtiyozi bilan mos (150+ ball)",
      scoreFail: "❌ Ball yetarli emas (200+ ball, daromad 50+ va koreys tili 50+ kerak)",
      qInc: "① Oxirgi 2 yillik o‘rtacha daromad (Maks. 120)",
      incOpts: [
        { id: "i0", label: "25 mln KRW dan kam", pts: 0 },
        { id: "i50", label: "25 mln+ (Qishloq/baliq 24 mln+)", pts: 50 },
        { id: "i65", label: "30 mln+", pts: 65 },
        { id: "i80", label: "35 mln+", pts: 80 },
        { id: "i95", label: "40 mln+", pts: 95 },
        { id: "i110", label: "45 mln+", pts: 110 },
        { id: "i120", label: "50 mln+", pts: 120 }
      ],
      qKor: "② Koreys tili darajasi (Maks. 120)",
      korOpts: [
        { id: "k0", label: "Yo‘q (2026 gacha vaqtinchalik imtiyoz)", pts: 0 },
        { id: "k50", label: "TOPIK 2 / KIIP 2-bosqich / 41~60", pts: 50 },
        { id: "k80", label: "TOPIK 3 / KIIP 3-bosqich / 61~80", pts: 80 },
        { id: "k120", label: "TOPIK 4+ / KIIP 4-bosqich+ / 81+", pts: 120 }
      ],
      qAge: "③ Yosh (Maks. 60)",
      ageOpts: [
        { id: "a40", label: "19~26 yosh", pts: 40 },
        { id: "a60", label: "27~33 yosh", pts: 60 },
        { id: "a30", label: "34~40 yosh", pts: 30 },
        { id: "a10", label: "41 yosh+", pts: 10 }
      ],
      qBonus: "④ Qo‘shimcha ballar (Bir nechta tanlash mumkin)",
      bonusOpts: [
        { id: "bProv", label: "Viloyat hokimi tavsiyasi (+50)", pts: 50 },
        { id: "bCorp", label: "Ish beruvchi tavsiyasi (+50)", pts: 50 },
        { id: "bWork3", label: "Hozirgi ishda 3~5 yil (+20)", pts: 20 },
        { id: "bWork5", label: "Hozirgi ishda 5+ yil (+30)", pts: 30 },
        { id: "bDep", label: "Maqsadli hududda 3+ yil (+20)", pts: 20 },
        { id: "bLic", label: "Koreys sertifikati yoki diplom (+20)", pts: 20 },
        { id: "bDrv", label: "Koreys haydovchilik guvohnomasi (+10)", pts: 10 }
      ],
      qPen: "⑤ Jarima ballari (Maks. -50)",
      penOpts: [
        { id: "p0", label: "Qoidabuzarlik yo‘q (0)", pts: 0 },
        { id: "p5", label: "1 marta jarima/soliq/migratsiya (-5)", pts: -5 },
        { id: "p10", label: "2 marta (-10)", pts: -10 },
        { id: "p15", label: "Soliq/migratsiya 3 marta (-15)", pts: -15 },
        { id: "p20", label: "Jarima 3+ marta (-20)", pts: -20 }
      ],
      goFormBtn: "📩 Messenger orqali ariza topshirish →",
      serviceNote: "✨ Biz hujjatlaringizni yuqori sifatda tayyorlab beramiz. Bizga murojaat qiling.",
      regTitle: "🗺️ 2025~2026 Hududlar va kvotalar",
      regList: [
        { r: "Busan (300)", d: "Dong-gu, Seo-gu, Yeongdo-gu" },
        { r: "Daegu (150)", d: "Nam-gu, Seo-gu" },
        { r: "Gyeonggi (130)", d: "Yeoncheon-gun, Gapyeong-gun" },
        { r: "Gangwon (229)", d: "Samcheok, Hongcheon, Hoengseong, Yeongwol, Goseong, Yangyang, Cheorwon" },
        { r: "Chungbuk (311)", d: "Jecheon, Boeun, Okcheon, Yeongdong, Goesan, Danyang" },
        { r: "Chungnam (798)", d: "Gongju, Boryeong, Nonsan, Geumsan, Buyeo, Seocheon, Cheongyang, Yesan, Taean" },
        { r: "Jeonbuk (796)", d: "Jeongeup, Namwon, Gimje, Jinan, Muju, Jangsu, Imsil, Sunchang, Gochang, Buan" },
        { r: "Jeonnam (386)", d: "Gokseong, Goheung, Hwasun, Jangheung, Gangjin, Haenam, Yeongam, Yeonggwang, Jangseong, Jindo, Sinan, Damyang, Boseong" },
        { r: "Gyeongbuk (781)", d: "Andong, Yeongju, Yeongcheon, Sangju, Mungyeong, Uiseong, Cheongsong, Yeongyang, Yeongdeok, Cheongdo, Goryeong, Seongju, Bonghwa, Uljin, Ulleung" },
        { r: "Gyeongnam (1,191)", d: "Miryang, Uiryeong, Haman, Changnyeong, Goseong, Namhae, Hadong, Sancheong, Hamyang, Geochang, Hapcheon" }
      ],
      docTitle: "📋 13 ta majburiy hujjat ro‘yxati",
      docs: [
        { t: "1. Ariza (#34), pasport, rasm, ARC karta", d: "Asosiy hujjatlar" },
        { t: "2. Ballarni o‘zi baholash varaqasi", d: "Ariza beruvchi to‘ldirib imzolaydi" },
        { t: "3. Shaxsiy ma’lumotnoma", d: "Ta’lim va oila a’zolari haqida" },
        { t: "4. Standart mehnat shartnomasi (E-7-4R)", d: "Yillik maosh 26 mln+, 2+ yil" },
        { t: "5. Daromad to‘g‘risida ma’lumotnoma", d: "Oxirgi 2 yil uchun soliq idorasidan" },
        { t: "6. Koreys tili sertifikati (TOPIK / KIIP)", d: "2026 gacha vaqtinchalik imtiyoz bor" },
        { t: "7. Kafolat xati", d: "Ish beruvchi imzolaydi" },
        { t: "8. Yashash joyi hujjati", d: "Ijara shartnomasi va h.k." },
        { t: "9. Kompaniya guvohnomasi", d: "Hozirgi yoki bo‘lajak ish joyi" },
        { t: "10. Kompaniya soliq qarzi yo‘qligi hujjati", d: "Qarz bo‘lsa ariza qabul qilinmaydi" },
        { t: "11. 4 ta sug‘urta ro‘yxati", d: "Koreys ishchilar sonini tekshirish uchun" },
        { t: "12. Kompaniya tavsiyanomasi + rahbar ID", d: "1+ yil ishlagan korxona" },
        { t: "13. Viloyat hokimi tavsiyanomasi", d: "Berilgan kundan 3 oy amal qiladi" }
      ],
      rule5Title: "📅 HiKorea onlayn ariza — Tug‘ilgan yil oxirgi raqami bo‘yicha",
      rule5Body: "Du (1, 6) · Se (2, 7) · Chor (3, 8) · Pay (4, 9) · Ju (5, 0)",
      formTitle: "📩 E-7-4R ariza · maslahat so‘rash",
      formDesc: "Ma’lumotlarni kiriting va tugmani bosing — matn nusxalanib Facebook Messenger ochiladi.",
      fName: "F.I.O (Inglizcha — ARC bo‘yicha)",
      fNamePh: "Masalan: KARIMOV AZIZ",
      fBirth: "ARC karta raqami",
      fBirthPh: "Masalan: 900101-5123456",
      fPhone: "Telefon raqami",
      fPhonePh: "Masalan: 010-1234-5678",
      fVisa: "Hozirgi viza",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (O‘tish)"],
      fNote: "Istalgan hudud / Qo‘shimcha izoh",
      fNotePh: "Masalan: Miryang, 215 ball, kompaniya tavsiya bera oladi",
      submitBtn: "📩 Messenger orqali yuborish →",
      errReq: "Iltimos, ism va telefon raqamingizni kiriting.",
      copiedOk: "✅ Nusxalandi! Ochilgan Messenger oynasiga joylashtiring (Paste) va yuboring.",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "Koreyada viza, yashash huquqi va ma’muriy huquq maslahati",
      footerTel: "📞 Koreya: 010-7501-1345 / 010-8676-3388 · Mo‘g‘uliston: 7255-1345 / 7212-0021",
      footerLink: "Facebook sahifasiga o‘tish →"
    },
    ur: {
      badge: "📘 Солонгос улсын хууль дүрэм",
      badgeUrl: "https://www.facebook.com/MonKoreaLaw",
      meUrl: "https://m.me/MonKoreaLaw",
      title: "E-7-4R (علاقائی ہنرمند کارکن) ویزا تبدیلی گائیڈ",
      sub: "E-9 · E-10 · H-2 کارکنوں کے لیے پوائنٹس کیلکولیٹر، علاقے اور دستاویزات",
      tabs: ["1. پوائنٹس کیلکولیٹر", "2. علاقے اور دستاویزات", "3. درخواست (Messenger)"],
      eligTitle: "✅ بنیادی شرائط",
      eligList: [
        { t: "1) قیام کی مدت", b: "گزشتہ 10 سالوں میں E-9, E-10, H-2 پر 2+ سال قانونی کام (کم آبادی والے علاقوں میں D-10 بھی اہل ہیں)۔" },
        { t: "2) سفارشی خط", b: "صوبائی گورنر/میئر کا خط (3 ماہ میعاد) + موجودہ کمپنی کا خط (1+ سال سروس)۔" },
        { t: "3) علاقہ اور معاہدہ", b: "تجویز کردہ علاقے میں 3+ سال رہائش و ملازمت؛ سالانہ تنخواہ 26 ملین+ (زراعت/ماہی گیری 25.89 ملین+)؛ 2+ سال معاہدہ۔" },
        { t: "4) پوائنٹس کی شرط", b: "300 میں سے 200+ پوائنٹس (آمدنی 50+ اور کورین 50+)۔ 31 دسمبر 2026 تک کورین زبان کی عارضی رعایت (150+ پوائنٹس) موجود ہے۔" }
      ],
      calcTitle: "🧮 E-7-4R پوائنٹس کیلکولیٹر (300 پوائنٹس)",
      calcSub: "فوری نتیجہ دیکھنے کے لیے نیچے اپنی تفصیلات منتخب کریں۔",
      scorePass: "✅ اہل ہیں! (200+ پوائنٹس اور بنیادی شرائط پوری)",
      scoreKip: "⚠️ 2026 کورین زبان کی عارضی رعایت کے تحت اہل (150+ پوائنٹس)",
      scoreFail: "❌ پوائنٹس کم ہیں (مجموعی 200+، آمدنی 50+ اور کورین 50+ درکار)",
      qInc: "① گزشتہ 2 سال کی اوسط آمدنی (زیادہ سے زیادہ 120)",
      incOpts: [
        { id: "i0", label: "25 ملین سے کم", pts: 0 },
        { id: "i50", label: "25 ملین+ (زراعت 24ملین+)", pts: 50 },
        { id: "i65", label: "30 ملین+", pts: 65 },
        { id: "i80", label: "35 ملین+", pts: 80 },
        { id: "i95", label: "40 ملین+", pts: 95 },
        { id: "i110", label: "45 ملین+", pts: 110 },
        { id: "i120", label: "50 ملین+", pts: 120 }
      ],
      qKor: "② کورین زبان کی مہارت (زیادہ سے زیادہ 120)",
      korOpts: [
        { id: "k0", label: "نہیں ہے (2026 تک عارضی رعایت)", pts: 0 },
        { id: "k50", label: "TOPIK 2 / KIIP لیول 2 / 41~60", pts: 50 },
        { id: "k80", label: "TOPIK 3 / KIIP لیول 3 / 61~80", pts: 80 },
        { id: "k120", label: "TOPIK 4+ / KIIP لیول 4+ / 81+", pts: 120 }
      ],
      qAge: "③ عمر (زیادہ سے زیادہ 60)",
      ageOpts: [
        { id: "a40", label: "19~26 سال", pts: 40 },
        { id: "a60", label: "27~33 سال", pts: 60 },
        { id: "a30", label: "34~40 سال", pts: 30 },
        { id: "a10", label: "41 سال+", pts: 10 }
      ],
      qBonus: "④ اضافی پوائنٹس (متعدد منتخب کریں)",
      bonusOpts: [
        { id: "bProv", label: "صوبائی سفارش (+50)", pts: 50 },
        { id: "bCorp", label: "کمپنی سفارش (+50)", pts: 50 },
        { id: "bWork3", label: "موجودہ کام 3~5 سال (+20)", pts: 20 },
        { id: "bWork5", label: "موجودہ کام 5+ سال (+30)", pts: 30 },
        { id: "bDep", label: "کم آبادی والے علاقے میں 3+ سال (+20)", pts: 20 },
        { id: "bLic", label: "کورین سرٹیفکیٹ یا ڈگری (+20)", pts: 20 },
        { id: "bDrv", label: "کورین ڈرائیونگ لائسنس (+10)", pts: 10 }
      ],
      qPen: "⑤ منفی پوائنٹس (زیادہ سے زیادہ -50)",
      penOpts: [
        { id: "p0", label: "کوئی خلاف ورزی نہیں (0)", pts: 0 },
        { id: "p5", label: "1 بار جرمانہ/ٹیکس/امیگریشن (-5)", pts: -5 },
        { id: "p10", label: "2 بار (-10)", pts: -10 },
        { id: "p15", label: "ٹیکس/امیگریشن 3 بار (-15)", pts: -15 },
        { id: "p20", label: "جرمانہ 3+ بار (-20)", pts: -20 }
      ],
      goFormBtn: "📩 Messenger کے ذریعے درخواست بھیجیں →",
      serviceNote: "✨ ہم آپ کی دستاویزات اعلیٰ معیار کے ساتھ تیار کر کے دیں گے۔ ہم سے رابطہ کریں۔",
      regTitle: "🗺️ 2025~2026 علاقے اور کوٹہ",
      regList: [
        { r: "بوسان (300)", d: "ڈونگ-گو، سو-گو، یونگدو-گو" },
        { r: "دیگو (150)", d: "نام-گو، سو-گو" },
        { r: "گیونگی (130)", d: "یونچون-گن، گاپیونگ-گن" },
        { r: "گانگون (229)", d: "سامچوک، ہونگچون، ہوئنگسونگ، یونگول، گوسونگ، یانگیانگ، چولوون" },
        { r: "چنگ بک (311)", d: "جےچون، بوئن، اوکچون، یونگدونگ، گوئسان، دانیانگ" },
        { r: "چنگ نام (798)", d: "گونگجو، بوریونگ، نونسان، گمسان، بویو، سوچون، چونگیانگ، یسان، تائیان" },
        { r: "جون بک (796)", d: "جونگ اپ، نامون، گم جے، جینان، موجو، جانگسو، امسل، سنچانگ، گوچانگ، بوان" },
        { r: "جون نام (386)", d: "گوکسونگ، گوہنگ، ہواسن، جانگہنگ، گانگ جن، ہےنام، یونگام، یونگگوانگ، جانگسونگ، جندو، شنان، دامیانگ، بوسونگ" },
        { r: "گیونگ بک (781)", d: "اندونگ، یونگجو، یونگچون، سانگجو، منگیونگ، اویسونگ، چونگسونگ، یونگیانگ، یونگدوک، چونگدو، گوریونگ، سونگجو، بونگہوا، الجین، اللنگ" },
        { r: "گیونگ نام (1,191)", d: "مریانگ، اویریونگ، ہامان، چانگنیونگ، گوسونگ، نامہے، ہادونگ، سانچونگ، ہامیانگ، گوچانگ، ہپچون" }
      ],
      docTitle: "📋 13 لازمی دستاویزات",
      docs: [
        { t: "1. درخواست فارم (#34)، پاسپورٹ، تصویر، ARC", d: "بنیادی دستاویزات" },
        { t: "2. خود تشخیصی پوائنٹس شیٹ", d: "درخواست گزار خود پر کر کے دستخط کرے" },
        { t: "3. ذاتی کوائف فارم", d: "تعلیم اور خاندانی تفصیلات" },
        { t: "4. معیاری ملازمت کا معاہدہ (E-7-4R)", d: "تنخواہ 26ملین+/سال، مدت 2+ سال" },
        { t: "5. آمدنی کا سرٹیفکیٹ", d: "گزشتہ 2 سال کی اوسط آمدنی" },
        { t: "6. کورین زبان سرٹیفکیٹ (TOPIK / KIIP)", d: "2026 تک عارضی رعایت موجود ہے" },
        { t: "7. ضمانتی خط", d: "آجر کے دستخط کے ساتھ" },
        { t: "8. رہائش کا ثبوت", d: "کرایہ نامہ وغیرہ" },
        { t: "9. کمپنی کا بزنس رجسٹریشن", d: "موجودہ یا نئی کمپنی" },
        { t: "10. کمپنی ٹیکس کلیئرنس سرٹیفکیٹ", d: "ٹیکس واجبات پر درخواست مسترد ہوگی" },
        { t: "11. 4 انشورنس فہرست", d: "کورین ملازمین کی تعداد چیک کرنے کے لیے" },
        { t: "12. کمپنی سفارشی خط + مالک کا شناختی کارڈ", d: "1+ سال سروس والی کمپنی" },
        { t: "13. صوبائی گورنر/میئر کا سفارشی خط", d: "اجراء سے 3 ماہ تک کارآمد" }
      ],
      rule5Title: "📅 HiKorea آن لائن درخواست — پیدائش کے سال کے آخری ہندسے کے مطابق",
      rule5Body: "پیر (1, 6) · منگل (2, 7) · بدھ (3, 8) · جمعرات (4, 9) · جمعہ (5, 0)",
      formTitle: "📩 E-7-4R درخواست · مشاورت",
      formDesc: "نیچے تفصیلات درج کر کے بٹن دبائیں، متن کاپی ہو کر Facebook Messenger خود بخود کھل جائے گا۔",
      fName: "پورا نام (انگریزی میں — ARC کے مطابق)",
      fNamePh: "مثال: ALI KHAN",
      fBirth: "ARC نمبر",
      fBirthPh: "مثال: 900101-5123456",
      fPhone: "فون نمبر",
      fPhonePh: "مثال: 010-1234-5678",
      fVisa: "موجودہ ویزا",
      visaOpts: ["E-9", "E-10", "H-2", "D-10", "E-7-4 (تبدیلی)"],
      fNote: "مطلوبہ علاقہ / اضافی نوٹ",
      fNotePh: "مثال: مریانگ، 215 پوائنٹس، کمپنی سفارش دے سکتی ہے",
      submitBtn: "📩 Messenger کے ذریعے بھیجیں →",
      errReq: "براہ کرم نام اور فون نمبر درج کریں۔",
      copiedOk: "✅ کاپی ہو گیا! کھلنے والی Messenger ونڈو میں Paste کر کے بھیجیں۔",
      footerTitle: "DAON 행정사 (다온행정사)",
      footerDesc: "کوریا ویزا، رہائش اور انتظامی قانون کی مشاورت",
      footerTel: "📞 کوریا: 010-7501-1345 / 010-8676-3388 · منگولیا: 7255-1345 / 7212-0021",
      footerLink: "Facebook پیج دیکھیں →"
    }
  };

  var state = {
    lang: window.__LANG__ || "mn",
    tab: 0,
    inc: "i50",
    kor: "k50",
    age: "a60",
    bonus: { bProv: true, bCorp: true },
    pen: "p0",
    docs: {},
    visa: 0
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function calcTotal(t) {
    var incPts = 0, korPts = 0, agePts = 0, bonPts = 0, penPts = 0;
    t.incOpts.forEach(function (o) { if (o.id === state.inc) incPts = o.pts; });
    t.korOpts.forEach(function (o) { if (o.id === state.kor) korPts = o.pts; });
    t.ageOpts.forEach(function (o) { if (o.id === state.age) agePts = o.pts; });
    t.bonusOpts.forEach(function (o) { if (state.bonus[o.id]) bonPts += o.pts; });
    t.penOpts.forEach(function (o) { if (o.id === state.pen) penPts = o.pts; });
    return {
      total: Math.max(0, incPts + korPts + agePts + bonPts + penPts),
      inc: incPts,
      kor: korPts
    };
  }

  function render() {
    var t = T[state.lang] || T.mn;
    document.documentElement.lang = state.lang;
    document.title = t.title;
    var root = document.getElementById("app");
    var html = "";

    html += '<div class="topbar">';
    html += '<a class="fb-badge" href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener">' + esc(t.badge) + '</a>';
    html += '<div class="lang-switch">';
    LANGS.forEach(function (l) {
      html += '<button class="lang-btn' + (state.lang === l.code ? " active" : "") + '" data-lang="' + l.code + '">' + esc(l.label) + '</button>';
    });
    html += '</div></div>';

    html += '<div class="hero"><h1>' + esc(t.title) + '</h1><p>' + esc(t.sub) + '</p></div>';

    html += '<div class="tabs">';
    t.tabs.forEach(function (label, idx) {
      html += '<button class="tab-btn' + (state.tab === idx ? " active" : "") + '" data-tab="' + idx + '">' + esc(label) + '</button>';
    });
    html += '</div>';

    if (state.tab === 0) {
      var sc = calcTotal(t);
      var isPass = sc.total >= 200 && sc.inc >= 50 && sc.kor >= 50;
      var isKip = !isPass && sc.total >= 150 && sc.inc >= 50 && sc.kor === 0;
      var statusTxt = isPass ? t.scorePass : (isKip ? t.scoreKip : t.scoreFail);

      html += '<div class="score-sticky ' + (isPass ? "pass" : "warn") + '">';
      html += '<div><div class="score-big">' + sc.total + ' / 300</div><div class="score-sub">' + esc(statusTxt) + '</div></div>';
      html += '</div>';

      html += '<div class="panel"><h2>' + esc(t.calcTitle) + '</h2><p class="muted">' + esc(t.calcSub) + '</p>';

      html += '<div class="calc-group"><div class="calc-label">' + esc(t.qInc) + '</div><div class="opt-grid">';
      t.incOpts.forEach(function (o) {
        html += '<button class="opt-btn' + (state.inc === o.id ? " selected" : "") + '" data-inc="' + o.id + '"><span>' + esc(o.label) + '</span><span class="opt-pts">' + o.pts + '</span></button>';
      });
      html += '</div></div>';

      html += '<div class="calc-group"><div class="calc-label">' + esc(t.qKor) + '</div><div class="opt-grid">';
      t.korOpts.forEach(function (o) {
        html += '<button class="opt-btn' + (state.kor === o.id ? " selected" : "") + '" data-kor="' + o.id + '"><span>' + esc(o.label) + '</span><span class="opt-pts">' + o.pts + '</span></button>';
      });
      html += '</div></div>';

      html += '<div class="calc-group"><div class="calc-label">' + esc(t.qAge) + '</div><div class="opt-grid">';
      t.ageOpts.forEach(function (o) {
        html += '<button class="opt-btn' + (state.age === o.id ? " selected" : "") + '" data-age="' + o.id + '"><span>' + esc(o.label) + '</span><span class="opt-pts">' + o.pts + '</span></button>';
      });
      html += '</div></div>';

      html += '<div class="calc-group"><div class="calc-label">' + esc(t.qBonus) + '</div><div class="opt-grid">';
      t.bonusOpts.forEach(function (o) {
        html += '<button class="opt-btn' + (state.bonus[o.id] ? " selected" : "") + '" data-bon="' + o.id + '"><span>' + esc(o.label) + '</span><span class="opt-pts">+' + o.pts + '</span></button>';
      });
      html += '</div></div>';

      html += '<div class="calc-group"><div class="calc-label">' + esc(t.qPen) + '</div><div class="opt-grid">';
      t.penOpts.forEach(function (o) {
        html += '<button class="opt-btn' + (state.pen === o.id ? " selected" : "") + '" data-pen="' + o.id + '"><span>' + esc(o.label) + '</span><span class="opt-pts">' + o.pts + '</span></button>';
      });
      html += '</div></div>';

      html += '<h2 class="sec-title">' + esc(t.eligTitle) + '</h2><div class="req-list">';
      t.eligList.forEach(function (it) {
        html += '<div class="req-item"><div class="req-body"><div class="req-title">' + esc(it.t) + '</div><div class="req-desc">' + esc(it.b) + '</div></div></div>';
      });
      html += '</div>';

      html += '<div class="tip-box" style="margin-bottom:12px;background:#eef5ff;border-color:#c6dafc;"><div style="font-size:14px;font-weight:700;color:#0b57d0;">' + esc(t.serviceNote) + '</div></div>';
      html += '<button id="goFormBtn" style="width:100%;padding:13px;border:none;border-radius:12px;background:#0b57d0;color:#fff;font-size:15px;font-weight:700;cursor:pointer;">' + esc(t.goFormBtn) + '</button>';
      html += '</div>';
    } else if (state.tab === 1) {
      html += '<div class="panel"><h2>' + esc(t.regTitle) + '</h2><div class="grid-cards" style="margin-top:10px;">';
      t.regList.forEach(function (rg) {
        html += '<div class="info-card"><div class="info-head"><strong>' + esc(rg.r) + '</strong></div><div class="info-val" style="font-size:13px;font-weight:500;">' + esc(rg.d) + '</div></div>';
      });
      html += '</div>';

      html += '<div class="tip-box" style="margin-bottom:14px;"><h3>' + esc(t.rule5Title) + '</h3><div style="font-size:13.5px;">' + esc(t.rule5Body) + '</div></div>';

      html += '<h2 class="sec-title">' + esc(t.docTitle) + '</h2><div class="doc-list">';
      t.docs.forEach(function (doc, idx) {
        var checked = !!state.docs[idx];
        html += '<div class="doc-card' + (checked ? " done" : "") + '"><div class="doc-row">';
        html += '<input type="checkbox" id="doc_' + idx + '" data-doc="' + idx + '"' + (checked ? " checked" : "") + '>';
        html += '<label class="doc-title" for="doc_' + idx + '">' + esc(doc.t) + '</label>';
        html += '</div><div class="req-desc" style="margin-top:4px;padding-left:29px;">' + esc(doc.d) + '</div></div>';
      });
      html += '</div>';
      html += '<div class="tip-box" style="margin-top:14px;margin-bottom:12px;background:#eef5ff;border-color:#c6dafc;"><div style="font-size:14px;font-weight:700;color:#0b57d0;">' + esc(t.serviceNote) + '</div></div>';
      html += '<button id="goFormBtn2" style="width:100%;padding:13px;border:none;border-radius:12px;background:#0b57d0;color:#fff;font-size:15px;font-weight:700;cursor:pointer;">' + esc(t.goFormBtn) + '</button>';
      html += '</div>';
    } else {
      html += '<div class="panel"><h2>' + esc(t.formTitle) + '</h2><p class="muted">' + esc(t.formDesc) + '</p>';
      html += '<div style="display:flex;flex-direction:column;gap:11px;">';
      html += '<label style="font-size:13.5px;font-weight:700;">' + esc(t.fName) + ' *<input id="fName" type="text" placeholder="' + esc(t.fNamePh) + '" style="width:100%;margin-top:4px;padding:10px;border:1px solid #d4dfef;border-radius:10px;font-size:14px;"></label>';
      html += '<label style="font-size:13.5px;font-weight:700;">' + esc(t.fBirth) + ' *<input id="fBirth" type="text" placeholder="' + esc(t.fBirthPh) + '" style="width:100%;margin-top:4px;padding:10px;border:1px solid #d4dfef;border-radius:10px;font-size:14px;"></label>';
      html += '<label style="font-size:13.5px;font-weight:700;">' + esc(t.fPhone) + ' *<input id="fPhone" type="tel" placeholder="' + esc(t.fPhonePh) + '" style="width:100%;margin-top:4px;padding:10px;border:1px solid #d4dfef;border-radius:10px;font-size:14px;"></label>';
      html += '<div><div style="font-size:13.5px;font-weight:700;margin-bottom:6px;">' + esc(t.fVisa) + '</div><div style="display:flex;flex-wrap:wrap;gap:6px;">';
      t.visaOpts.forEach(function (v, idx) {
        html += '<button type="button" class="opt-btn' + (state.visa === idx ? " selected" : "") + '" data-visa="' + idx + '">' + esc(v) + '</button>';
      });
      html += '</div></div>';
      html += '<label style="font-size:13.5px;font-weight:700;">' + esc(t.fNote) + '<textarea id="fNote" rows="2" placeholder="' + esc(t.fNotePh) + '" style="width:100%;margin-top:4px;padding:10px;border:1px solid #d4dfef;border-radius:10px;font-size:14px;font-family:inherit;"></textarea></label>';
      html += '<div id="formMsg" style="display:none;padding:10px 12px;border-radius:10px;font-size:13px;font-weight:600;"></div>';
      html += '<div class="tip-box" style="background:#eef5ff;border-color:#c6dafc;"><div style="font-size:14px;font-weight:700;color:#0b57d0;">' + esc(t.serviceNote) + '</div></div>';
      html += '<button type="button" id="sendMsgBtn" style="width:100%;padding:13px;border:none;border-radius:12px;background:#0b57d0;color:#fff;font-size:15px;font-weight:700;cursor:pointer;">' + esc(t.submitBtn) + '</button>';
      html += '</div></div>';
    }

    html += '<div style="margin-top:22px;padding:16px;border-radius:14px;background:#fff;border:1px solid #e1e9f5;text-align:center;">';
    html += '<div style="font-weight:800;font-size:15px;color:#0b57d0;">' + esc(t.footerTitle) + '</div>';
    html += '<div style="font-size:13px;color:#47576e;margin-top:4px;">' + esc(t.footerDesc) + '</div>';
    html += '<div style="font-size:13px;font-weight:600;color:#162235;margin-top:6px;">' + esc(t.footerTel) + '</div>';
    html += '<a href="' + esc(t.badgeUrl) + '" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;padding:8px 16px;border-radius:999px;background:#0b57d0;color:#fff;text-decoration:none;font-size:13px;font-weight:700;">' + esc(t.footerLink) + '</a>';
    html += '</div>';

    root.innerHTML = html;

    root.querySelectorAll("[data-lang]").forEach(function (b) {
      b.onclick = function () {
        state.lang = b.getAttribute("data-lang");
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", state.lang + ".html");
        }
        render();
      };
    });
    root.querySelectorAll("[data-tab]").forEach(function (b) {
      b.onclick = function () {
        state.tab = parseInt(b.getAttribute("data-tab"), 10);
        render();
      };
    });
    root.querySelectorAll("[data-inc]").forEach(function (b) {
      b.onclick = function () { state.inc = b.getAttribute("data-inc"); render(); };
    });
    root.querySelectorAll("[data-kor]").forEach(function (b) {
      b.onclick = function () { state.kor = b.getAttribute("data-kor"); render(); };
    });
    root.querySelectorAll("[data-age]").forEach(function (b) {
      b.onclick = function () { state.age = b.getAttribute("data-age"); render(); };
    });
    root.querySelectorAll("[data-bon]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-bon");
        state.bonus[id] = !state.bonus[id];
        render();
      };
    });
    root.querySelectorAll("[data-pen]").forEach(function (b) {
      b.onclick = function () { state.pen = b.getAttribute("data-pen"); render(); };
    });
    root.querySelectorAll("[data-doc]").forEach(function (c) {
      c.onchange = function () { state.docs[c.getAttribute("data-doc")] = c.checked; render(); };
    });
    root.querySelectorAll("[data-visa]").forEach(function (b) {
      b.onclick = function () { state.visa = parseInt(b.getAttribute("data-visa"), 10); render(); };
    });

    var gf = document.getElementById("goFormBtn");
    if (gf) gf.onclick = function () { state.tab = 2; render(); window.scrollTo(0, 0); };
    var gf2 = document.getElementById("goFormBtn2");
    if (gf2) gf2.onclick = function () { state.tab = 2; render(); window.scrollTo(0, 0); };

    var sb = document.getElementById("sendMsgBtn");
    if (sb) {
      sb.onclick = function () {
        var name = (document.getElementById("fName").value || "").trim();
        var birth = (document.getElementById("fBirth").value || "").trim();
        var phone = (document.getElementById("fPhone").value || "").trim();
        var note = (document.getElementById("fNote").value || "").trim();
        var msgBox = document.getElementById("formMsg");
        if (!name || !phone) {
          msgBox.style.display = "block";
          msgBox.style.background = "#fdecea";
          msgBox.style.color = "#b3261e";
          msgBox.textContent = t.errReq;
          return;
        }
        var scNow = calcTotal(t);
        var visaTxt = t.visaOpts[state.visa] || "E-9";
        var payload = "[E-7-4R Visa Request]\n" +
          "Name: " + name + "\n" +
          "ARC: " + (birth || "-") + "\n" +
          "Phone: " + phone + "\n" +
          "Current Visa: " + visaTxt + "\n" +
          "Calc Score: " + scNow.total + " / 300\n" +
          "Note: " + (note || "-");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(payload).catch(function () {});
        }
        msgBox.style.display = "block";
        msgBox.style.background = "#e6f4ea";
        msgBox.style.color = "#137333";
        msgBox.textContent = t.copiedOk;
        var mUrl = t.meUrl + "?text=" + encodeURIComponent(payload);
        window.open(mUrl, "_blank", "noopener");
      };
    }
  }

  render();
})();
