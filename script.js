(function () {
    'use strict';

    // =========================================================================
    // 1. 설비 데이터 (단일 소스: 카드, 검색, 필터, 모달, 견적 드롭다운 자동 연동)
    // =========================================================================
    const PRODUCTS = [
        // --- 동일정공 국산 기계 (4종) ---
        {
            id: 'dongil-mde-series',
            category: 'domestic',
            brand: 'DONGIL',
            image: 'images/dongil-mde-series.webp',
            tag: { ko: '동일정공 국산', en: 'Made in Korea · DONGIL' },
            title: { ko: 'MDE Series 직선 면취·연마기', en: 'MDE Series Straight-Line Edging Machine' },
            desc: {
                ko: '3~25mm 유리 가공, 고강성 주물 구조 및 안정적인 국내산 설비',
                en: '3–25 mm glass processing with heavy-duty cast-iron structure made in Korea'
            },
            specs: {
                ko: 'MDE-8 · MDE-9 · MDE-10 · MDE-11 · 17.5~22 kW',
                en: 'MDE-8 · MDE-9 · MDE-10 · MDE-11 · 17.5–22 kW'
            },
            keywords: 'mde-8 mde-9 mde-10 mde-11 국산 직선 각면기 연마기'
        },
        {
            id: 'dongil-mde-11',
            category: 'domestic',
            brand: 'DONGIL',
            image: 'images/dongil-mde-11.webp',
            tag: { ko: '동일정공 국산', en: 'Made in Korea · DONGIL' },
            title: { ko: 'MDE-11 유리 직선 각면 면취기', en: 'MDE-11 Straight-Line Edging Machine' },
            desc: {
                ko: '다이캐스팅 캐터필러 트랙, 자동 중앙 급유장치 탑재',
                en: 'Die-casting caterpillar track with automatic central lubrication system'
            },
            specs: {
                ko: '각면 각도 0°~45° · 가공 두께 3~30 mm',
                en: 'Angle 0°–45° · Glass thickness 3–30 mm'
            },
            keywords: 'mde-11 수직각면기 직선 각면 국산'
        },
        {
            id: 'dongil-straight-bevel',
            category: 'domestic',
            brand: 'DONGIL',
            image: 'images/dongil-straight-bevel.webp',
            tag: { ko: '동일정공 국산', en: 'Made in Korea · DONGIL' },
            title: { ko: '국산 직선 베벨 면취기', en: 'Straight-Line Bevelling Machine (Korea)' },
            desc: {
                ko: '대한민국 자체 기술 생산, 베벨 각도 3°~30° 정밀 가공',
                en: 'Designed and manufactured in Korea for 3°–30° precision bevelling'
            },
            specs: {
                ko: '가공 두께 3~19 mm · 속도 0.8~4.5 m/min · 18.5 kW',
                en: 'Thickness 3–19 mm · Speed 0.8–4.5 m/min · 18.5 kW'
            },
            keywords: '베벨 면취기 국산 bevel 18.5kw'
        },
        {
            id: 'dongil-mirror-coating-line',
            category: 'domestic',
            brand: 'DONGIL',
            image: 'images/dongil-mirror-coating-line.webp',
            tag: { ko: '동일정공 국산', en: 'Made in Korea · DONGIL' },
            title: { ko: '거울 부식 방지 코팅 L자 라인', en: 'Mirror Anti-Corrosion Coating L-Line' },
            desc: {
                ko: '코팅기 2대 연동, 90도 직각 이송 및 열풍 건조 일체형 시스템',
                en: 'Dual coaters integrated with 90° transfer and hot-air drying unit'
            },
            specs: {
                ko: '코팅기 2대 연동 · 최대 가공 폭 1500~2500 mm',
                en: '2 coaters linked · Max width 1500–2500 mm'
            },
            keywords: '거울 부식 방지 코팅 l자 라인 mirror coating'
        },

        // --- 수입 기계: ENKONG (7종) ---
        {
            id: 'enkong-sm24-line',
            category: 'import',
            brand: 'ENKONG',
            image: 'images/enkong-sm24-line.webp',
            tag: { ko: '수입 · ENKONG', en: 'Import · ENKONG' },
            title: { ko: 'SM24 양각면기 일자 연동 라인', en: 'SM24 Dual In-Line Double Edging Production Line' },
            desc: {
                ko: '유리투입 → 면취 1호기 → 트랜스퍼 90도 → 면취 2호기 → 세척기 → 포장 (총 30M)',
                en: 'Loading → Edger #1 → 90° Transfer → Edger #2 → Washer → Unloading (Total 30M)'
            },
            specs: {
                ko: 'SM24 × 2대 연동 · 두께 3~25 mm · 속도 1.0~15.0 m/min',
                en: 'SM24 × 2 · Thickness 3–25 mm · Speed 1.0–15.0 m/min'
            },
            keywords: 'sm24 양각면기 라인 일자라인 엔콩 double edging line 30m'
        },
        {
            id: 'enkong-sm24',
            category: 'import',
            brand: 'ENKONG',
            image: 'images/enkong-sm24.webp',
            tag: { ko: '수입 · ENKONG', en: 'Import · ENKONG' },
            title: { ko: 'SM24 전자동 고속 양각면기', en: 'SM24 High-Speed Double Straight-Line Edger' },
            desc: {
                ko: '12+1 다축 정밀 연마 헤드, 최대 15 m/min 고속 정밀 가공',
                en: '12+1 multi-spindle grinding heads with up to 15 m/min processing speed'
            },
            specs: {
                ko: '12+1 연마 헤드 · 최대 속도 15 m/min',
                en: '12+1 spindles · Max speed 15 m/min'
            },
            keywords: 'sm24 양각면기 고속 전자동 엔콩'
        },
        {
            id: 'enkong-sm24-specs',
            category: 'import',
            brand: 'ENKONG',
            image: 'images/enkong-sm24-specs.webp',
            tag: { ko: '수입 · ENKONG 사양표', en: 'Import · ENKONG Specs' },
            title: { ko: 'SM24 시리즈 상세 파라미터', en: 'SM24 Series Technical Parameters' },
            desc: {
                ko: 'SM2415 / SM2425 / SM2430 / SM2440 규격, 평행도·대각선 오차 및 소요 면적',
                en: 'Detailed dimensions, tolerance, polishing system and footprint for SM2415–2440'
            },
            specs: {
                ko: 'SM2415 · SM2425 · SM2430 · SM2440 사양 비교표',
                en: 'SM2415 · SM2425 · SM2430 · SM2440 Comparison'
            },
            keywords: 'sm2415 sm2425 sm2430 sm2440 양각면기 사양표'
        },
        {
            id: 'enkong-zm9-zm11',
            category: 'import',
            brand: 'ENKONG',
            image: 'images/enkong-vertical-edger.webp',
            tag: { ko: '수입 · ENKONG', en: 'Import · ENKONG' },
            title: { ko: 'ZM9 / ZM11 유리 직선 면취·연마기', en: 'ZM9 / ZM11 Glass Straight-Line Edging Machine' },
            desc: {
                ko: '고강성 구조와 9축/11축 정밀 연마휠 배열로 안정적인 고속 직선 연마 실현',
                en: 'Rigid frame with 9- or 11-spindle wheel layout for smooth high-speed edging'
            },
            specs: {
                ko: '두께 3~25 mm · 속도 1.26~6.0 m/min · 19.08 / 22 kW',
                en: 'Thickness 3–25 mm · Speed 1.26–6.0 m/min · 19.08 / 22 kW'
            },
            keywords: 'zm9 zm11 직선 면취 연마기 수직각면기 엔콩'
        },
        {
            id: 'enkong-zm9j-zm11j',
            category: 'import',
            brand: 'ENKONG',
            image: 'images/enkong-zm9j-zm11j.webp',
            tag: { ko: '수입 · ENKONG', en: 'Import · ENKONG' },
            title: { ko: 'ZM9J / ZM11J 직선 다단계 면취·연마기', en: 'ZM9J / ZM11J Variable-Angle Edging Machine' },
            desc: {
                ko: '0°~60° 경사각 조절로 평면 연마부터 사선 큐면취까지 동시 처리',
                en: 'Adjustable 0°–60° angle for flat polishing and miter/bevel edging in one pass'
            },
            specs: {
                ko: '경사각 0°~60° · 가공 두께 3~25 mm',
                en: 'Angle 0°–60° · Glass thickness 3–25 mm'
            },
            keywords: 'zm9j zm11j 큐면기 사선 경사각 엔콩'
        },
        {
            id: 'enkong-xm351',
            category: 'import',
            brand: 'ENKONG',
            image: 'images/enkong-xm351.webp',
            tag: { ko: '수입 · ENKONG', en: 'Import · ENKONG' },
            title: { ko: 'XM351 직선 베벨 면취·연마기', en: 'XM351 Straight-Line Bevelling Machine' },
            desc: {
                ko: '최대 40mm 베벨 폭, 3°~30° 경사각 고광택 정밀 연마',
                en: 'Max 40 mm bevel width with 3°–30° high-gloss precision polishing'
            },
            specs: {
                ko: '최대 베벨 폭 40 mm · 베벨 각도 3°~30°',
                en: 'Max bevel width 40 mm · Angle 3°–30°'
            },
            keywords: 'xm351 베벨 면취기 수직베벨 엔콩'
        },
        {
            id: 'enkong-zm10w',
            category: 'import',
            brand: 'ENKONG',
            image: 'images/enkong-zm10w.webp',
            tag: { ko: '수입 · ENKONG', en: 'Import · ENKONG' },
            title: { ko: 'ZM10W 접합유리 직선 면취·연마기', en: 'ZM10W Laminated Glass Edging Machine' },
            desc: {
                ko: '접합유리(3~30mm) 가공에 최적화된 10축 고강성 시스템',
                en: '10-spindle rigid edging system optimized for 3–30 mm laminated glass'
            },
            specs: {
                ko: '가공 두께 3~30 mm · 10축 연마 헤드',
                en: 'Thickness 3–30 mm · 10 spindles'
            },
            keywords: 'zm10w 접합유리 laminated 수직각면기 엔콩'
        },

        // --- 수입 기계: HANTECH (3종) ---
        {
            id: 'hantech-m8-33h',
            category: 'import',
            brand: 'HANTECH',
            image: 'images/hantech-m8-33h.webp',
            tag: { ko: '수입 · HANTECH', en: 'Import · HANTECH' },
            title: { ko: 'M8-33H/I 점보·후판 양면 면취기', en: 'M8-33H/I Jumbo & Thick Glass Double Edger' },
            desc: {
                ko: '초광폭·초장대 점보 유리 및 후판 유리의 정밀 양면 면취 · Low-E 도막 탈피 지원',
                en: 'Heavy-duty double edger for jumbo and thick glass with Low-E deletion'
            },
            specs: {
                ko: '최대 3300×3000 mm · 두께 4~25 mm · 45 kW',
                en: 'Max 3300×3000 mm · Thickness 4–25 mm · 45 kW'
            },
            keywords: 'hantech m8-33h m8-33i hszm33h 점보 시밍기 후판 한텍'
        },
        {
            id: 'hantech-fb-lowe',
            category: 'import',
            brand: 'HANTECH',
            image: 'images/hantech-fb-lowe.webp',
            tag: { ko: '수입 · HANTECH', en: 'Import · HANTECH' },
            title: { ko: 'FB형 면취 + Low-E 도막 탈피기', en: 'FB Series Edging + Low-E Deletion Machine' },
            desc: {
                ko: '유리 면취 가공과 Low-E 테두리 도막 탈피를 동시 처리하는 고효율 설비',
                en: 'Simultaneous glass seaming/edging and Low-E edge coating deletion'
            },
            specs: {
                ko: 'HSZM16FB · HSZM20FB · HSZM25FB',
                en: 'HSZM16FB · HSZM20FB · HSZM25FB'
            },
            keywords: 'hantech hszm16fb hszm20fb hszm25fb 로우이 low-e 도막 탈피 시밍기'
        },
        {
            id: 'hantech-4side-line',
            category: 'import',
            brand: 'HANTECH',
            image: 'images/hantech-4side-line.webp',
            tag: { ko: '수입 · HANTECH', en: 'Import · HANTECH' },
            title: { ko: '수평형 4면 면취·세척 자동화 라인', en: 'Horizontal 4-Side Seaming & Washing Line' },
            desc: {
                ko: '상차 → 4면 면취 → 세척·건조 → 하차 전 공정 원스톱 자동화',
                en: 'Fully automated loading, 4-side seaming, washing/drying, and unloading line'
            },
            specs: {
                ko: '총 길이 약 20,300 mm (SP3025R+HSZM25CR+HQX2500R+XP3025R)',
                en: 'Total length approx. 20,300 mm'
            },
            keywords: 'hantech 시밍기 자동화 라인 4면 세척 sp3025r hszm25cr'
        },

        // --- 수입 기계: TECHWIN (3종) ---
        {
            id: 'techwin-twqx-washer',
            category: 'import',
            brand: 'TECHWIN',
            image: 'images/techwin-twqx-washer.webp',
            tag: { ko: '수입 · TECHWIN', en: 'Import · TECHWIN' },
            title: { ko: 'TWQX 고속 유리 세척기 시리즈', en: 'TWQX High-Speed Glass Washer Series' },
            desc: {
                ko: 'Low-E 유리 대응, 3쌍 브러시 및 저소음 에어 나이프 탑재',
                en: 'Low-E compatible washer with 3 brush pairs and low-noise air knives'
            },
            specs: {
                ko: 'TWQX-1600K-3 · 2000K-3 · 2500K-3',
                en: 'TWQX-1600K-3 · 2000K-3 · 2500K-3'
            },
            keywords: 'techwin twqx 세척기 고속 low-e 테크윈'
        },
        {
            id: 'techwin-twlqx-vertical',
            category: 'import',
            brand: 'TECHWIN',
            image: 'images/techwin-twlqx-vertical.webp',
            tag: { ko: '수입 · TECHWIN', en: 'Import · TECHWIN' },
            title: { ko: 'TWLQX 수직형 유리 세척기 시리즈', en: 'TWLQX Vertical Glass Washer Series' },
            desc: {
                ko: '최대 3300mm 높이 지원, 전 부품 스테인리스 스틸(SUS) 적용',
                en: 'Supports up to 3300 mm glass height with stainless steel (SUS) body'
            },
            specs: {
                ko: '최대 높이 1600~3300 mm · 두께 3~19 mm',
                en: 'Max height 1600–3300 mm · Thickness 3–19 mm'
            },
            keywords: 'techwin twlqx 수직 세척기 vertical sus'
        },
        {
            id: 'techwin-twqx-sponge',
            category: 'import',
            brand: 'TECHWIN',
            image: 'images/techwin-twqx-sponge.webp',
            tag: { ko: '수입 · TECHWIN', en: 'Import · TECHWIN' },
            title: { ko: 'TWQX 스펀지 롤러 유리 세척기', en: 'TWQX Sponge-Roll Glass Washer Series' },
            desc: {
                ko: '4쌍 브러시와 4쌍 고흡수성 스펀지 롤러, 열풍 블로어 완벽 건조',
                en: '4 pairs of brushes & sponge rolls with hot-air blower for spotless drying'
            },
            specs: {
                ko: 'TWQX-800A · 1200A · 1600A · 2200A (3~12 mm)',
                en: 'TWQX-800A · 1200A · 1600A · 2200A (3–12 mm)'
            },
            keywords: 'techwin thchwin twqx 스펀지 롤러 세척기 800a 1200a 1600a 2200a'
        },

        // --- 수입 기계: TIANYI (1종) ---
        {
            id: 'tianyi-tysk-2208',
            category: 'import',
            brand: 'TIANYI',
            image: 'images/tianyi-tysk-2208.webp',
            tag: { ko: '수입 · TIANYI', en: 'Import · TIANYI' },
            title: { ko: 'TYSK-2208 전자동 유리 드릴링·밀링 복합기', en: 'TYSK-2208 Auto Glass Drilling & Milling Machine' },
            desc: {
                ko: '도면 설계 불필요 · 터치스크린/DXF 지원, 드릴 타공과 밀링 홈 가공을 한 대로 동시 처리',
                en: 'No CAD drawing needed · Touchscreen & DXF support, integrated drilling and slot milling'
            },
            specs: {
                ko: '타공 Ø4~120 mm · 두께 3~19 mm · 15 kW · 2,800 kg',
                en: 'Hole Ø4–120 mm · Thickness 3–19 mm · 15 kW · 2,800 kg'
            },
            keywords: 'tianyi 티엔이 tysk-2208 tysk 드릴링 밀링 복합기 타공 천공 홀 도어록 클램프 힌지 dxf 샤워부스'
        },

        // --- 수입 기계: HUASHIL 화스리 과학기술 (7종) ---
        {
            id: 'huashil-hsl-ytj-lowe',
            category: 'import',
            brand: 'HUASHIL',
            image: 'images/huashil-hsl-ytj-lowe.webp',
            tag: { ko: '수입 · HUASHIL', en: 'Import · HUASHIL' },
            title: { ko: 'Low-E 피막 제거 유리 상차·절단 일체기', en: 'Low-E Film Removal Glass Loading & Cutting Machine' },
            desc: {
                ko: '자동 상차, Low-E 피막 제거, 자동 배열, 정밀 절단 및 브레이킹 듀얼 헤드 통합 시스템',
                en: 'Integrated auto loading, Low-E edge deletion, nesting, precision cutting & breaking with dual head'
            },
            specs: {
                ko: 'HSL-YTJ2721 · 3826 · 3829 · 2~19 mm · 0~200 m/min · ±0.25 mm/m',
                en: 'HSL-YTJ2721 · 3826 · 3829 · 2–19 mm · 0–200 m/min · ±0.25 mm/m'
            },
            keywords: 'huashil 화스리 hsl-ytj2721 hsl-ytj3826 hsl-ytj3829 low-e 로우이 피막 제거 유리 상차 절단 일체기'
        },
        {
            id: 'huashil-auto-cutting-allinone',
            category: 'import',
            brand: 'HUASHIL',
            image: 'images/huashil-auto-cutting-allinone.webp',
            tag: { ko: '수입 · HUASHIL', en: 'Import · HUASHIL' },
            title: { ko: '다기능 전자동 유리 절단 일체기', en: 'Multifunctional Fully Automatic Glass Cutting Machine' },
            desc: {
                ko: '자동 상차, 지능형 자동 네스팅, 정밀 서보 절단 및 브레이킹을 하나로 통합한 올인원 설비',
                en: 'All-in-one automatic loading, intelligent nesting, high-speed servo cutting & breaking system'
            },
            specs: {
                ko: '3660×2440 / 2440×2000 mm · 3~19 mm · 0~200 m/min · ±0.25 mm/m',
                en: '3660×2440 / 2440×2000 mm · 3–19 mm · 0–200 m/min · ±0.25 mm/m'
            },
            keywords: 'huashil 화스리 다기능 전자동 유리 절단 일체기 네스팅 서보'
        },
        {
            id: 'huashil-highspeed-cutting',
            category: 'import',
            brand: 'HUASHIL',
            image: 'images/huashil-highspeed-cutting.webp',
            tag: { ko: '수입 · HUASHIL', en: 'Import · HUASHIL' },
            title: { ko: '전자동 고속 유리 절단기', en: 'Full Automatic High-Speed Glass Cutting Machine' },
            desc: {
                ko: 'EOS-NC 제어 및 정밀 서보 구동, 공기 부상 테이블, AutoCAD 도면 다이렉트 연동 지원',
                en: 'EOS-NC control with precision servo drive, air-float table, and direct AutoCAD file integration'
            },
            specs: {
                ko: '최대 2500×2000 mm · 3~19 mm · 0~200 m/min · 5~8 kW',
                en: 'Max 2500×2000 mm · 3–19 mm · 0–200 m/min · 5–8 kW'
            },
            keywords: 'huashil 화스리 전자동 고속 유리 절단기 eos-nc autocad 공기부상'
        },
        {
            id: 'huashil-cutting-line',
            category: 'import',
            brand: 'HUASHIL',
            image: 'images/huashil-cutting-line.webp',
            tag: { ko: '수입 · HUASHIL', en: 'Import · HUASHIL' },
            title: { ko: '전자동 유리 절단 자동화 라인', en: 'Full Automatic Glass Cutting Line' },
            desc: {
                ko: '전자동 틸팅 상차기 → CNC 고속 절단기 → 브레이킹 테이블 원스톱 무인 자동화 라인',
                en: 'Unmanned turnkey line linking tilt loader, CNC high-speed cutter, and breaking table'
            },
            specs: {
                ko: '최대 5100×3300 mm · 3~19 mm · 0~200 m/min · ±0.25 mm/m',
                en: 'Max 5100×3300 mm · 3–19 mm · 0–200 m/min · ±0.25 mm/m'
            },
            keywords: 'huashil 화스리 전자동 유리 절단 자동화 라인 틸팅 상차 브레이킹 5100 3300'
        },
        {
            id: 'huashil-storage-cutting-line',
            category: 'import',
            brand: 'HUASHIL',
            image: 'images/huashil-storage-cutting-line.webp',
            tag: { ko: '수입 · HUASHIL', en: 'Import · HUASHIL' },
            title: { ko: '유리 원판 보관·절단 자동화 라인', en: 'Glass Sheet Storage & Cutting Automation Line' },
            desc: {
                ko: '전동식 다단 유리 보관랙, 자동 틸팅 상차기, 고속 CNC 절단기, 브레이킹 테이블 통합 라인',
                en: 'Motorized multi-tier storage rack integrated with tilt loader, CNC cutter, and breaking table'
            },
            specs: {
                ko: '다단 수직 보관랙 + 중앙 PLC 통합 제어 · 원스톱 무인 라인',
                en: 'Multi-tier vertical rack + Central PLC control · Turnkey line'
            },
            keywords: 'huashil 화스리 유리 원판 보관 절단 자동화 라인 다단 보관랙 plc'
        },
        {
            id: 'huashil-hsl-bzd3826',
            category: 'import',
            brand: 'HUASHIL',
            image: 'images/huashil-hsl-bzd3826.webp',
            tag: { ko: '수입 · HUASHIL', en: 'Import · HUASHIL' },
            title: { ko: 'HSL-BZD3826 유리 틸팅 상차·절단 일체기', en: 'HSL-BZD3826 Glass Tilt Loading & Cutting All-in-One' },
            desc: {
                ko: '틸팅 상차, 크레인 암 연동, 자동 네스팅, 정밀 절단 및 브레이킹을 한 대로 원스톱 처리',
                en: 'Compact tilt loading, crane-arm compatibility, auto nesting, cutting & breaking in one unit'
            },
            specs: {
                ko: '3660×2400 mm · 2~19 mm · 0~200 m/min · ±0.25 mm/m',
                en: '3660×2400 mm · 2–19 mm · 0–200 m/min · ±0.25 mm/m'
            },
            keywords: 'huashil 화스리 hsl-bzd3826 bzd3826 틸팅 상차 절단 일체기 크레인'
        },
        {
            id: 'huashil-hsl-egsr',
            category: 'import',
            brand: 'HUASHIL',
            image: 'images/huashil-hsl-egsr.webp',
            tag: { ko: '수입 · HUASHIL', en: 'Import · HUASHIL' },
            title: { ko: '전동식 유리 보관랙 (전동 창고 유리랙)', en: 'Electric Glass Sheet Storage Rack' },
            desc: {
                ko: '모터 구동 레일과 중앙 터치스크린 제어로 대용량 유리 원판을 안전하게 보관·개별 인출',
                en: 'Motorized rail-guided rack with central touch control for high-density glass sheet storage'
            },
            specs: {
                ko: 'HSL-EGSR2420 / EGSR3628 · 슬롯당 최대 3.5~5톤',
                en: 'HSL-EGSR2420 / EGSR3628 · Max 3.5–5 tons per slot'
            },
            keywords: 'huashil 화스리 hsl-egsr2420 hsl-egsr3628 전동식 유리 보관랙 전동 창고 유리랙'
        },
        {
            id: 'huashil-hsr-gra1200',
            category: 'import',
            brand: 'HUASHIL',
            image: 'images/huashil-hsr-gra1200.webp',
            tag: { ko: '수입 · HUASHIL', en: 'Import · HUASHIL' },
            title: { ko: 'HSR-GRA1200 유리 핸들링 로봇 암', en: 'HSR-GRA1200 Glass Handling Robot Arm' },
            desc: {
                ko: '초정밀 다축 서보 구동과 다중 진공 흡착 패드, 스마트 비전 기반 자동 상하차·적재 로봇',
                en: 'Multi-axis servo robot with vacuum suction cups and vision-guided automated glass handling'
            },
            specs: {
                ko: 'HSR-GRA1200 · 가반하중 최대 350 kg · 다중 진공 흡착',
                en: 'HSR-GRA1200 · Max payload 350 kg · Multi-cup vacuum'
            },
            keywords: 'huashil 화스리 hsr-gra1200 유리 핸들링 로봇 암 진공 흡착 상하차 적재 이송 로봇'
        },

        // --- 수입 기계: GUDE TECH 구데테크 (7종) ---
        {
            id: 'gude-bird-friendly-laser',
            category: 'import',
            brand: 'GUDE TECH',
            image: 'images/gude-bird-friendly-laser.webp',
            tag: { ko: '수입 · GUDE TECH', en: 'Import · GUDE TECH' },
            title: { ko: '조류 충돌 방지 레이저 마킹 머신', en: 'Bird-Friendly Laser Marking Machine' },
            desc: {
                ko: '건축용 외장 유리의 조류 충돌 방지 패턴을 고정밀 레이저로 고속 가공하는 전용 설비',
                en: 'High-precision laser system for bird-friendly architectural glass pattern marking'
            },
            specs: {
                ko: 'GUDE TECH · 건축용 조류 보호 유리 레이저 가공',
                en: 'GUDE TECH · Architectural bird-safe glass laser marking'
            },
            keywords: 'gude tech 구데테크 조류 충돌 방지 버드 세이프 bird friendly 레이저 마킹 머신'
        },
        {
            id: 'gude-laser-engraving-specs',
            category: 'import',
            brand: 'GUDE TECH',
            image: 'images/gude-laser-engraving-specs.webp',
            tag: { ko: '수입 · GUDE TECH 사양표', en: 'Import · GUDE TECH Specs' },
            title: { ko: '레이저 조각·드릴링 머신 기술 사양표', en: 'Laser Engraving & Drilling Machine Tech Specs' },
            desc: {
                ko: '플로팅 샌드블라스팅, 표면 코팅 제거, 정밀 타공 지원 · DXF/AI/BMP/JPG 포맷 호환',
                en: 'Floating sandblasting, coating removal & precision drilling · DXF/AI/BMP/JPG supported'
            },
            specs: {
                ko: 'GDK-1325-U ~ GDK-2040-U · 120/180/260/300W · 7.2~7.8 kW',
                en: 'GDK-1325-U to GDK-2040-U · 120/180/260/300W · 7.2–7.8 kW'
            },
            keywords: 'gude tech 구데테크 사양표 gdk-1325 gdk-1630 gdk-2030 gdk-2040 utt00 레이저 조각 드릴링'
        },
        {
            id: 'gude-global-references',
            category: 'import',
            brand: 'GUDE TECH',
            image: 'images/gude-global-references.webp',
            tag: { ko: '수입 · GUDE TECH 실적', en: 'Import · GUDE TECH Cases' },
            title: { ko: '구데테크 글로벌 고객사 납품 실적', en: 'GUDE TECH Global Customer References' },
            desc: {
                ko: '대한민국, 중국 주요 그룹, 미국, 멕시코, 인도, 베트남, 말레이시아 등 전 세계 설치 레퍼런스',
                en: 'Global installations across Korea, China, USA, Mexico, India, Vietnam, Malaysia & more'
            },
            specs: {
                ko: '글로벌 납품·설치 현황 · 30여 개 주요 현장 레퍼런스',
                en: 'Global installation references · 30+ major sites'
            },
            keywords: 'gude tech 구데테크 글로벌 고객사 납품 설치 실적 레퍼런스'
        },
        {
            id: 'gude-laser-drill-cutout',
            category: 'import',
            brand: 'GUDE TECH',
            image: 'images/gude-laser-drill-cutout.webp',
            tag: { ko: '수입 · GUDE TECH', en: 'Import · GUDE TECH' },
            title: { ko: '레이저 드릴링 및 컷아웃 가공기', en: 'Laser Drilling & Cut-Out Machine' },
            desc: {
                ko: '도어 힌지·노치·모서리 컷아웃, 정밀 홀 타공 및 구조물 슬롯 고정밀 산업용 레이저 시스템',
                en: 'Industrial laser system for hinge notches, corner cut-outs, precision holes & structural slots'
            },
            specs: {
                ko: '유리 타공 · 노치 · 컷아웃 정밀 가공',
                en: 'Precision glass drilling · notching · cut-out'
            },
            keywords: 'gude tech 구데테크 레이저 드릴링 컷아웃 노치 타공 홀 가공기'
        },
        {
            id: 'gude-laser-engraving-ut00',
            category: 'import',
            brand: 'GUDE TECH',
            image: 'images/gude-laser-engraving-ut00.webp',
            tag: { ko: '수입 · GUDE TECH', en: 'Import · GUDE TECH' },
            title: { ko: '레이저 조각 및 드릴링 머신 (UTT00)', en: 'Laser Engraving & Drilling Machine (UTT00)' },
            desc: {
                ko: '레이저 샌드블라스팅, 원형 미세 타공, 장식용 패턴 조각을 통합 수행하는 다축 레이저 가공기',
                en: 'Multi-axis laser machine combining sandblasting, micro-hole drilling & decorative engraving'
            },
            specs: {
                ko: '레이저 에칭 · 미세 타공 · 다축 정밀 드릴링',
                en: 'Laser etching · micro-drilling · multi-axis engraving'
            },
            keywords: 'gude tech 구데테크 utt00 레이저 조각 샌드블라스팅 다축 타공 드릴링'
        },
        {
            id: 'gude-inline-laser-drilling',
            category: 'import',
            brand: 'GUDE TECH',
            image: 'images/gude-inline-laser-drilling.webp',
            tag: { ko: '수입 · GUDE TECH', en: 'Import · GUDE TECH' },
            title: { ko: '인라인 레이저 드릴링 머신', en: 'In-Line Laser Drilling Machine' },
            desc: {
                ko: '자동화 라인 연동형 레이저 타공기 · 강화·건축용 유리의 고밀도 미세 타공 및 원형 타공 대응',
                en: 'Line-integrated laser drilling machine for high-density micro & circular holes in glass'
            },
            specs: {
                ko: '자동화 라인 연동 · 집진기·칠러(CW-5200) 구성',
                en: 'Line-integrated · Dust collector & CW-5200 chiller'
            },
            keywords: 'gude tech 구데테크 인라인 레이저 드릴링 머신 자동화 라인 타공기 cw-5200'
        },
        {
            id: 'gude-gdluv-5w',
            category: 'import',
            brand: 'GUDE TECH',
            image: 'images/gude-gdluv-5w.webp',
            tag: { ko: '수입 · GUDE TECH (PLEX)', en: 'Import · GUDE TECH (PLEX)' },
            title: { ko: 'GDLUV-5W 자외선(UV) 레이저 내부 조각기', en: 'GDLUV-5W UV Laser Internal Engraving Machine' },
            desc: {
                ko: '표면 손상 없이 크리스탈·유리 내부에 3D 입체 패턴·로고·텍스트를 초정밀 각인',
                en: 'Sub-surface 3D crystal & glass laser engraving with zero surface damage'
            },
            specs: {
                ko: 'UV 5W · 가공 범위 150×150 mm · 540 W · 30 kg',
                en: 'UV 5W · Working area 150×150 mm · 540 W · 30 kg'
            },
            keywords: 'gude tech 구데테크 plex gdluv-5w gdluv 자외선 uv 레이저 내부 조각기 3d 크리스탈'
        },

        // --- 수입 기계: QH GLASS (2종) ---
        {
            id: 'qhglass-b-bending',
            category: 'import',
            brand: 'QH GLASS',
            image: 'images/qhglass-b-bending.webp',
            tag: { ko: '수입 · QH GLASS', en: 'Import · QH GLASS' },
            title: { ko: 'B-bending 가로 곡면 유리 강화 설비', en: 'B-Bending Cross-Bending Glass Tempering Furnace' },
            desc: {
                ko: '정밀 곡면 성형과 다구역 스마트 온도 제어, 저백무(Low Haze) 고성능 곡면 열처리 설비',
                en: 'Precision cross-bending furnace with multi-zone temperature control and low-haze quality'
            },
            specs: {
                ko: 'QHB-B2442 ~ B3680 · 4~19 mm · 1250~2200 kW',
                en: 'QHB-B2442 to B3680 · 4–19 mm · 1250–2200 kW'
            },
            keywords: 'qh glass sail glass b-bending qhb-b2442 qhb-b2850 qhb-b3360 qhb-b3680 가로 곡면 유리 강화 설비 강화로'
        },
        {
            id: 'qhglass-s-series-fire',
            category: 'import',
            brand: 'QH GLASS',
            image: 'images/qhglass-s-series-fire.webp',
            tag: { ko: '수입 · QH GLASS', en: 'Import · QH GLASS' },
            title: { ko: 'S-시리즈 방화·강화 유리 열처리 퍼니스', en: 'S-Series Fire-Resistant & Tempering Glass Furnace' },
            desc: {
                ko: '양방향 대류 정밀 가열 및 에너지 절감 설계, Low-E·대형 방화 유리 열처리 강화 시스템',
                en: 'Bi-directional convection furnace engineered for energy savings, Low-E & fire-resistant glass'
            },
            specs: {
                ko: 'QHS-S2442 ~ S3680 · 4~25 mm · 1150~2100 kW',
                en: 'QHS-S2442 to S3680 · 4–25 mm · 1150–2100 kW'
            },
            keywords: 'qh glass sail glass s-시리즈 qhs-s2442 qhs-s2850 qhs-s3360 qhs-s3680 방화 유리 강화 퍼니스 열처리 강화로'
        },

        // --- 수입 기계: HANJIANG 한장 (1종) ---
        {
            id: 'hanjiang-ig-line',
            category: 'import',
            brand: 'HANJIANG',
            image: 'images/hanjiang-ig-line.webp',
            tag: { ko: '수입 · HANJIANG', en: 'Import · HANJIANG' },
            title: { ko: '복층 유리 자동화 생산 스마트 유닛', en: 'Intelligent Automatic Insulating Glass Production Line' },
            desc: {
                ko: '자동 상차 → 세척·건조 → 스페이서 부착 → 가스 충진 → 자동 프레스 → 로봇 실링 원스톱 라인',
                en: 'Turnkey IG line: loading, washing, spacer, argon filling, auto press & robotic sealing'
            },
            specs: {
                ko: '전 공정 자동화 · 아르곤 가스 충진 · 로봇 세컨더리 실링',
                en: 'Full automation · Argon gas filling · Robot secondary sealing'
            },
            keywords: 'hanjiang 한장 복층유리 복층 유리 자동화 생산 스마트 유닛 ig line 아르곤 로봇 실링'
        },

        // --- 수입 기계: SUNKON 썬콘 (1종) ---
        {
            id: 'sunkon-cgsy2520-12',
            category: 'import',
            brand: 'SUNKON',
            image: 'images/sunkon-cgsy2520-12.webp',
            tag: { ko: '수입 · SUNKON', en: 'Import · SUNKON' },
            title: { ko: 'CGSY2520-12 지능형 양면 라운드 면취 라인', en: 'CGSY2520-12 Double Pencil Edging Production Line' },
            desc: {
                ko: '12축 연마 헤드, 자동 폭 조절 및 동기 벨트 이송으로 건축·가구·가전 유리 정밀 양면 연마',
                en: '12-spindle double pencil edging line with auto width adjustment and synchronized belt drive'
            },
            specs: {
                ko: '12헤드 · 2500×2000 mm · 3~12 mm · 1~21 m/min · 62 kW',
                en: '12 heads · 2500×2000 mm · 3–12 mm · 1–21 m/min · 62 kW'
            },
            keywords: 'sunkon 썬콘 cgsy2520-12 양면 라운드 면취 생산라인 double pencil edger 12헤드'
        },

        // --- 수입 기계: HAN DONG 한동 (2종) ---
        {
            id: 'handong-jcl-line',
            category: 'import',
            brand: 'HAN DONG',
            image: 'images/handong-jcl-line.webp',
            tag: { ko: '수입 · HAN DONG', en: 'Import · HAN DONG' },
            title: { ko: '전자동 안전 유리 생산 라인 (JCL-HD)', en: 'Automatic Safety Glass Production Line (JCL-HD)' },
            desc: {
                ko: '자동 상차 → 세척·건조 → 합판 조립 → 예압착 → 자동 언로딩 전 공정 PLC 통합 자동화',
                en: 'PLC-controlled safety/laminated glass line from loading and washing to assembling & pre-press'
            },
            specs: {
                ko: 'JCL2040-HD ~ 3680-HD · 4~80 mm · 222~473 kW',
                en: 'JCL2040-HD to 3680-HD · 4–80 mm · 222–473 kW'
            },
            keywords: 'han dong 한동 jcl2040 jcl2560 jcl3060 jcl3360 jcl3680 전자동 안전 유리 접합 생산 라인'
        },
        {
            id: 'handong-jcf-furnace',
            category: 'import',
            brand: 'HAN DONG',
            image: 'images/handong-jcf-furnace.webp',
            tag: { ko: '수입 · HAN DONG', en: 'Import · HAN DONG' },
            title: { ko: '풀 강제 대류식 유리 강화 퍼니스 (JCF-HD)', en: 'Full Forced Convection Glass Tempering Furnace' },
            desc: {
                ko: '고정밀 균일 대류 열풍 제어로 Low-E, SGP/PVB 접합 및 강화·안전 유리 고품질 열처리',
                en: 'Full forced convection heating furnace for Low-E, SGP/PVB laminated & tempered safety glass'
            },
            specs: {
                ko: 'JCF2442-HD ~ 3680-HD · 4~80 mm · 240~310 kW',
                en: 'JCF2442-HD to 3680-HD · 4–80 mm · 240–310 kW'
            },
            keywords: 'han dong 한동 jcf2442 jcf2850 jcf3360 jcf3680 풀 강제 대류식 유리 강화 퍼니스 강화로 sgp pvb'
        },

        // --- 중고기계수리사업부 (5개 항목) ---
        {
            id: 'repair-universal-joint-shaft',
            category: 'repair',
            brand: 'REPAIR',
            image: 'images/repair-universal-joint-shaft.webp',
            tag: { ko: '중고기계수리 · 동력전달부', en: 'Used Repair · Powertrain' },
            title: { ko: '유니버설 조인트 · 구동축 분해 정비', en: 'Universal Joint & Drive Shaft Overhaul' },
            desc: {
                ko: '유니버설 조인트·수직 구동축·기어박스 분해 점검, 유격 보정 및 공압 레귤레이터 라인 정밀 정비',
                en: 'Disassembly and servicing of universal joints, vertical drive shafts, gearboxes, and pneumatic lines'
            },
            specs: {
                ko: '동력전달축 유격 보정 · 베어링·씰 복원',
                en: 'Shaft backlash calibration · Bearing & seal rebuild'
            },
            keywords: '중고기계수리사업부 중고 기계 수리 오버홀 유니버설 조인트 구동축 동력전달 기어박스 공압 베어링'
        },
        {
            id: 'repair-double-edger-conveyor',
            category: 'repair',
            brand: 'REPAIR',
            image: 'images/repair-double-edger-conveyor.webp',
            tag: { ko: '중고기계수리 · 양각면기', en: 'Used Repair · Double Edger' },
            title: { ko: '양각면기 이송부 · 터치 제어반 정밀 정비', en: 'Double Edger Conveyor & HMI Control Servicing' },
            desc: {
                ko: '양각면기 이송 벨트·가이드 롤러 평행도 정렬, 연마 헤드부 점검 및 터치 제어 시스템 정밀 세팅',
                en: 'Parallel alignment of double-edger transport belts & guide rollers with spindle head and HMI tuning'
            },
            specs: {
                ko: '이송 라인 평행 정렬 · 제어 파라미터 최적화',
                en: 'Transport parallelism alignment · HMI parameter tuning'
            },
            keywords: '중고기계수리사업부 중고 기계 수리 오버홀 양각면기 이송 벨트 컨베이어 터치 제어반 평행 정렬'
        },
        {
            id: 'repair-spindle-head-motor',
            category: 'repair',
            brand: 'REPAIR',
            image: 'images/repair-spindle-head-motor.webp',
            tag: { ko: '중고기계수리 · 스핀들 헤드', en: 'Used Repair · Spindle & Motor' },
            title: { ko: '다축 스핀들 모터 · 연마 헤드 오버홀', en: 'Multi-Spindle Motor & Grinding Head Overhaul' },
            desc: {
                ko: '다축 연마 모터·각도 조절 슬라이드·감속기 분해 수리 및 캐터필러 트랙 하부 구동계 정밀 복원',
                en: 'Complete overhaul of multi-spindle grinding motors, tilt slides, gear reducers, and lower track drive'
            },
            specs: {
                ko: '스핀들 베어링 교체 · 경사 이송부 정밀 복원',
                en: 'Spindle bearing replacement · Tilt slide restoration'
            },
            keywords: '중고기계수리사업부 중고 기계 수리 오버홀 스핀들 모터 연마 헤드 감속기 캐터필러 트랙'
        },
        {
            id: 'repair-multihead-cooling-console',
            category: 'repair',
            brand: 'REPAIR',
            image: 'images/repair-multihead-cooling-console.webp',
            tag: { ko: '중고기계수리 · 연마부·배관', en: 'Used Repair · Heads & Piping' },
            title: { ko: '연마 헤드 라인 · 냉각수 배관 및 전장 복원', en: 'Grinding Head Line, Cooling Manifold & Console Repair' },
            desc: {
                ko: '연속 다축 스핀들 하우징·구동 모터 정비, 냉각수 매니폴드 배관 보수 및 상부 전류계·조작반 점검',
                en: 'Servicing of inline spindle housings, drive motor, coolant manifold piping, and upper meter console'
            },
            specs: {
                ko: '다축 헤드 동기 점검 · 냉각·급수 라인 정비',
                en: 'Multi-head sync check · Coolant line refurbishment'
            },
            keywords: '중고기계수리사업부 중고 기계 수리 오버홀 연마 헤드 냉각수 배관 전장 전류계 조작반 모터'
        },
        {
            id: 'repair-bevel-carriage-calibration',
            category: 'repair',
            brand: 'REPAIR',
            image: 'images/repair-bevel-carriage-calibration.webp',
            tag: { ko: '중고기계수리 · 베벨 정밀조정', en: 'Used Repair · Bevel Calibration' },
            title: { ko: '베벨 면취기 경사 연마부 · 승강축 정밀 교정', en: 'Bevelling Machine Angle Carriage & Lift Calibration' },
            desc: {
                ko: '베벨 경사 모터 캐리지·스크류 승강축 정밀 세팅, 공압·윤활 계통 점검 및 출고 전 부하 시운전',
                en: 'Precision calibration of bevel motor carriages and screw jacks with pneumatic/lubrication & load testing'
            },
            specs: {
                ko: '베벨 각도·승강 정밀 교정 · 출고 전 시운전',
                en: 'Bevel angle & lift calibration · Pre-delivery test'
            },
            keywords: '중고기계수리사업부 중고 기계 수리 오버홀 베벨 면취기 경사 연마 승강축 교정 시운전'
        }
    ];

    // =========================================================================
    // 2. 다국어 사전 (KO / EN)
    // =========================================================================
    const I18N = {
        ko: {
            page_title: '동일정공 | 유리가공기계 · 유리가공 자동화 설비',
            skip_link: '본문 바로가기',
            brand_dongil: '동일정공',
            nav_ceo: '회사소개',
            nav_network: '생산기지',
            nav_domestic: '국산 설비',
            nav_import: '수입 설비',
            nav_repair: '중고기계수리사업부',
            nav_contact: '오시는 길·문의',
            nav_cta: '견적·설비 문의',
            hero_badge: '40년 축적된 기술력과 글로벌 파트너십',
            hero_title: '동일정공 × ENKONG<br>유리가공 자동화 설비의 세계적 기준',
            hero_subtitle: '동일정공 자체 국산 생산 설비와 글로벌 수입기계 취급품목을 한눈에 비교하고 <br class="desktop-br">현장 조건에 최적화된 유리가공 솔루션을 제안합니다.',
            hero_btn_domestic: '동일정공 국산 기계',
            hero_btn_import: '수입기계 취급품목',
            hero_btn_repair: '중고기계수리사업부',
            hero_btn_quote: '빠른 견적 상담',
            stat_years: '년 유리가공 기계 외길 기술력',
            stat_countries_unit: '개국',
            stat_network: '한국 본사 · 중국 합자 생산 기지',
            stat_models_unit: '종+',
            stat_models: '국산 4 · 수입 35 · 중고기계수리사업부',
            stat_brands_unit: '개사',
            stat_brands: 'DONGIL · ENKONG · HANTECH · TECHWIN · TIANYI<br>HUASHIL · GUDE TECH · QH GLASS · HANJIANG · SUNKON · HAN DONG',
            ceo_eyebrow: 'CEO MESSAGE',
            ceo_heading: '인사말',
            ceo_quote: '"40년 축적된 독보적 기술력과 글로벌 파트너십으로<br>유리가공 기계 산업의 세계 일류를 향해 나아갑니다."',
            ceo_p1: '고객 여러분, 안녕하십니까? 동일정공 홈페이지를 방문해 주신 여러분을 진심으로 환영합니다.',
            ceo_p2: '동일정공은 대한민국 유리가공 기계 산업의 개척자로서, <strong>국내 최초로 유리가공 기계를 자체 연구·개발</strong>하여 전국 각지의 산업 현장에 보급하며 대한민국 유리 가공 산업의 성장을 함께 이끌어 왔습니다.',
            ceo_p3: '지난 40여 년간 현장에서 쌓아온 독보적인 기술적 경험과 노하우는 동일정공의 가장 큰 자산이자 자부심입니다. 이제 동일정공은 세계적인 글로벌 유리가공 기계 기업인 <strong>중국 ENKONG사와의 전략적 합자 및 기술 제휴</strong>를 통해, 독자적인 기술력에 글로벌 생산 경쟁력을 더했습니다.',
            ceo_p4: '이를 바탕으로 <strong>‘기술(Technology)·품질(Quality)·가격(Price)’</strong> 모든 면에서 고객 여러분을 완벽히 만족시킬 수 있는 세계 최고 수준의 유리가공 설비를 생산·수입하여 공급하고 있습니다. 언제나 최고의 기술과 최상의 만족으로 보답하겠습니다.',
            pillar_tech: '자체 R&D 및 다축 정밀 가공 기술',
            pillar_quality: '고강성 구조 · 안정적인 양산 품질',
            pillar_price: '글로벌 합자 기반 최적의 도입 경쟁력',
            ceo_sign: '동일정공 대표 및 임직원 일동',
            network_eyebrow: 'GLOBAL NETWORK',
            network_title: '글로벌 생산 네트워크',
            network_desc: '대한민국 동일정공 본사·공장과 중국 ENKONG 합자 대규모 생산 기지',
            btn_zoom_image: '크게 보기',
            network_cap_kr_title: '대한민국 본사 · 한국 공장 및 전시장',
            network_cap_kr_desc: '충남 천안시 부대동 302-4 · 설비 상담 및 방문 견학 가능',
            network_cap_cn_title: '글로벌 합자 생산 공장 (중국)',
            network_cap_cn_desc: 'ENKONG × 동일정공 대규모 자동화 설비 제조 기지',
            products_eyebrow: 'EQUIPMENT LINEUP',
            products_title: '주요 설비 라인업',
            products_desc: '동일정공 국산 생산 기계와 수입 기계를 구분해 구성했습니다. 카드를 클릭하면 전체 사양표 팝업과 견적 바로가기를 이용할 수 있습니다.',
            filter_all: '전체 보기 (44)',
            filter_domestic: '동일정공 국산 (4)',
            filter_import: '수입 전체 (35)',
            filter_repair: '중고기계수리사업부 (5)',
            search_placeholder: '모델명·키워드 검색 (예: MDE, SM24, 절단기, 강화로, 복층유리, 로봇암)',
            cat_domestic_title: '동일정공 국산 기계',
            cat_domestic_desc: '대한민국 자체 설계·생산 직선 면취·베벨·코팅 라인',
            cat_import_title: '수입기계 취급품목',
            cat_import_desc: 'ENKONG · HANTECH · TECHWIN · TIANYI · HUASHIL · GUDE TECH · QH GLASS · HANJIANG · SUNKON · HAN DONG',
            cat_repair_title: '중고기계수리사업부',
            cat_repair_desc: '국산·수입 중고 유리가공 기계 분해 오버홀, 전장·구동부 수리, 정밀 정렬 및 출고 전 시운전',
            empty_search: '검색 조건에 맞는 설비가 없습니다.',
            btn_reset_filter: '전체 설비 다시 보기',
            badge_view_spec: '사양표 보기',
            badge_view_photo: '사진 크게 보기',
            unit_count: '종',
            unit_repair_count: '개 항목',
            result_total: (n) => `총 ${n}개 항목`,
            contact_eyebrow: 'CONTACT & LOCATION',
            contact_title: '견적 문의 및 오시는 길',
            contact_desc: '설비 도입 상담, 맞춤형 라인 구성 검토 및 본사 방문 견학을 지원합니다.',
            form_heading: '온라인 견적 · 기술 문의',
            form_sub: '양식을 작성하시면 이메일 전송 또는 문의 내용 복사로 빠르게 접수하실 수 있습니다.',
            form_type: '문의 유형',
            type_quote: '설비 견적 요청',
            type_repair: '중고기계 수리 · 오버홀 문의',
            type_line: '자동화 라인 구성 상담',
            type_visit: '본사·전시장 방문 견학',
            type_tech: '기술 사양 · A/S 문의',
            form_equipment: '관심 설비',
            eq_select_default: '전체 / 미정 (상담 후 결정)',
            form_company: '회사명',
            ph_company: '예: (주)동일유리',
            form_name: '담당자 성함',
            ph_name: '홍길동',
            form_phone: '연락처',
            form_email: '회신 이메일',
            form_message: '문의 내용 (가공 유리 크기·두께·일 생산량 등)',
            ph_message: '원하시는 가공 규격, 설치 공간, 예상 도입 일정 등을 입력해 주시면 정확한 견적을 안내해 드립니다.',
            form_consent: '견적 및 상담 회신을 위한 개인정보 수집·이용에 동의합니다.',
            btn_send_mail: '이메일 앱으로 보내기',
            btn_copy_inquiry: '문의 내용 복사',
            contact_tel_label: '대표전화 · 휴대폰',
            badge_office_tel: '대표',
            badge_mobile_tel: '휴대폰',
            badge_repair_tel: '중고기계 담당 및 A/S 문의',
            mobile_repair_tel: '🔧 중고기계·A/S 010-5407-4036',
            contact_tel_hint: '평일 설비 상담 및 견적 문의',
            contact_email_label: '이메일',
            contact_email_hint: '도면·사양서 송부 및 공식 문의',
            contact_addr_label: '본사 · 공장 주소',
            contact_addr_value: '충남 천안시 부대동 302-4',
            contact_addr_hint: '동일정공 본사 및 설비 안내',
            btn_copy: '복사',
            map_naver: '네이버 지도',
            map_kakao: '카카오맵',
            map_google: 'Google 지도',
            footer_info: '주소: 충남 천안시 부대동 302-4 | 대표전화: <a href="tel:041-583-2502">041-583-2502</a> | 휴대폰: <a href="tel:010-5432-4731">010-5432-4731</a> | 중고기계 담당 및 A/S 문의: <a href="tel:010-5407-4036">010-5407-4036</a> | 이메일: <a href="mailto:ybo1412@gmail.com">ybo1412@gmail.com</a>',
            footer_copy: 'Copyright © 동일정공. All Rights Reserved.',
            modal_zoom: '확대 100%',
            modal_quote: '이 설비 견적 문의',
            modal_quote_repair: '이 작업 수리 문의',
            modal_raw: '원본 열기',
            modal_close: '닫기 (ESC)',
            facility_modal_title: '회사 전경 및 생산 기지 안내',
            facility_modal_desc: '대한민국 동일정공 본사·공장 및 중국 ENKONG 합자 생산 기지',
            facility_modal_badge: '생산 네트워크',
            err_required: '회사명, 담당자 성함, 연락처, 문의 내용을 입력해 주세요.',
            err_consent: '개인정보 수집·이용 동의 체크박스를 선택해 주세요.',
            toast_copied: (v) => `복사되었습니다: ${v}`,
            toast_inquiry_copied: '문의 내용이 복사되었습니다. 메일/메신저에 붙여넣어 전송하세요.',
            toast_mail_opened: '이메일 작성 창이 열렸습니다. 내용을 확인한 뒤 전송해 주세요.',
            toast_quote_selected: (t) => `문의 양식에 "${t}" 설비가 자동 선택되었습니다.`,
            toast_copy_fail: '복사에 실패했습니다. 직접 선택해 복사해 주세요.'
        },
        en: {
            page_title: 'DONGIL × ENKONG | Automated Glass Processing Machinery',
            skip_link: 'Skip to main content',
            brand_dongil: 'DONGIL',
            nav_ceo: 'About',
            nav_network: 'Facilities',
            nav_domestic: 'Korea Made',
            nav_import: 'Imported',
            nav_repair: 'Used Repair',
            nav_contact: 'Contact',
            nav_cta: 'Request Quote',
            hero_badge: '40+ Years of Expertise & Global Partnership',
            hero_title: 'DONGIL × ENKONG<br>Global Standard in Glass Automation',
            hero_subtitle: 'Compare DONGIL Korean-made machinery and global joint-venture lines side by side <br class="desktop-br">to find the optimal solution for your factory.',
            hero_btn_domestic: 'Korean Machinery',
            hero_btn_import: 'Imported Machinery',
            hero_btn_repair: 'Used Machine Repair',
            hero_btn_quote: 'Quick Inquiry',
            stat_years: 'Years in glass machinery engineering',
            stat_countries_unit: '',
            stat_network: 'Korea HQ & China JV Production Bases',
            stat_models_unit: '+',
            stat_models: '4 Domestic · 35 Imported · Used Repair Division',
            stat_brands_unit: '',
            stat_brands: 'DONGIL · ENKONG · HANTECH · TECHWIN · TIANYI<br>HUASHIL · GUDE TECH · QH GLASS · HANJIANG · SUNKON · HAN DONG',
            ceo_eyebrow: 'CEO MESSAGE',
            ceo_heading: 'Greeting',
            ceo_quote: '"Advancing toward world-class glass processing machinery<br>with 40 years of engineering and global partnership."',
            ceo_p1: 'Welcome to DONGIL Precision Machinery. We sincerely appreciate your visit.',
            ceo_p2: 'As a pioneer in Korea’s glass processing machinery industry, DONGIL <strong>developed the nation’s first domestically engineered glass machines</strong> and supplied factories nationwide, growing alongside Korea’s glass sector.',
            ceo_p3: 'Our 40+ years of field-proven know-how are our proudest asset. Through a <strong>strategic joint venture and technical alliance with ENKONG (China)</strong>, we combined proprietary Korean engineering with global manufacturing competitiveness.',
            ceo_p4: 'Grounded in <strong>Technology, Quality, and Price</strong>, we supply world-class automated glass processing equipment tailored to your production requirements.',
            pillar_tech: 'In-house R&D & multi-spindle precision',
            pillar_quality: 'Heavy-duty frames & reliable mass output',
            pillar_price: 'JV manufacturing cost competitiveness',
            ceo_sign: 'CEO & All Employees, DONGIL Precision Machinery',
            network_eyebrow: 'GLOBAL NETWORK',
            network_title: 'Global Production Network',
            network_desc: 'DONGIL Headquarters & Plant in Korea and ENKONG Joint-Venture Factory in China',
            btn_zoom_image: 'Enlarge',
            network_cap_kr_title: 'Korea HQ · Factory & Showroom',
            network_cap_kr_desc: '302-4 Budae-dong, Cheonan, Chungnam · Visits by appointment',
            network_cap_cn_title: 'Global JV Factory (China)',
            network_cap_cn_desc: 'ENKONG × DONGIL large-scale automated manufacturing base',
            products_eyebrow: 'EQUIPMENT LINEUP',
            products_title: 'Equipment Lineup',
            products_desc: 'Domestic and imported machines are clearly separated. Click any card to view its full spec sheet and request a quote.',
            filter_all: 'All (44)',
            filter_domestic: 'Korea Made (4)',
            filter_import: 'Imported (35)',
            filter_repair: 'Used Repair (5)',
            search_placeholder: 'Search model (e.g., MDE, SM24, Cutting, Furnace, IG Line)',
            cat_domestic_title: 'DONGIL Korea-Made Machinery',
            cat_domestic_desc: 'In-house designed straight-line edging, bevelling & mirror coating lines',
            cat_import_title: 'Imported Machinery Portfolio',
            cat_import_desc: 'ENKONG · HANTECH · TECHWIN · TIANYI · HUASHIL · GUDE TECH · QH GLASS · HANJIANG · SUNKON · HAN DONG',
            cat_repair_title: 'Used Machine Repair Division',
            cat_repair_desc: 'Full disassembly overhaul, electrical/drive repair, precision alignment & final commissioning for domestic and imported glass machines',
            empty_search: 'No equipment matches your search filter.',
            btn_reset_filter: 'Reset Filters',
            badge_view_spec: 'View Specs',
            badge_view_photo: 'View Photo',
            unit_count: ' models',
            unit_repair_count: ' items',
            result_total: (n) => `${n} item${n === 1 ? '' : 's'} shown`,
            contact_eyebrow: 'CONTACT & LOCATION',
            contact_title: 'Inquiry & Directions',
            contact_desc: 'Contact us for equipment quotations, automated line planning, or factory tours.',
            form_heading: 'Online Quote & Technical Inquiry',
            form_sub: 'Fill out the form below to compose an email or copy your inquiry details.',
            form_type: 'Inquiry Type',
            type_quote: 'Equipment Quote',
            type_repair: 'Used Machine Repair / Overhaul',
            type_line: 'Production Line Consulting',
            type_visit: 'Factory / Showroom Visit',
            type_tech: 'Technical Specs / Service',
            form_equipment: 'Interested Equipment',
            eq_select_default: 'General / Undecided',
            form_company: 'Company Name',
            ph_company: 'e.g., Example Glass Co.',
            form_name: 'Contact Name',
            ph_name: 'Full name',
            form_phone: 'Phone Number',
            form_email: 'Reply Email',
            form_message: 'Details (glass size, thickness, target output, etc.)',
            ph_message: 'Share glass specs, floor space, or schedule for an accurate quotation.',
            form_consent: 'I agree to the use of this information solely to respond to my inquiry.',
            btn_send_mail: 'Open Email Client',
            btn_copy_inquiry: 'Copy Inquiry Text',
            contact_tel_label: 'Phone · Mobile',
            badge_office_tel: 'Office',
            badge_mobile_tel: 'Mobile',
            badge_repair_tel: 'Used Machine & A/S',
            mobile_repair_tel: '🔧 Used / A/S 010-5407-4036',
            contact_tel_hint: 'Weekday consultation & quotations',
            contact_email_label: 'Email',
            contact_email_hint: 'Drawings, RFQs & official inquiries',
            contact_addr_label: 'HQ & Factory Address',
            contact_addr_value: '302-4 Budae-dong, Cheonan, Chungnam, Korea',
            contact_addr_hint: 'DONGIL HQ & showroom',
            btn_copy: 'Copy',
            map_naver: 'Naver Map',
            map_kakao: 'Kakao Map',
            map_google: 'Google Maps',
            footer_info: 'Address: 302-4 Budae-dong, Cheonan, Chungnam, Korea | Tel: <a href="tel:041-583-2502">+82-41-583-2502</a> | Mobile: <a href="tel:010-5432-4731">+82-10-5432-4731</a> | Used Machine &amp; A/S: <a href="tel:010-5407-4036">+82-10-5407-4036</a> | Email: <a href="mailto:ybo1412@gmail.com">ybo1412@gmail.com</a>',
            footer_copy: 'Copyright © DONGIL Precision Machinery. All Rights Reserved.',
            modal_zoom: 'Zoom 100%',
            modal_quote: 'Quote This Machine',
            modal_quote_repair: 'Inquire This Repair',
            modal_raw: 'Open Original',
            modal_close: 'Close (ESC)',
            facility_modal_title: 'Company Facilities & Production Network',
            facility_modal_desc: 'DONGIL Korea HQ & Factory and ENKONG China Joint-Venture Facility',
            facility_modal_badge: 'Facilities',
            err_required: 'Please complete Company Name, Contact Name, Phone, and Message.',
            err_consent: 'Please check the privacy agreement box before proceeding.',
            toast_copied: (v) => `Copied: ${v}`,
            toast_inquiry_copied: 'Inquiry details copied to clipboard.',
            toast_mail_opened: 'Your email client has opened. Please review and send.',
            toast_quote_selected: (t) => `"${t}" has been selected in the inquiry form.`,
            toast_copy_fail: 'Copy failed. Please copy manually.'
        }
    };

    // =========================================================================
    // 3. 상태 및 DOM 참조
    // =========================================================================
    const state = {
        lang: localStorage.getItem('dongil_lang') === 'en' ? 'en' : 'ko',
        filter: 'all',
        query: '',
        modalList: [],
        modalIndex: -1,
        zoomLevel: 0, // 0: fit, 1: 155%, 2: 210%
        lastFocusEl: null
    };

    const header = document.getElementById('siteHeader');
    const scrollProgress = document.getElementById('scrollProgress');
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const backToTop = document.getElementById('backToTop');
    const toastEl = document.getElementById('toast');

    const domesticSection = document.getElementById('domestic-section');
    const importSection = document.getElementById('import-section');
    const repairSection = document.getElementById('repair-section');
    const domesticGrid = document.getElementById('domesticGrid');
    const importGrid = document.getElementById('importGrid');
    const repairGrid = document.getElementById('repairGrid');
    const domesticCount = document.getElementById('domesticCount');
    const importCount = document.getElementById('importCount');
    const repairCount = document.getElementById('repairCount');
    const resultCount = document.getElementById('resultCount');
    const emptyState = document.getElementById('emptyState');
    const searchInput = document.getElementById('productSearch');
    const searchClear = document.getElementById('searchClear');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');

    const inquiryForm = document.getElementById('inquiryForm');
    const inquiryEquipment = document.getElementById('inquiryEquipment');
    const formError = document.getElementById('formError');
    const copyInquiryBtn = document.getElementById('copyInquiryBtn');

    const modal = document.getElementById('specModal');
    const modalImage = document.getElementById('modalImage');
    const modalImageStage = document.getElementById('modalImageStage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalBadge = document.getElementById('modalBadge');
    const modalCounter = document.getElementById('modalCounter');
    const modalRawLink = document.getElementById('modalRawLink');
    const modalZoomBtn = document.getElementById('modalZoomBtn');
    const modalQuoteBtn = document.getElementById('modalQuoteBtn');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalPrevBtn = document.getElementById('modalPrevBtn');
    const modalNextBtn = document.getElementById('modalNextBtn');
    const modalBody = document.getElementById('modalBody');
    const facilityTrigger = document.getElementById('facilityTrigger');

    let toastTimer = null;

    function t(key) {
        return I18N[state.lang][key];
    }

    function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.hidden = true;
        }, 2800);
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // =========================================================================
    // 4. 제품 필터링 · 렌더링 · 견적 드롭다운 동기화
    // =========================================================================
    function getFilteredProducts() {
        const q = state.query.trim().toLowerCase();
        return PRODUCTS.filter(function (item) {
            const matchFilter =
                state.filter === 'all' ||
                state.filter === item.category ||
                state.filter === item.brand;

            if (!matchFilter) return false;
            if (!q) return true;

            const haystack = [
                item.title.ko,
                item.title.en,
                item.desc.ko,
                item.desc.en,
                item.specs.ko,
                item.specs.en,
                item.brand,
                item.tag.ko,
                item.tag.en,
                item.keywords
            ].join(' ').toLowerCase();

            return haystack.includes(q);
        });
    }

    function createCardHTML(item) {
        const isImport = item.category === 'import';
        const isRepair = item.category === 'repair';
        const title = item.title[state.lang];
        const desc = item.desc[state.lang];
        const tag = item.tag[state.lang];
        const specs = item.specs[state.lang];
        const badgeLabel = isRepair ? t('badge_view_photo') : t('badge_view_spec');
        const tagClass = isRepair ? ' repair-tag' : (isImport ? ' import-tag' : '');

        return `
            <button type="button" class="product-card${isRepair ? ' is-repair' : ''}" data-product-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(title)} ${escapeHtml(badgeLabel)}">
                <div class="product-thumb${isRepair ? ' is-photo' : ''}">
                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(title)}" loading="lazy">
                    <span class="zoom-badge">${escapeHtml(badgeLabel)}</span>
                </div>
                <div class="product-info">
                    <span class="product-tag${tagClass}">${escapeHtml(tag)}</span>
                    <h4>${escapeHtml(title)}</h4>
                    <p>${escapeHtml(desc)}</p>
                    <div class="product-spec-line">${escapeHtml(specs)}</div>
                </div>
            </button>
        `;
    }

    function renderProducts() {
        const filtered = getFilteredProducts();
        const domesticItems = filtered.filter((p) => p.category === 'domestic');
        const importItems = filtered.filter((p) => p.category === 'import');
        const repairItems = filtered.filter((p) => p.category === 'repair');

        domesticGrid.innerHTML = domesticItems.map(createCardHTML).join('');
        importGrid.innerHTML = importItems.map(createCardHTML).join('');
        repairGrid.innerHTML = repairItems.map(createCardHTML).join('');

        domesticSection.classList.toggle('is-hidden', domesticItems.length === 0);
        importSection.classList.toggle('is-hidden', importItems.length === 0);
        repairSection.classList.toggle('is-hidden', repairItems.length === 0);

        domesticCount.textContent = state.lang === 'en'
            ? `${domesticItems.length} model${domesticItems.length === 1 ? '' : 's'}`
            : `${domesticItems.length}${t('unit_count')}`;
        importCount.textContent = state.lang === 'en'
            ? `${importItems.length} model${importItems.length === 1 ? '' : 's'}`
            : `${importItems.length}${t('unit_count')}`;
        repairCount.textContent = state.lang === 'en'
            ? `${repairItems.length} item${repairItems.length === 1 ? '' : 's'}`
            : `${repairItems.length}${t('unit_repair_count')}`;
        resultCount.textContent = t('result_total')(filtered.length);
        emptyState.hidden = filtered.length > 0;

        // 카드 클릭 이벤트 바인딩
        const activeIds = filtered.map((p) => p.id);
        document.querySelectorAll('.product-card').forEach(function (card) {
            card.addEventListener('click', function () {
                const id = card.getAttribute('data-product-id');
                openProductModal(id, activeIds, card);
            });
        });
    }

    function populateEquipmentSelect() {
        const current = inquiryEquipment.value;
        inquiryEquipment.innerHTML = `<option value="">${escapeHtml(t('eq_select_default'))}</option>`;

        const domesticGroup = document.createElement('optgroup');
        domesticGroup.label = state.lang === 'ko' ? '동일정공 국산 기계' : 'DONGIL Korea Made';
        const importGroup = document.createElement('optgroup');
        importGroup.label = state.lang === 'ko' ? '수입기계 취급품목' : 'Imported Machinery Portfolio';
        const repairGroup = document.createElement('optgroup');
        repairGroup.label = state.lang === 'ko' ? '중고기계수리사업부' : 'Used Machine Repair Division';

        PRODUCTS.forEach(function (item) {
            const opt = document.createElement('option');
            opt.value = item.id;
            opt.textContent = `[${item.brand}] ${item.title[state.lang]}`;
            if (item.category === 'domestic') {
                domesticGroup.appendChild(opt);
            } else if (item.category === 'repair') {
                repairGroup.appendChild(opt);
            } else {
                importGroup.appendChild(opt);
            }
        });

        inquiryEquipment.appendChild(domesticGroup);
        inquiryEquipment.appendChild(importGroup);
        inquiryEquipment.appendChild(repairGroup);
        if (current) inquiryEquipment.value = current;
    }

    function setFilter(nextFilter, options) {
        state.filter = nextFilter;
        filterBtns.forEach(function (btn) {
            const active = btn.getAttribute('data-filter') === nextFilter;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
        });

        if (options && options.clearSearch) {
            state.query = '';
            searchInput.value = '';
            searchClear.hidden = true;
        }
        renderProducts();
    }

    // =========================================================================
    // 5. 다국어 적용
    // =========================================================================
    function applyLanguage(lang) {
        state.lang = lang === 'en' ? 'en' : 'ko';
        localStorage.setItem('dongil_lang', state.lang);
        document.documentElement.lang = state.lang;
        document.title = t('page_title');

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (I18N[state.lang][key] !== undefined) {
                el.textContent = I18N[state.lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            const key = el.getAttribute('data-i18n-html');
            if (I18N[state.lang][key] !== undefined) {
                el.innerHTML = I18N[state.lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            const key = el.getAttribute('data-i18n-placeholder');
            if (I18N[state.lang][key] !== undefined) {
                el.setAttribute('placeholder', I18N[state.lang][key]);
            }
        });

        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            const active = btn.getAttribute('data-lang') === state.lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });

        populateEquipmentSelect();
        renderProducts();
        updateZoomLabel();
    }

    // =========================================================================
    // 6. 라이트박스 모달 (이전/다음, 확대, 키보드, 견적 연동)
    // =========================================================================
    function updateZoomLabel() {
        const pct = state.zoomLevel === 0 ? '100%' : state.zoomLevel === 1 ? '155%' : '210%';
        const prefix = state.lang === 'ko' ? '확대' : 'Zoom';
        modalZoomBtn.textContent = `${prefix} ${pct}`;
        modalZoomBtn.setAttribute('aria-pressed', String(state.zoomLevel > 0));
        modalImageStage.classList.toggle('is-zoomed', state.zoomLevel === 1);
        modalImageStage.classList.toggle('is-zoomed-2x', state.zoomLevel === 2);
    }

    function setZoom(level) {
        state.zoomLevel = level % 3;
        updateZoomLabel();
    }

    function renderModalItem() {
        const item = state.modalList[state.modalIndex];
        if (!item) return;

        setZoom(0);
        modalBody.scrollTop = 0;
        modalBody.scrollLeft = 0;

        modalImage.src = item.image;
        modalImage.alt = item.title;
        modalTitle.textContent = item.title;
        modalDesc.textContent = item.desc;
        modalBadge.textContent = item.badge;
        modalRawLink.href = item.image;

        const hasMultiple = state.modalList.length > 1;
        modalPrevBtn.hidden = !hasMultiple;
        modalNextBtn.hidden = !hasMultiple;
        modalCounter.textContent = hasMultiple ? `${state.modalIndex + 1} / ${state.modalList.length}` : '';

        modalQuoteBtn.hidden = !item.id;
        modalQuoteBtn.dataset.productId = item.id || '';
        modalQuoteBtn.textContent = item.category === 'repair' ? t('modal_quote_repair') : t('modal_quote');
    }

    function openProductModal(productId, orderedIds, triggerEl) {
        state.lastFocusEl = triggerEl || document.activeElement;
        state.modalList = orderedIds.map(function (id) {
            const p = PRODUCTS.find((item) => item.id === id);
            return {
                id: p.id,
                category: p.category,
                image: p.image,
                title: p.title[state.lang],
                desc: `${p.desc[state.lang]} · ${p.specs[state.lang]}`,
                badge: p.tag[state.lang]
            };
        });
        state.modalIndex = Math.max(0, state.modalList.findIndex((x) => x.id === productId));
        renderModalItem();
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        modalCloseBtn.focus();
    }

    function openSingleModal(item, triggerEl) {
        state.lastFocusEl = triggerEl || document.activeElement;
        state.modalList = [item];
        state.modalIndex = 0;
        renderModalItem();
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        modalCloseBtn.focus();
    }

    function closeModal() {
        modal.hidden = true;
        modalImage.src = '';
        document.body.style.overflow = '';
        if (state.lastFocusEl && typeof state.lastFocusEl.focus === 'function') {
            state.lastFocusEl.focus();
        }
    }

    function stepModal(delta) {
        if (state.modalList.length <= 1) return;
        state.modalIndex = (state.modalIndex + delta + state.modalList.length) % state.modalList.length;
        renderModalItem();
    }

    // =========================================================================
    // 7. 견적 문의 폼 & 클립보드 복사
    // =========================================================================
    function buildInquiryPayload() {
        const type = document.getElementById('inquiryType').value;
        const eqId = inquiryEquipment.value;
        const eqItem = PRODUCTS.find((p) => p.id === eqId);
        const eqText = eqItem ? `[${eqItem.brand}] ${eqItem.title[state.lang]}` : t('eq_select_default');
        const company = document.getElementById('inquiryCompany').value.trim();
        const name = document.getElementById('inquiryName').value.trim();
        const phone = document.getElementById('inquiryPhone').value.trim();
        const email = document.getElementById('inquiryEmail').value.trim();
        const message = document.getElementById('inquiryMessage').value.trim();
        const consent = document.getElementById('inquiryConsent').checked;

        if (!company || !name || !phone || !message) {
            return { error: t('err_required') };
        }
        if (!consent) {
            return { error: t('err_consent') };
        }

        const subject = `[동일정공 홈페이지] ${type} - ${company} (${name})`;
        const body = [
            `[문의 유형] ${type}`,
            `[관심 설비] ${eqText}`,
            `[회사명] ${company}`,
            `[담당자] ${name}`,
            `[연락처] ${phone}`,
            `[회신 이메일] ${email || '-'}`,
            '',
            '[문의 내용]',
            message
        ].join('\n');

        return { subject, body };
    }

    async function copyText(text, successMsg) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            showToast(successMsg);
        } catch (err) {
            showToast(t('toast_copy_fail'));
        }
    }

    // =========================================================================
    // 8. 모바일 메뉴 · 스크롤 · Scroll-Spy · Reveal 애니메이션
    // =========================================================================
    function setMobileMenu(open) {
        mobileDrawer.hidden = !open;
        menuToggle.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }

    function updateScrollUI() {
        const y = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
        scrollProgress.style.width = `${pct}%`;
        header.classList.toggle('is-scrolled', y > 16);
        backToTop.classList.toggle('is-visible', y > 420);
        if (y < 260) {
            document.querySelectorAll('.nav-menu a[data-nav]').forEach(function (link) {
                link.classList.remove('is-active');
            });
        }
    }

    function initScrollSpy() {
        const navLinks = document.querySelectorAll('.nav-menu a[data-nav]');
        const targets = [
            { id: 'ceo', key: 'ceo' },
            { id: 'network', key: 'network' },
            { id: 'domestic-section', key: 'domestic' },
            { id: 'import-section', key: 'import' },
            { id: 'repair-section', key: 'repair' },
            { id: 'contact', key: 'contact' }
        ];

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                const found = targets.find((item) => item.id === entry.target.id);
                if (!found) return;
                navLinks.forEach(function (link) {
                    link.classList.toggle('is-active', link.getAttribute('data-nav') === found.key);
                });
            });
        }, { rootMargin: '-30% 0px -58% 0px', threshold: 0 });

        targets.forEach(function (item) {
            const el = document.getElementById(item.id);
            if (el) observer.observe(el);
        });
    }

    function initReveal() {
        const items = document.querySelectorAll('.reveal');
        if (!('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-visible'));
            return;
        }
        const observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        items.forEach((el) => observer.observe(el));
    }

    // =========================================================================
    // 9. 이벤트 바인딩 & 초기화
    // =========================================================================
    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            setFilter(btn.getAttribute('data-filter'));
        });
    });

    searchInput.addEventListener('input', function () {
        state.query = searchInput.value;
        searchClear.hidden = !state.query;
        renderProducts();
    });

    searchClear.addEventListener('click', function () {
        state.query = '';
        searchInput.value = '';
        searchClear.hidden = true;
        renderProducts();
        searchInput.focus();
    });

    resetFiltersBtn.addEventListener('click', function () {
        setFilter('all', { clearSearch: true });
    });

    // 핵심 버그 수정: 상단 메뉴 / 히어로 버튼 클릭 시 숨겨진 섹션 필터를 자동 해제·전환
    document.querySelectorAll('[data-jump-filter]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetFilter = link.getAttribute('data-jump-filter');
            const href = link.getAttribute('href');
            setFilter(targetFilter, { clearSearch: true });
            setMobileMenu(false);

            if (href && href.startsWith('#')) {
                const targetEl = document.querySelector(href);
                if (targetEl) {
                    e.preventDefault();
                    requestAnimationFrame(function () {
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    });
                }
            }
        });
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            applyLanguage(btn.getAttribute('data-lang'));
            setMobileMenu(false);
        });
    });

    menuToggle.addEventListener('click', function () {
        setMobileMenu(mobileDrawer.hidden);
    });

    mobileDrawer.querySelectorAll('a:not([data-jump-filter])').forEach(function (a) {
        a.addEventListener('click', function () {
            setMobileMenu(false);
        });
    });

    facilityTrigger.addEventListener('click', function () {
        openSingleModal({
            id: '',
            image: 'images/dongil-factory.webp',
            title: t('facility_modal_title'),
            desc: t('facility_modal_desc'),
            badge: t('facility_modal_badge')
        }, facilityTrigger);
    });

    modalZoomBtn.addEventListener('click', function () {
        setZoom(state.zoomLevel + 1);
    });

    modalImage.addEventListener('click', function () {
        setZoom(state.zoomLevel + 1);
    });

    modalPrevBtn.addEventListener('click', function () { stepModal(-1); });
    modalNextBtn.addEventListener('click', function () { stepModal(1); });
    modalCloseBtn.addEventListener('click', closeModal);

    modalQuoteBtn.addEventListener('click', function () {
        const pid = modalQuoteBtn.dataset.productId;
        closeModal();
        if (pid) {
            inquiryEquipment.value = pid;
            const found = PRODUCTS.find((p) => p.id === pid);
            if (found) {
                if (found.category === 'repair') {
                    document.getElementById('inquiryType').value = '중고기계 수리·오버홀';
                }
                showToast(t('toast_quote_selected')(found.title[state.lang]));
            }
        }
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });

    modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
        if (!modal.hidden) {
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowLeft') stepModal(-1);
            if (e.key === 'ArrowRight') stepModal(1);
        } else if (e.key === 'Escape' && !mobileDrawer.hidden) {
            setMobileMenu(false);
        }
    });

    document.querySelectorAll('.copy-chip').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const val = btn.getAttribute('data-copy');
            copyText(val, t('toast_copied')(val));
        });
    });

    inquiryForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const res = buildInquiryPayload();
        if (res.error) {
            formError.textContent = res.error;
            formError.hidden = false;
            return;
        }
        formError.hidden = true;
        const mailto = `mailto:ybo1412@gmail.com?subject=${encodeURIComponent(res.subject)}&body=${encodeURIComponent(res.body)}`;
        window.location.href = mailto;
        showToast(t('toast_mail_opened'));
    });

    copyInquiryBtn.addEventListener('click', function () {
        const res = buildInquiryPayload();
        if (res.error) {
            formError.textContent = res.error;
            formError.hidden = false;
            return;
        }
        formError.hidden = true;
        copyText(`${res.subject}\n\n${res.body}`, t('toast_inquiry_copied'));
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', updateScrollUI, { passive: true });

    // 초기 실행
    applyLanguage(state.lang);
    updateScrollUI();
    initScrollSpy();
    initReveal();
})();
