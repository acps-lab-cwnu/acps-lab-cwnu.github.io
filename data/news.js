// 소식: 교수·학생 수상 및 연구실 주요 소식. 새 소식은 맨 위에 추가하세요.
// type은 "Faculty Award" / "Student Award" / "Event" 중 하나.
// 선택 필드: pinned(true면 최상단 고정), title(제목), summary(요약), image(사진 경로), imageAlt(사진 설명), url(링크), linkLabel(링크 문구).
// 첫 페이지에는 위에서부터 5개만 표시됩니다.
window.NEWS = [
  {
    "date": "Now Open",
    "type": "Event",
    "pinned": true,
    "title": "We are recruiting M.S./Ph.D. students and undergraduate researchers",
    "summary": "ACPS Lab at the Department of Artificial Intelligence & Defense Engineering, Changwon National University is welcoming motivated graduate students and undergraduate research interns in structural integrity, underwater acoustics (TS & URN), and physics-informed AI & digital twins. Tuition support, monthly stipends, and conference travel are provided.",
    "url": "contact.html",
    "linkLabel": "Read the details"
  },
  {
    "date": "2026",
    "type": "Event",
    "title": "Paper published in Applied Acoustics on air-bubble acoustic insertion loss",
    "summary": "Our paper \"Acoustic insertion loss induced by air bubble caps beneath one-side fluid-loaded plate\" (Lee JY, Cho DS, Kim K*, Park SJ*) has been published in Applied Acoustics (SCIE), quantifying underwater noise attenuation by controlled air-bubble caps.",
    "image": "images/research/nb-kv2-01.jpg",
    "imageAlt": "Stiffened plate with air bubble caps in the water tank",
    "url": "https://doi.org/10.1016/j.apacoust.2026.111485",
    "linkLabel": "Read the paper"
  },
  {
    "date": "2026",
    "type": "Event",
    "title": "Paper published in IJNAOE on neural-network design optimization of submarine domes",
    "summary": "Our paper \"Design Optimization of Submarine Torispherical Domes using Data Information Integrated Neural Networks\" (Park SH, Park SJ*) has been published in the International Journal of Naval Architecture and Ocean Engineering (SCIE).",
    "image": "images/research/t4-dome-buckling.jpg",
    "imageAlt": "Submarine torispherical dome buckling and design optimization",
    "url": "https://doi.org/10.1016/j.ijnaoe.2026.100780",
    "linkLabel": "Read the paper"
  },
  {
    "date": "2026",
    "type": "Event",
    "title": "Paper published in IJNAOE on OptiX GPU ray-shooting target strength analysis",
    "summary": "Our collaborative paper \"Enhancement of the Computational Performance for Near- and Far-Field Target Strength Analysis Using OptiX-based Shooting and Bouncing Rays Method\" has been published in IJNAOE (SCIE).",
    "image": "images/research/nb-kv2-hero.jpg",
    "imageAlt": "Submarine target strength and underwater radiated noise visualization",
    "url": "https://doi.org/10.1016/j.ijnaoe.2026.100778",
    "linkLabel": "Read the paper"
  },
  {
    "date": "2026.04",
    "type": "Event",
    "title": "ROK Navy research project launched on digital-twin architecture for unmanned naval systems",
    "summary": "ACPS Lab joined a Republic of Korea Navy R&D project deriving design-stage requirements for remote control and condition-monitoring digital twins of unmanned naval systems (Apr – Dec 2026).",
    "image": "images/research/nb-kv3-02.jpg",
    "imageAlt": "Unmanned boat remote operation and Unity digital twin",
    "url": "projects.html?thrust=ai-twin",
    "linkLabel": "View AI & Digital Twin projects"
  },
  {"date": "2025", "type": "Faculty Award", "text": "논문상 · 대한조선학회"},
  {"date": "2025", "type": "Student Award", "text": "자율운항보트 경진대회 지식재산창의설계상(지식재산처장상) · 대한조선학회"},
  {"date": "2025", "type": "Faculty Award", "text": "표창패 · 부산광역시 남구청장"},
  {"date": "2025", "type": "Student Award", "text": "해양플랜트 서비스산업 아이디어 경진대회 장려상 · 해양수산부"},
  {"date": "2025", "type": "Faculty Award", "text": "감사장 · 해군참모총장"},
  {"date": "2025", "type": "Student Award", "text": "미래 함정 아이디어 공모전 우수상(한화오션 대표이사상) · 대한민국 해군"},
  {"date": "2025", "type": "Faculty Award", "text": "우수논문상 · 해군참모총장"},
  {"date": "2025", "type": "Student Award", "text": "창의적 종합 설계 경진대회 은상 · 부경대학교"},
  {"date": "2025", "type": "Faculty Award", "text": "우수교직원상(총장상) · 동명대학교"},
  {"date": "2025", "type": "Student Award", "text": "지역혁신 아이디어 경진대회 장려상 · 대한전기학회"},
  {"date": "2025", "type": "Faculty Award", "text": "우수논문상 · 한국CDE학회장"},
  {"date": "2024", "type": "Faculty Award", "text": "우수논문상 · 해군참모총장"},
  {"date": "2024", "type": "Student Award", "text": "자율운항보트 경진대회 창의아이디어혁신상(특허청장상) · 대한조선학회"},
  {"date": "2024", "type": "Student Award", "text": "해양플랜트 서비스산업 아이디어 경진대회 장려상 · 해양수산부"},
  {"date": "2023", "type": "Student Award", "text": "해양플랜트 서비스산업 아이디어 경진대회 장려상 · 해양수산부"},
  {"date": "2023", "type": "Student Award", "text": "미래 함정 아이디어 공모전 우수상(함정기술연구회장상) · 대한민국 해군"},
  {"date": "2023", "type": "Student Award", "text": "부산 아이디어 & 발명 경진대회 최우수상 · 동명대학교"},
  {"date": "2023", "type": "Student Award", "text": "울산 기발한 배 콘테스트 아이디어상 및 장려상 · 울산조선해양축제추진위원회"},
  {"date": "2023", "type": "Student Award", "text": "자율운항보트 경진대회 장려상 · 대한전기학회"},
  {"date": "2023", "type": "Student Award", "text": "지역혁신형 창업 아이디어 페스티벌 은상 및 인기상 · 대한전기학회"},
  {"date": "2022", "type": "Student Award", "text": "자율운항보트 경진대회 설계·제작부문 입상 및 장려상 · 대한조선학회"},
  {"date": "2022", "type": "Student Award", "text": "두잉(Do-ing) 영상 공모전 장려상 · 동명대학교"},
  {"date": "2022", "type": "Student Award", "text": "모형차 자율주행 경진대회 최우수상 · 한동대학교 SW중심대학"},
  {"date": "2021", "type": "Student Award", "text": "캡스톤디자인 경진대회 장려상 · 한국트라이볼로지학회"},
  {"date": "2021", "type": "Student Award", "text": "자율운항보트 경진대회 장려상 · 대한조선학회"},
  {"date": "2019", "type": "Faculty Award", "text": "우수논문상 최우수상(해양기술부문) · 해양수산부장관"},
  {"date": "2015", "type": "Faculty Award", "text": "학생 우수논문 발표상(재료분야) · 한국해양공학회장"}
];
