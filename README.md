# Prof. Sung-Ju Park — Academic Portfolio & Lab Website

Official GitHub Pages website for **Professor Sung-Ju Park (박성주 교수님)**, head of the **Advanced Cyber-Physical Systems Laboratory (ACPS Lab / 사이버물리시스템 연구실)** at the Department of Artificial Intelligence & Defense Engineering, Changwon National University.

- **Institution:** Department of Artificial Intelligence & Defense Engineering (인공지능디펜스공학과), Changwon National University (previously Tongmyong University)
- **Site:** https://acps-lab-cwnu.github.io · **Repository:** https://github.com/acps-lab-cwnu/acps-lab-cwnu.github.io

---

## 📁 구조

```text
index.html         Home: 소개, 숫자(자동), 연구 분야 3개 카드, 대표 논문, News 5개, 교수·모집 카드
people.html        약력, Career Milestone Summary(연표+3단계), Professional Service, Researchers
research.html      연구 분야 3개(방법·그림·대표 논문/과제 자동)
projects.html      연구과제 (data에서 자동, 진행 중과 끝난 해별로 묶음, 주제 거르기와 검색)
publications.html  저널·특허·기술이전·저서·학회 (data에서 자동, 주제 거르기와 검색)
news.html          수상·소식 (data에서 자동, 구분 필터)
contact.html       Join Us & Contact: 지원 방법(#apply), 공동연구(#collaborate), 주소와 지도(#contact)
data/              ← 자주 바뀌는 내용은 여기서만 고칩니다
images/            로고(logo-*.svg), 공유 이미지(og-image.png), 연구 그림(research/), People 단계별 그림(trajectory/)
```

## ✏️ 무엇을 어디서 고치나

| 하고 싶은 것 | 파일 | 요령 |
|---|---|---|
| 수상·소식 | `data/news.js` | 맨 위에 한 줄 추가. `type`: Faculty Award / Student Award / Event. 선택: `pinned`, `title`, `summary`, `image`, `url`, `linkLabel` |
| 논문 | `data/publications.js` | `"journal": [` 바로 아래에 추가. `thrust` 필수, `"featured": true`면 Home 대표 논문. `doi`가 아직 열리지 않는 새 논문은 `"url": "출판사 논문 주소"`를 함께 적고, 열리면 그 줄을 지움 |
| 학회·특허·기술이전 | `data/publications.js` | 해당 목록 맨 위에 `{"year": 2027, "text": "..."}` 또는 문자열 |
| 연구과제 | `data/projects.js` | 맨 위에 추가. `end`(YYYY.MM)가 지나면 자동으로 완료. 그 전에 완료로 바꾸려면 `"done": true` 추가. `thrust` 필수 |
| 약력·학회 활동·연표 | `people.html` | HTML 직접 수정. 학회 활동은 Current와 Past로 나뉩니다. 임기가 끝나면 Past 맨 위로 옮깁니다 |
| 연구 분야 설명·그림 | `research.html` | HTML 직접 수정 |
| 소개 문구 | `index.html` | HTML 직접 수정 |
| 메뉴, 바닥글, 이메일 | HTML 8개 | 한꺼번에 찾아 바꿉니다. 이메일은 `js/main.js`에도 한 곳 있습니다 |
| 검색어 묶음 | `js/main.js`의 `SYN` | `['urn', '수중방사소음']`처럼 적으면 어느 말로 찾아도 같은 결과가 나옵니다. 소문자, 붙임표 없이, 한글은 띄어쓰기 없이 적습니다 |

- `thrust` 값: `structures`(구조·손상) · `acoustics`(수중음향·표적강도·생존성) · `ai-twin`(AI·디지털 트윈) · `""`(해당 없음)
- 쉼표: **항목 사이 쉼표를 빠뜨리면** 그 목록이 안 보입니다. 마지막 항목 뒤 쉼표는 있어도 없어도 됩니다.
- 올린 뒤 GitHub이 자동으로 검사합니다(Validate data). 문법 오류, 시작이 끝보다 늦은 과제, 빈칸, 쪽마다 다른 머리글과 바닥글이 있으면 실패 메일이 옵니다.
- 숫자(과제·논문·학회·기술이전·학생 수상)는 data에서 자동으로 셉니다. 직접 고치지 않습니다.
- `css/`나 `js/` 파일을 고쳤을 때만 모든 HTML(404.html 포함)의 그 파일 `?v=…` 값을 새 값(예: `20261227a`)으로 바꿉니다. `data/`만 고쳤으면 바꿀 것이 없고 10분 안에 반영됩니다.
- 그림은 원본 JPG와 화면용 WebP를 함께 둡니다. 화면용은 큰 그림 `이름-lg.webp`(폭 1280px 이하), 작은 그림 `이름-sm.webp`(폭 640px 이하)입니다. 화면에는 WebP가 보이고 누르면 원본 JPG가 열립니다.
- 그림은 실제 시험 사진과 해석 결과만 씁니다. AI로 만들거나 다시 그린 그림은 쓰지 않습니다. 논문에 실린 그림이면 설명 뒤에 `<span class="rf-src">저널 이름, 연도</span>`로 출처를 적습니다.
- 로컬 미리보기: 이 폴더에서 `python -m http.server 8000` → http://localhost:8000

## 🚀 반영(배포)

- PC: `git pull` → 수정 → `git add -A` → `git commit -m "메시지"` → `git push`
- GitHub 웹: 파일 열기 → 연필 아이콘 → 수정 → **Commit changes** (이후 PC에서 작업할 땐 먼저 `git pull`)
- 1~2분 뒤 반영. 저장소 **Actions** 탭에서 초록 체크 확인. 화면이 그대로면 Ctrl+F5
- 되돌리기: GitHub에서 해당 커밋 → **Revert**
- 카카오톡 미리보기가 예전 그대로면 [카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에서 캐시 초기화

---

## 📬 Contact & Inquiries

- **Email:** [parksj0314@tu.ac.kr](mailto:parksj0314@tu.ac.kr) / [parksj0314@gmail.com](mailto:parksj0314@gmail.com)
- **Office:** Department of Artificial Intelligence & Defense Engineering, Room 208, Building 4 (EoN Hall) (4호관(EoN관) 208호), Changwon National University, 20 Changwondaehak-ro, Uichang-gu, Changwon-si, Gyeongsangnam-do 51140, Republic of Korea

&copy; Prof. Sung-Ju Park. All rights reserved.
