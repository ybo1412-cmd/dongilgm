# 동일정공 × ENKONG 홈페이지

정적 HTML / CSS / JavaScript 기반 유리가공 자동화 설비 소개 사이트입니다. 별도 빌드 과정 없이 바로 미리보기 및 배포할 수 있습니다.

## 폴더 구조

```text
dongil-enkong/
├── index.html      # 메인 페이지 (SEO / Open Graph / JSON-LD 포함)
├── styles.css      # 반응형 디자인 및 모달/드로어 스타일
├── script.js       # 설비 39종(국산 4 + 수입 35) + 중고기계수리사업부 4개 항목 데이터, 필터/검색, 다국어(KO/EN), 모달, 견적 폼
├── images/         # 영문 소문자 파일명으로 정리된 이미지 (44개 + 로고 심볼 1개)
├── netlify.toml    # Netlify 배포·보안·캐시 설정
├── robots.txt      # 검색엔진 크롤링 허용 설정
├── .nojekyll       # GitHub Pages 정적 서빙 설정
└── README.md       # 배포 및 운영 안내
```

## 반영된 주요 개선 사항

1. **파일 정리 및 미리보기 준비**: `C:\Users\ybo96\Downloads\장비사진`의 `.webp` 이미지 18개를 원본 보존 상태로 복사하고, 웹 안전 영문 파일명으로 정리했습니다.
   - 기존 HTML에서 깨질 뻔한 파일명 수정: `수입엔콩수직큐면기.webp` → 실제 파일 `수입엔콩수입수직큐면기.webp` → `images/enkong-zm9j-zm11j.webp`
   - 오타·이중 공백 정리: `THCHWIN` → `techwin-twqx-sponge.webp`, `HANTECH  점보형` → `hantech-m8-33h.webp`
   - 누락돼 있던 **`ZM9 / ZM11 유리 직선 면취·연마기`**(`images/enkong-vertical-edger.webp`) 설비 카드 추가 (국산 4종 + 수입 13종 = 총 17종)
2. **디자인·UX 개선**:
   - 모바일 햄버거 드로어 메뉴(`960px` 이하) 및 스크롤 진행바, Active 메뉴 Scroll-Spy, 맨 위로 버튼
   - 필터 선택 상태에서 상단 메뉴/히어로 링크 클릭 시 숨겨진 섹션 필터를 자동 전환하도록 수정
   - 사양표 카드 썸네일에 `object-fit: contain` 적용(글자·표 잘림 방지)
   - 키보드 접근성 지원 및 라이트박스 모달 고도화(이전/다음 이동, 확대 100%/155%/210%, 이 설비 견적 바로가기)
3. **기능 추가**:
   - **견적 문의 폼**: 설비 자동 선택, 유효성 검사, 이메일 앱 연동(`mailto:`), 문의 내용 클립보드 복사
   - **오시는 길 / 지도**: 충남 천안시 부대동 302-4 구글 지도 임베드 + 네이버/카카오/구글 지도 바로가기 + 주소/이메일 원클릭 복사
   - **다국어 전환(KO / EN)**: 상단 `KO | EN` 토글, `localStorage` 상태 유지
   - **SEO / Open Graph / Twitter Card / JSON-LD / Inline SVG Favicon**
4. **배포 준비**: `netlify.toml`, `.nojekyll`, `robots.txt` 포함.

## 이미지 파일명 매핑표

| 기존 파일명 (`Downloads\장비사진`) | 정리된 파일명 (`images/`) | 비고 |
| --- | --- | --- |
| `동일정공 공장.webp` | `dongil-factory.webp` | 생산 네트워크 |
| `동일직선각면기MDE-Series.webp` | `dongil-mde-series.webp` | 국산 |
| `동일수직각면기 MDE-11.webp` | `dongil-mde-11.webp` | 국산 |
| `동일직선면취기.webp` | `dongil-straight-bevel.webp` | 국산 |
| `동일거울부식방지시스템.webp` | `dongil-mirror-coating-line.webp` | 국산 |
| `수입엔콩양각면기라인.webp` | `enkong-sm24-line.webp` | 히어로 + 수입 |
| `수입엔콩 양각면기.webp` | `enkong-sm24.webp` | 수입 |
| `수입엔콩양각면기사양.webp` | `enkong-sm24-specs.webp` | 수입 |
| `수입엔콩 수직각면기.webp` | `enkong-vertical-edger.webp` | **신규 추가 (ZM9/ZM11)** |
| `수입엔콩수입수직큐면기.webp` | `enkong-zm9j-zm11j.webp` | 기존 HTML 경로 불일치 수정 |
| `수입엔콩수직베벨면취기.webp` | `enkong-xm351.webp` | 수입 |
| `수입엔콩접합유리수직각면기.webp` | `enkong-zm10w.webp` | 수입 |
| `수입HANTECH  점보형 시밍기.webp` | `hantech-m8-33h.webp` | 이중 공백 정리 |
| `수입HANTECH 로우이도막탈피시밍기.webp` | `hantech-fb-lowe.webp` | 수입 |
| `수입HANTECH 시밍기자동화라인.webp` | `hantech-4side-line.webp` | 수입 |
| `수입TECHWIN 세척기.webp` | `techwin-twqx-washer.webp` | 수입 |
| `수입TECHWIN 수직세척기.webp` | `techwin-twlqx-vertical.webp` | 수입 |
| `수입THCHWIN 스펀지롤러세척기.webp` | `techwin-twqx-sponge.webp` | 오타(`THCHWIN`) 정리 |
| 채팅 업로드 사진 1 (구동부·컨베이어 정비) | `repair-drive-conveyor.webp` | 중고기계수리사업부 |
| 채팅 업로드 사진 2 (제어반·전장 진단) | `repair-control-panel.webp` | 중고기계수리사업부 |
| 채팅 업로드 사진 3 (시운전·품질 검증) | `repair-commissioning-test.webp` | 중고기계수리사업부 |
| 채팅 업로드 사진 4 (동력축·공압 정밀 정렬) | `repair-mechanical-alignment.webp` | 중고기계수리사업부 |
| HUASHIL 카탈로그 7종 (절단기·라인·보관랙) | `huashil-*.webp` | 수입 · HUASHIL (7종) |
| GUDE TECH 카탈로그 7종 (레이저·드릴링·실적) | `gude-*.webp` | 수입 · GUDE TECH (7종) |
| HUASHIL 로봇 암 (HSR-GRA1200) | `huashil-hsr-gra1200.webp` | 수입 · HUASHIL (총 8종) |
| QH GLASS 카탈로그 2종 (B-bending·S-시리즈) | `qhglass-*.webp` | 수입 · QH GLASS (2종) |
| HANJIANG 복층유리 자동화 라인 | `hanjiang-ig-line.webp` | 수입 · HANJIANG (1종) |
| SUNKON 양면 라운드 면취 라인 (CGSY2520-12) | `sunkon-cgsy2520-12.webp` | 수입 · SUNKON (1종) |
| HAN DONG 카탈로그 2종 (안전유리 라인·강화 퍼니스) | `handong-*.webp` | 수입 · HAN DONG (2종) |
| 추가 업로드 이미지 | `tianyi-tysk-2208.webp` | **신규 추가 (TIANYI TYSK-2208 드릴링·밀링 복합기)** |

## 로컬 미리보기

- **간단 실행**: `index.html`을 브라우저로 직접 열어 확인
- **권장 실행**: PowerShell에서 프로젝트 폴더로 이동 후 `python -m http.server 8000` 실행 → `http://localhost:8000`

## 배포 안내

### 방법 A: Netlify (가장 간편, 드래그 앤 드롭)
1. [app.netlify.com](https://app.netlify.com/) 로그인
2. **Add new site → Deploy manually** 선택
3. 이 `dongil-enkong` 폴더 전체를 업로드하면 즉시 배포됩니다 (`netlify.toml` 자동 적용).

### 방법 B: GitHub Pages
1. GitHub에 새 저장소를 만들고 이 폴더의 모든 파일을 push합니다.
2. **Settings → Pages → Source: Deploy from a branch (`main` / `/ (root)`)** 선택
3. 잠시 후 `https://<사용자명>.github.io/<저장소명>/` 주소로 배포됩니다.

## 배포 후 권장 체크리스트

- **도메인 확정 후 SEO 업데이트**: `index.html`의 `og:image`, `twitter:image`를 `https://실제도메인/images/enkong-sm24-line.webp` 같은 절대 URL로 변경하세요.
- **서버 수신형 문의 폼 전환(선택)**: 현재 문의 폼은 백엔드 없이 동작하도록 `mailto:`와 클립보드 복사를 사용합니다. 이메일 클라이언트 없이 서버로 바로 수신하려면 **Netlify Forms**(`data-netlify="true"`) 또는 **Formspree**(`action="https://formspree.io/f/..." method="POST"`)를 연결하면 됩니다.
- **새 설비 추가 방법**: `images/`에 영문 `.webp` 파일을 넣고 `script.js` 상단 `PRODUCTS` 배열에 항목 하나만 추가하면 카드, 검색, 필터, 모달, 견적 드롭다운에 모두 자동 반영됩니다.
