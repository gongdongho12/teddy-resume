# 뉴질랜드 Green List Tier 1 개발자 공고 100선 — Teddy 커리어 6대 항목 정밀 매칭 리포트

- **최종 업데이트**: 2026-12-06 (브라우저 실접속 개별 공고 URL 검증 및 실시간 오픈/마감 현황 반영)
- **기준 이력서**: `teddy-resume` (`src/content/resume/profile.yaml` + `notes/resume-activity/2026-11~12.yaml`, 경력 약 9.5년+)
- **평가 방식**: 뉴질랜드 68개 기업·채용 공고 100개 수집 후, 100개 개별 에이전트 루프로 6대 항목(`재택`, `연차수`, `회사 평점`, `커리어 향상`, `기술스택`, `도메인`) 개별 채점 + 주요 기업 ATS 보드 실접속 링크 검증

---

## 0. [2026-12-06 브라우저 실접속 검증] 지금 바로 열리는 실시간 오픈 공고 25선 & 마감 현황

> 기존 회사 소개 페이지(`xero.com/.../careers` 등) 대신 실제 채용 시스템(Ashby, Cornerstone 등)의 **개별 공고 상세 페이지(HTTP 200 + 지원 버튼 활성 상태)** 까지 브라우저로 직접 열어 검증한 직행 링크입니다.

### A. 지금 즉시 지원 가능한 검증 완료 직행 공고 (총 25건)

#### 1) Xero — 실시간 오픈 2건 ([Xero 전체 Ashby 보드](https://jobs.ashbyhq.com/xero))
- **#02 매칭 (`87.1점`)** · [Senior Full Stack Engineer - AI Harness](https://jobs.ashbyhq.com/xero/9f47da32-dd07-46ea-94ea-1e77d661af92) — `NZ: Wellington (Remote-first / 유연 근무)` · MyXero 코어 플랫폼 분리 및 에이전트용 AI 하네스·검증 루프 설계 (`Voltbot` 경험 직격)
- **신규 확인** · [Senior Engineer - Database](https://jobs.ashbyhq.com/xero/e878c8be-687d-459d-a7b0-3578dcc6b3b1) — `NZ: Auckland Remote / Wellington Remote / NZ Remote Worker (Hybrid)` · 코어 DB 플랫폼 복원력·성능·AI 기반 운영 최적화 (`backfill-service` 무중단 DB 업그레이드 연결)

#### 2) Partly — 실시간 오픈 7건 ([Partly 전체 Ashby 보드](https://jobs.ashbyhq.com/partly.com))
> 주의: `jobs.ashbyhq.com/partly`는 404이며, 실제 정상 보드 주소는 `jobs.ashbyhq.com/partly.com`입니다. INZ 공인 고용주 및 비자·이주 지원 기업(`Go + TypeScript + K8s + AI`, 카카오스타일 N:M 카탈로그 매칭 직결).
- **#06 매칭 (`84.0점`)** · [Principal Software Engineer](https://jobs.ashbyhq.com/partly.com/df4e71dc-d727-44c3-92c6-04c4c6ca27c4) — `Auckland · Full time · On-site`
- **#35 매칭 (`76.7점`)** · [Senior Software Engineer, NZ (Christchurch / Auckland)](https://jobs.ashbyhq.com/partly.com/843134db-a865-4c36-8482-eb9d5b4b1b9e) — `Christchurch; Auckland · Full time · On-site`
- **신규 확인** · [Senior Software Engineer, NZ (Auckland)](https://jobs.ashbyhq.com/partly.com/ba7f90a3-8cb9-466e-a609-08fee6748e50) — `Auckland · Full time · On-site`
- **신규 확인** · [Head of Platform](https://jobs.ashbyhq.com/partly.com/71e1807f-bc1c-4c42-83e0-034dea6c97ca) — `Christchurch; Auckland · Full time · Hybrid`
- **신규 확인** · [Senior Site Reliability Engineer, ANZ](https://jobs.ashbyhq.com/partly.com/2e980e64-220e-46d3-8a85-67d6d8f9b4c0) — `Christchurch; Auckland · Full time · On-site`
- **신규 확인** · [Engineering Team Lead, NZ](https://jobs.ashbyhq.com/partly.com/01535711-8a01-4d6d-8a01-2cc4ee26cf9c) — `Christchurch; Auckland · Full time · On-site`
- **신규 확인** · [Platform Security Engineer, NZ](https://jobs.ashbyhq.com/partly.com/17aff146-ec91-4368-9740-3592c43897de) — `Christchurch; Auckland · Full time · Remote`

#### 3) Tracksuit — 실시간 오픈 2건, 연봉 공개 ([Tracksuit 전체 Ashby 보드](https://jobs.ashbyhq.com/tracksuit))
> 연 6주(30일) 유급 휴가 + 직원 평점 최상위권(~4.8/5.0) 스케일업. 두 공고 모두 Green List Tier 1 시급(`NZD 72.80/hr` = 연 `NZD 151,424` @ 40h) 충족 가능 구간이 공고 본문에 직접 명시되어 있습니다.
- **#19 매칭 (`79.5점`)** · [Senior Site Reliability Engineer](https://jobs.ashbyhq.com/tracksuit/77e7957b-fe8d-446f-b1c0-033ebf036dc9) — `Auckland · Full time · 연봉 NZD 150,000 – 190,000 + Equity 명시` (`OpenTelemetry` + `Voltbot` AI/MCP 툴링 직결)
- **#33 매칭 (`77.1점`)** · [Senior Full Stack Engineer](https://jobs.ashbyhq.com/tracksuit/de9c5173-1ff3-46c8-8619-1cc03f47bdc2) — `Auckland · Full time · Hybrid · 연봉 NZD 144,000 – 200,000 + Equity 명시` (`TypeScript/React/Node` + AI-native 개발)

#### 4) Trade Me — 실시간 오픈 3건 ([Trade Me 전체 Cornerstone 보드](https://trademe.csod.com/ux/ats/careersite/1/home?c=trademe))
> 실접속한 공고 본문 하단에 `"Trade Me is an INZ accredited employer"`(공인 고용주 확정) 및 `"5 days of wellness leave each year"`(연 20일 연차 + 5일 유급 웰니스 휴가 = **총 25일**, 월요일+1일 출근 하이브리드)가 공식 명시되어 있음을 확인했습니다.
- **#09 매칭 (`83.0점`)** · [Snr Full Stack Developer - Platforms (Search Team, req301)](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/301?c=trademe) — `Wellington / Auckland · 정규직 · Hybrid`
- **#17 매칭 (`80.0점`)** · [Principal Software Engineer (req254)](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/254?c=trademe) — `Wellington / Auckland · 정규직 · Hybrid`
- **신규 확인** · [Senior Full Stack Developer (Platforms - FT, 12개월 계약직, req257)](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/257?c=trademe) — `Wellington / Auckland / Christchurch`

#### 5) Halter — 실시간 오픈 11건 ([Halter 전체 Ashby 보드](https://jobs.ashbyhq.com/halter))
> INZ 공인 고용주 확정 + 비자·이주 패키지 + 무제한 유급 연차 + 최고 수준 연봉(`NZD 180k–230k+`), 단 전 포지션 **Auckland On-site(출근 필수)** 입니다.
- **#05 매칭 (`84.2점`)** · [Lead Software Engineer - Platform](https://jobs.ashbyhq.com/halter/f8b4cf6e-78d0-46ea-af8a-01dd9a8d9893) — `Auckland · On-site`
- **신규 확인** · [Senior Software Engineer - Platform](https://jobs.ashbyhq.com/halter/8eafdca9-3003-4730-b2ae-d1ddf9b7b7ce) — `Auckland · On-site`
- **#11 매칭 (`82.6점`)** · [Senior Software Engineer - Data Platforms](https://jobs.ashbyhq.com/halter/816a3d75-bb2c-4ee9-977d-92b69f871fed) — `Auckland · On-site`
- **신규 확인** · [Lead Software Engineer - Product & Engineering](https://jobs.ashbyhq.com/halter/723f9cca-6e95-4337-b889-002207f8f883) — `Auckland · On-site`
- **#15 매칭 (`80.4점`)** · [Senior Software Engineer - Product & Engineering](https://jobs.ashbyhq.com/halter/47506f11-a952-4b34-9672-75195b50566c) — `Auckland · On-site`
- **신규 확인** · [Senior Backend Engineer, Manufacturing Systems](https://jobs.ashbyhq.com/halter/e6c21fb9-7257-466b-8c03-fba7938a6dd1) — `Auckland · On-site`
- **#31 매칭 (`77.8점`)** · [Lead React Native Engineer](https://jobs.ashbyhq.com/halter/05147ed1-97bc-4047-97af-fa32cad7d627) — `Auckland · On-site`
- **기타 오픈 4건**: [Senior Data Engineer](https://jobs.ashbyhq.com/halter/979efa93-ae65-452c-8f56-5686d719bb55) · [Lead iOS Engineer](https://jobs.ashbyhq.com/halter/0be32d1c-def2-4d3b-8256-dec0997d6137) · [Lead ML Engineer](https://jobs.ashbyhq.com/halter/a4dde170-5b47-445b-9ed3-532df4dc7221) · [Senior ML Engineer](https://jobs.ashbyhq.com/halter/47569c38-7aaf-4365-94c5-2a483b8e1ea5)

---

### B. 오늘(2026-12-06) 실접속 결과 현재 NZ 엔지니어 공석이 없거나 차단된 보드 현황

- **Lightspeed (Vend NZ)** ([오픈 공고 보드 실접속 확인](https://www.lightspeedhq.com/careers/openings/)): 전 세계 116개 공고 중 오클랜드는 PM·디자이너 2건뿐이며 **현재 NZ 소프트웨어 엔지니어 오픈 공고 0건** (채용 재개 알림 대기 필요)
- **Sharesies** ([커리어 페이지 실접속 확인](https://www.sharesies.nz/careers)): `"There are currently no job listings"` — **현재 오픈 공고 0건** (`careers.sharesies.nz` 구 도메인은 폐쇄됨)
- **Auror** ([Workable 보드 실접속 확인](https://apply.workable.com/auror/)): `"Sorry, no job openings at the moment."` — **현재 오픈 공고 0건**
- **Kami** ([Rippling 보드 실접속 확인](https://ats.rippling.com/kami/jobs)): CS·마케팅·디자인·세일즈 7건만 열려 있으며 **현재 엔지니어링 오픈 공고 0건** (`ats.rippling.com/kami-careers` 구 주소는 404)
- **EROAD** ([커리어 페이지 접속 확인](https://www.eroad.com/careers)): 목록에 Auckland **Senior Site Reliability Engineer**, **Technical Lead**, **Senior C# Software Engineer** 등 17개 엔지니어링 직무가 표시됨 (단, 개별 상세 URL은 직접 페이지에서 클릭 필요)
- **자동 브라우저 접근 차단(직접 일반 브라우저로 확인 필요)**: `SEEK NZ`(`nz.seek.com`, Cloudflare 봇 체크 403), `Vector`(`vector.co.nz/careers`, Akamai 403 Access Denied), `ASB Bank`(`asbcareers.co.nz` 접속 불가 — LinkedIn/SEEK 경유 확인 권장)

---

## 1. 뉴질랜드 Green List Tier 1 (Straight to Residence) 핵심 기준

1. **고용주 요건**: 뉴질랜드 이민성(INZ) **Accredited Employer (AEWV 공인 고용주)** 자격을 보유한 기업의 정식 잡오퍼(영주권 직행 시 노동시장 테스트 면제)
2. **인정 직무 (ANZSCO Tier 1 ICT)**:
   - `261313` Software Engineer / `261312` Developer Programmer / `261311` Analyst Programmer / `261399` Software and Applications Programmers nec
   - ICT 직군은 별도의 지정 학위·자격증 심사 없이 **직무 기술서(JD) 일치 + 임금 기준 충족**만으로 Tier 1 인정
3. **필수 기본급 하한**:
   - 정규직/계약직(고정급): 보너스·RSU·고용주 KiwiSaver(3%) 제외 **보장 시급 `NZD 72.80` 이상**
   - **주 40시간 계약 기준**: 연봉 **`NZD 151,424`** 이상
   - **주 37.5시간 계약 기준**: 연봉 **`NZD 141,960`** 이상 (뉴질랜드 은행·에너지사 다수가 37.5h 계약 사용)
   - 프리랜서/Contractor: 시급 `NZD 109.20` 이상 + 관련 경력 10년 이상

---

## 2. 100개 공고 전수 조사 요약 & 성향별 추천 트랙

- **Tier 1 영주권 직행 가능성 분포**: 🟢 **Strong Tier 1 (`20건`)** · 🟡 **Possible Tier 1 (`72건`)** · 🔴 **Low Tier 1 (`8건`)**

### 성향별 최우선 추천 트랙 3가지 (실시간 오픈 공고 직행 포함)

1. **재택·연차·워케이션 최우선 트랙**:
   - **Xero** ([실시간 오픈: Senior Full Stack - AI Harness](https://jobs.ashbyhq.com/xero/9f47da32-dd07-46ea-94ea-1e77d661af92), [Senior Engineer - Database](https://jobs.ashbyhq.com/xero/e878c8be-687d-459d-a7b0-3578dcc6b3b1)): 총 ~38일 유급휴가 + 연 90일 해외 원격근무.
   - **Tracksuit** ([실시간 오픈: Senior SRE](https://jobs.ashbyhq.com/tracksuit/77e7957b-fe8d-446f-b1c0-033ebf036dc9), [Senior Full Stack](https://jobs.ashbyhq.com/tracksuit/de9c5173-1ff3-46c8-8619-1cc03f47bdc2)): 연 6주(30일) 유급휴가 + 평점 ~4.8 + 연봉 `NZD 144k–200k` 공고 명시.
   - **Trade Me** ([실시간 오픈: Snr Full Stack - Platforms](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/301?c=trademe), [Principal SWE](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/254?c=trademe)): 주 3일 재택 + 연 25일 휴가(기본 20일 + 웰니스 5일 공고 확인) + INZ 공인 고용주 명시.
   - *(참고: Lightspeed NZ, Auror, Sharesies는 기업 매력도는 최상위권이나 2026-12-06 현재 NZ 엔지니어 오픈 공석 없음)*
2. **주력 기술스택(Go · Kotlin/Java · TS · K8s · AI) & 도메인 직결 트랙**:
   - **Partly** ([실시간 오픈: Principal SWE](https://jobs.ashbyhq.com/partly.com/df4e71dc-d727-44c3-92c6-04c4c6ca27c4), [Senior SWE NZ](https://jobs.ashbyhq.com/partly.com/843134db-a865-4c36-8482-eb9d5b4b1b9e), [Head of Platform (Hybrid)](https://jobs.ashbyhq.com/partly.com/71e1807f-bc1c-4c42-83e0-034dea6c97ca)): `Go + TS + K8s + AI` 및 카카오스타일 N:M 상품 매칭 직격, 비자·이주 공식 지원.
   - **EROAD** ([커리어 보드](https://www.eroad.com/careers)) / **ASB Bank** / **Kiwibank** / **Air NZ Digital** ([채용 포털](https://careers.airnewzealand.co.nz/jobs)): `Java/Kotlin/Spring Boot` 및 결제·IoT·플랫폼 스쿼드 상시 모니터링 추천.
3. **최고 연봉·딥테크 몰입 트랙 (오클랜드 주 5일 출근 감수)**:
   - **Halter** ([실시간 오픈: Lead SWE - Platform](https://jobs.ashbyhq.com/halter/f8b4cf6e-78d0-46ea-af8a-01dd9a8d9893), [Senior SWE - Platform](https://jobs.ashbyhq.com/halter/8eafdca9-3003-4730-b2ae-d1ddf9b7b7ce), [Senior SWE - Data Platforms](https://jobs.ashbyhq.com/halter/816a3d75-bb2c-4ee9-977d-92b69f871fed)): 연봉 `NZD 180k–230k+` + 무제한 연차 + 비자·이주 패키지 확실.

---

## 3. 최우선 타겟 기업 Top 12 비교 매트릭스 (실접속 검증 보드 링크)

| 순위 | 기업명 (검증 보드 링크) | 오늘 채용 상태 | 추천 타겟 포지션 | 예상 기본급 | 재택 | 연차 | 평점 | 성장 | 스택 | 도메인 |
| :---: | :--- | :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | [**Xero**](https://jobs.ashbyhq.com/xero) | 🟢 **2건 오픈** | [AI Harness](https://jobs.ashbyhq.com/xero/9f47da32-dd07-46ea-94ea-1e77d661af92), [Database](https://jobs.ashbyhq.com/xero/e878c8be-687d-459d-a7b0-3578dcc6b3b1) | `NZD 145k–215k+` | **92** | **96** | 76 | **90** | 82 | **92** |
| 2 | [**Partly**](https://jobs.ashbyhq.com/partly.com) | 🟢 **7건 오픈** | [Principal SWE](https://jobs.ashbyhq.com/partly.com/df4e71dc-d727-44c3-92c6-04c4c6ca27c4), [Senior SWE](https://jobs.ashbyhq.com/partly.com/843134db-a865-4c36-8482-eb9d5b4b1b9e) | `NZD 150k–195k+` | **85** | 68 | 75 | **88** | **90** | **88** |
| 3 | [**Tracksuit**](https://jobs.ashbyhq.com/tracksuit) | 🟢 **2건 오픈** | [Senior SRE](https://jobs.ashbyhq.com/tracksuit/77e7957b-fe8d-446f-b1c0-033ebf036dc9), [Senior Full Stack](https://jobs.ashbyhq.com/tracksuit/de9c5173-1ff3-46c8-8619-1cc03f47bdc2) | `NZD 144k–200k` | 76 | **94** | **90** | **84** | **83** | **88** |
| 4 | [**Trade Me**](https://trademe.csod.com/ux/ats/careersite/1/home?c=trademe) | 🟢 **3건 오픈** | [Snr Full Stack](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/301?c=trademe), [Principal SWE](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/254?c=trademe) | `NZD 150k–185k+` | 80 | **82** | **88** | **84** | 68 | **91** |
| 5 | [**Halter**](https://jobs.ashbyhq.com/halter) | 🟢 **11건 오픈** | [Lead Platform](https://jobs.ashbyhq.com/halter/f8b4cf6e-78d0-46ea-af8a-01dd9a8d9893), [Senior Platform](https://jobs.ashbyhq.com/halter/8eafdca9-3003-4730-b2ae-d1ddf9b7b7ce) | `NZD 180k–230k+` | 40 | **90** | 80 | **92** | **84** | **92** |
| 6 | [**EROAD**](https://www.eroad.com/careers) | 🔵 **목록 17건** | Senior SRE, Tech Lead, Java SWE | `NZD 140k–180k+` | 75 | 65 | 76 | 78 | **90** | **92** |
| 7 | [**Air NZ Digital**](https://careers.airnewzealand.co.nz/jobs) | 🔵 **포털 운영중** | Senior SWE (MSA), Principal Platform | `NZD 150k–210k+` | 66 | 68 | **84** | **84** | **90** | 86 |
| 8 | [**Kiwibank**](https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople) | 🔵 **ATS 확인** | Senior SWE (Java/Spring), Platform | `NZD 145k–170k+` | 76 | **86** | **83** | 76 | **91** | **90** |
| 9 | **ASB Bank** | ⚠️ **SEEK 경유** | Senior SWE (Digital / Payments) | `NZD 145k–175k+` | 72 | **90** | 77 | 78 | **88** | **94** |
| 10 | [**Lightspeed NZ**](https://www.lightspeedhq.com/careers/openings/) | ⏸ **NZ 개발 0건** | Senior Staff SWE, Staff SRE (재오픈 대기) | `NZD 160k–210k+` | **86** | **84** | 72 | **88** | 78 | **91** |
| 11 | [**Sharesies**](https://www.sharesies.nz/careers) | ⏸ **현재 0건** | Staff Engineer, Senior SWE (재오픈 대기) | `NZD 155k–200k+` | **88** | 78 | 78 | **87** | 78 | **92** |
| 12 | [**Auror**](https://apply.workable.com/auror/) / [**Kami**](https://ats.rippling.com/kami/jobs) | ⏸ **현재 0건** | Staff SWE (재오픈 알림 등록 추천) | `NZD 150k–200k+` | 65~88 | 65~95 | 74~78 | **88** | 56~86 | 68~76 |

---

## 4. 상위 30개 추천 공고 개별 상세 리포트 (#01 ~ #30, 검증 링크 적용)

### #01. [Xero — Senior / Lead / Principal Software Engineer](https://jobs.ashbyhq.com/xero) (종합 `89.3`점 · `🔵ATS보드확인(해당직무마감)`)

- **검증 링크**: [https://jobs.ashbyhq.com/xero](https://jobs.ashbyhq.com/xero)
- **근무지**: Auckland / Wellington, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313 (Software Engineer)`)
- **예상 기본급**: `Senior: NZD 140,000–NZD 170,000 base (NZD 150k–NZD 185k+ TC) / Lead: NZD 170,000–NZD 215,000 base (NZD 180k–NZD 235k+ TC) / Principal: NZD 210,000–NZD 270,000+ base (NZD 230k–NZD 290k+ TC)`
- **비자·이주 메모**: Xero는 INZ 공인 인증 고용주(Accredited Employer)로 기술 인력 부족 직군(SW 엔지니어링·데이터 등)에 대해 AEWV 비자 스폰서십을 지원합니다(개별 공고의 현지 채용 요건에 따라 상이). Senior 하단(NZD 140k)은 주 40시간 기준 Tier 1 하한(NZD 151,424, 시간당 NZD 72.80)에 다소 못 미칠 수 있으나, Senior 중상위 및 Lead/Principal 밴드(NZD 170k–NZD 270k+ base)는 기준을 크게 상회합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`92`)**: 'Choose Your Adventure' 기반의 유연 우선(flexible-first) 하이브리드 근무(재택·원격·오클랜드/웰링턴 오피스 자율 조율)와 비동기 협업 문화를 운영합니다. 특히 연간 최대 90일까지 전 세계 어디서나 근무 가능한 'Work From Anywhere' 제도를 공식 지원합니다.
  - **연차·휴가 (`96`)**: 법정 연차 20일 + 웰빙 휴가(Wellbeing Days) 10일 + Xtra Leave 5일 + 연말 셧다운(Holiday Leave) 3일로 총 38일 수준의 유급 휴가(공휴일 11일 별도)를 제공합니다. 또한 1일차부터 100% 유급 육아휴직 26주, 봉사 휴가(Community Connect), 추가 휴가 구매(Lifestyle Leave) 및 의료보험(Southern Cross) 혜택을 갖췄습니다.
  - **회사 평점 (`76`)**: Glassdoor 및 Indeed 평점이 대체로 3점대 후반~4점대 초반(high 3s to low 4s/5.0)으로 보고되며(검색 요약상 정확한 단일 소수점 수치 미제시), Seek에서도 뉴질랜드 대표 글로벌 SaaS 엔지니어링 허브로 평가받습니다. 유연근무·협업 문화·기술 인프라는 호평이나, 대규모 조직 변화·성과평가 체계 개편 및 지역별 보상 경쟁력에 대한 일부 불만이 공존합니다.
  - **커리어 향상 (`90`)**: 뉴질랜드 대표 글로벌 SaaS 기업(Auckland·Wellington 핵심 허브)으로 Senior(L3) → Lead/Staff(L4) → Principal(L5)까지 명확한 IC 트랙을 보유합니다. 글로벌 회계·금융 플랫폼 규모와 대규모 AWS/Kubernetes 아키텍처 경험, ANZ 테크 시장 내 높은 이력서 브랜드 가치가 강점입니다.
  - **기술스택 (`76`)**: 핵심 백엔드 주력은 C#/.NET(.NET Core)과 Node.js/TypeScript이며 인프라는 AWS·Kubernetes·Terraform 기반입니다(프론트엔드는 React/TypeScript). 후보자의 주력인 Java/Kotlin(Spring)·Go·GCP와 주 스택 차이는 있으나, Xero가 분산 마이크로서비스 환경에서 기술 스택 비종속적(tech-stack agnostic/polyglot) 문화를 지향하며 Java·Go·TypeScript·React·K8s 경험의 직접 전이 가능성이 높아 과도한 감점 없이 평가했습니다.
  - **도메인 (`91`)**: 글로벌 회계·청구(Billing)·결제·원장(Ledger) 기반 핀테크/SMB 금융 플랫폼으로, 후보자의 LG Uplus VoltUp 멀티 PG 결제 플랫폼 구축·중복결제 방지 락·대사(Reconciliation)·원장 분리·포인트 월렛 경험과 직접적으로 맞닿아 있습니다.
- **`teddy-resume` 최적 어필 포인트**: LG Uplus VoltUp Multi-PG Payment & Ledger Platform (DB-backed AUTHORIZED ownership locks preventing duplicate charges, DLQ/reconciliation batches, Point Wallet Hold-Confirm-Release lifecycle, and ledger separation) + Kakao Style GraphQL/Spring Boot Final Pricing & Kafka/Athena pipelines
- **종합 코멘트**: Xero는 INZ 인증 고용주이자 Green List Tier 1 임금 기준(시간당 NZD 72.80)을 Senior 상위~Lead/Principal 밴드에서 안정적으로 충족하며, 연간 38일 수준의 파격적인 휴가와 연 90일 글로벌 원격근무 등 뉴질랜드 최고 수준의 근무 환경을 제공합니다. 주력 백엔드가 C#/.NET 및 AWS 중심이라는 점은 보완이 필요하지만, 폴리글랏 마이크로서비스 문화(Java·Go·TypeScript·React·K8s)와 결제·원장·대사 도메인의 높은 적합도를 고려할 때 9.5년 차 백엔드·플랫폼 시니어/리드 포지션으로 매우 유력한 지원 대상입니다.

### #02. [Xero — Senior Full Stack Engineer - AI Harness (MyXero / Identity & Platform Group)](https://jobs.ashbyhq.com/xero/9f47da32-dd07-46ea-94ea-1e77d661af92) (종합 `87.1`점 · `🟢실시간오픈(직행)`)

- **검증 링크**: [https://jobs.ashbyhq.com/xero/9f47da32-dd07-46ea-94ea-1e77d661af92](https://jobs.ashbyhq.com/xero/9f47da32-dd07-46ea-94ea-1e77d661af92)
- **근무지**: New Zealand (Remote / Hybrid - Auckland or Wellington)
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 145,000–NZD 165,000+ (시장 범위 NZD 125k–NZD 210k+ NZD, RSU/복리후생 포함)`
- **비자·이주 메모**: Xero는 INZ AEWV 공인 고용주(Accredited Employer) 지위를 보유해 현지 채용이 어려울 경우 해외 기술 인력 비자 스폰서십이 가능하며, 본 포지션은 ANZSCO 261313(Software Engineer)으로 Green List Tier 1 대상입니다. 단, Xero 시니어 엔지니어 평균 총보상(NZD 145k~NZD 165k+, 최대 NZD 210k+ NZD) 중 주식(RSU)·보너스를 제외한 순수 기본급이 시급 NZD 72.80 이상(주 37.5시간 기준 연 NZD 141,960 / 주 40시간 기준 연 NZD 151,424)을 충족하는지 오퍼 시 확인이 필요합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`90`)**: Xero는 'Flexible-First' 정책을 핵심 문화로 채택해 제품·테크 직군에서 팀/직무에 따라 NZ 내 완전 원격 또는 오클랜드(Xero 4)·웰링턴(Xero One) 오피스 기반 하이브리드를 자유롭게 선택할 수 있습니다.
  - **연차·휴가 (`95`)**: NZ 법정 연차 20일+(공휴일 11일 별도)에 더해 Xtra Leave 5일, 연말 셧다운 유급휴가 3일(총 28일+), 웰빙 휴가 10일+, 커뮤니티 봉사 1일, 유급 육아휴직 26주(파트너 6주) 및 휴가 추가 구매(Lifestyle Leave)를 제공해 최상위 수준입니다.
  - **회사 평점 (`75`)**: 이번 검색에서 Glassdoor/SEEK의 정확한 수치 평점(5.0 만점)은 직접 확인되지 않았으나, 정성 리뷰상 NZ 최고 수준의 복리후생·유연근무를 갖춘 대표 테크 기업으로 평가되는 한편 최근 스타트업 문화에서 기업형 성과 관리·조직 개편 기조로 전환되며 경영·문화 관련 혼합 평가가 혼재해 보수적으로 75점으로 산정했습니다.
  - **커리어 향상 (`90`)**: 뉴질랜드 대표 글로벌 SaaS 기업(Xero)의 핵심 Identity & Platform 그룹(일 수억 건 요청 처리 MyXero)에서 레거시 모놀리스 분리와 소프트웨어 에이전트용 AI 하네스·검증 루프 구축을 주도하는 포지션으로, NZ/글로벌 커리어 레퍼런스와 플랫폼·AI 엔지니어링 성장성이 매우 높습니다.
  - **기술스택 (`68`)**: AI 하네스·코딩 에이전트·자동 검증 루프·가드레일·분산 도메인 서비스 및 프론트엔드(TypeScript/React) 측면은 후보자 강점과 잘 맞으나, MyXero 코어 스택이 C#/.NET/.NET Framework 및 SQL Server 중심이라 Kotlin/Java/Spring Boot/Go/GCP 주력 스택과 직접 언어 불일치가 있어 감점했습니다.
  - **도메인 (`92`)**: 대규모 코어 플랫폼(MyXero)의 도메인 서비스 분리 및 AI 코딩 에이전트 하네스·자동 검증 루프·가드레일 구축 도메인으로, 후보자의 Voltbot 내부 AI 에이전트 플랫폼 및 Groundedness 검증·CI/CD 자동화(도메인 D)와 SaaS/핀테크·원장(도메인 B/C) 경험과 매우 강하게 부합합니다.
- **`teddy-resume` 최적 어필 포인트**: Voltbot AI Agent Platform & Groundedness Verification Harness (87.7% -> 100%, 토큰 46% 절감) + LiteLLM CI/CD 자동화 + 대규모 트래픽 도메인 분리(voltup-order / backfill-service) 및 React/TypeScript 풀스택 경험
- **종합 코멘트**: Xero의 AI 하네스·검증 루프·모놀리스 분리 과제는 후보자의 Voltbot 기반 AI 에이전트 검증 및 대규모 마이크로서비스 분리 역량과 매우 잘 맞으며, NZ 최상위권 유연근무·휴가·비자 스폰서십을 갖췄습니다. 다만 주력 백엔드가 C#/.NET 및 SQL Server 기반이므로 해당 스택 적응 의사를 어필해야 하며, RSU를 제외한 순수 기본급이 Green List Tier 1 기준(NZD 141,960~NZD 151,424+)을 넘는지 오퍼 단계에서 확인이 필요합니다.

### #03. [Lightspeed (Vend NZ) — Senior Staff Software Engineer](https://www.lightspeedhq.com/careers/openings/) (종합 `86.0`점 · `⏸현재NZ엔지니어0건`)

- **검증 링크**: [https://www.lightspeedhq.com/careers/openings/](https://www.lightspeedhq.com/careers/openings/)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 160,000 – NZD 210,000+ base (+ RSU/보너스 별도)`
- **비자·이주 메모**: ANZSCO 261313(Software Engineer)에 해당하며 Senior Staff 예상 기본급(NZD 160,000~NZD 210,000+)이 Green List Tier 1 임금 기준(NZD 72.80/hr, 주 40시간 기준 연 NZD 151,424)을 여유 있게 상회합니다. relocate.me 공고에 비자 스폰서십·이주 지원(relocation package)이 명시되어 있으며, 대규모 글로벌 테크 기업(Vend/Lightspeed)으로서 AEWV 인증 고용주일 가능성이 매우 높습니다(단, INZ 공식 명부의 정확한 법인명 등록 여부는 최종 지원 시 재확인 권장).
- **6대 항목 개별 평가**:
  - **재택 유연성 (`86`)**: 팀 협의에 따라 하이브리드 또는 풀 리모트로 유연하게 근무할 수 있으며, 연간 최대 60일(약 2개월)까지 해외 등 원격지에서 근무 가능한 Global Nomad(Work From Anywhere) 정책을 운영합니다.
  - **연차·휴가 (`83`)**: NZ 법정 연차 4주(20일) 및 병가 10일을 기반으로 호주·뉴질랜드 지역에 유연 유급휴가(FPTO) 제도를 운영하며, 유급 자원봉사 휴가·연간 웰빙 지원금(약 NZD 500 수준)·법정 초과 육아휴직 보전 혜택을 제공합니다. 다만 무제한/유연 휴가 특성상 고정 일수(25일+) 대비 팀별 사용 체감이 다를 수 있습니다.
  - **회사 평점 (`72`)**: Glassdoor 및 Indeed 기준 전사 평점은 대체로 3.3~4.0/5.0 범위로 형성되어 있습니다. 오클랜드(구 Vend) 엔지니어링 리뷰는 모던 기술 스택·자동화·워라밸 면에서 긍정적인 반면, 인수 이후 수익성 중심 구조조정 및 경영진 방향성 변화에 대한 아쉬움이 일부 보고됩니다.
  - **커리어 향상 (`88`)**: NYSE/TSX 상장 글로벌 커머스 기업(Lightspeed)의 오클랜드 핵심 엔지니어링 허브(구 Vend)이며, Senior Staff IC 트랙에서 글로벌 리테일/커머스 분산 아키텍처와 AWS/Terraform 인프라를 주도할 수 있습니다. 몬트리올 본사 등 해외 오피스 간 내부 이동(internal mobility) 기회도 강점입니다.
  - **기술스택 (`76`)**: 공고상 AWS·Terraform·IaC·분산 아키텍처가 핵심이며, 오클랜드 엔지니어링 조직은 Go와 AWS(ECS/EKS/Lambda)를 활용하는 한편 구 Vend 코어의 PHP 및 Python/Ruby도 병행합니다. 후보자의 Go 고동시성 시스템 및 Kubernetes/MSA 경험은 강점이 되지만, 주력 JVM(Kotlin/Spring) 대신 PHP·AWS/Terraform 비중이 있는 점을 감안했습니다.
  - **도메인 (`91`)**: 글로벌 클라우드 커머스·옴니채널 POS(Lightspeed Retail X-Series) 플랫폼 도메인으로, 후보자의 Kakao Style/Storelink 이커머스·프라이싱·카탈로그 경험 및 VoltUp 멀티 PG 결제·원장·포인트/쿠폰 도메인과 직접 맞닿아 있습니다.
- **`teddy-resume` 최적 어필 포인트**: VoltUp Multi-PG 결제·원장 분리 아키텍처(DB AUTHORIZED 락·DLQ 정합성) + Kakao Style 대규모 커머스 가격/카탈로그 파이프라인 + Go(csms-gw) 고동시성 분산 시스템 설계 경험
- **종합 코멘트**: 글로벌 클라우드 커머스·POS 도메인과 Go 기반 분산 아키텍처, 연봉(NZD 160k~NZD 210k+) 및 이주·비자 지원 면에서 Green List Tier 1 직행과 Staff 레벨 커리어 확장에 매우 유리한 포지션입니다. 다만 코어 레거시에 PHP 등이 혼재되어 있고 인수 이후 조직 재편에 따른 전사 평점(3.3~4.0/5.0) 변동성이 있어 팀별 기술 스택과 업무 방식을 인터뷰에서 확인하는 것이 좋습니다.

### #04. [Tapestry (Alphabet) — Staff Backend Software Engineer](https://x.company/projects/tapestry/) (종합 `84.8`점 · `미검증(커리어홈)`)

- **검증 링크**: [https://x.company/projects/tapestry/](https://x.company/projects/tapestry/)
- **근무지**: New Zealand (Global remote/hybrid components)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · 고용주 인증 확인필요 (ANZSCO `261313`)
- **예상 기본급**: `NZD 180,000 - NZD 240,000+ (Staff급 추정, 공고 미기재)`
- **비자·이주 메모**: Alphabet X 분사 조직으로 본사는 미국 마운틴뷰에 있으며 NZ에서는 주로 현지 에너지 파트너(전력망) 프로젝트 및 원격/EOR 또는 Google NZ 연계 형태로 운영될 가능성이 높아, Tapestry 단독 법인의 INZ Accredited Employer(AEWV) 보유 및 해외 인력 NZ 직접 비자 스폰서십 여부는 채용팀 확인이 필요함.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`74`)**: 핵심 엔지니어링 허브는 미국 Mountain View 하이브리드 중심이며, NZ·AU·UK 등 글로벌 전력망 파트너 프로젝트와 연계된 분산/원격 협업 형태이나 NZ 상시 완전 리모트 정책 여부는 공고상 불명확함.
  - **연차·휴가 (`78`)**: NZ 현지 직접 고용 시 법정 기본 연차 20일(4주)+병가 10일이 적용되며, Alphabet/Google 계열 기준 추가 웰니스·리차지 데이 및 육아휴직 복지가 기대되나 Tapestry NZ 단독 기준은 미확인.
  - **회사 평점 (`86`)**: Glassdoor 기준 모기업 Alphabet/Google 글로벌 평점 4.3~4.5/5.0 수준으로 엔지니어링 문화 평가가 매우 우수하나, 분사 초기인 Tapestry 단독 및 NZ 현지 표본은 매우 적음.
  - **커리어 향상 (`95`)**: Alphabet X 문샷 팩토리에서 분사한 글로벌 전력망 AI 데이터 플랫폼으로, Staff IC 트랙과 글로벌 CleanTech·대규모 분산 시스템 경력 브랜드 가치가 최상위권임.
  - **기술스택 (`90`)**: Alphabet/Tapestry 백엔드 주력 스택인 GCP·Go·Java·분산 데이터 파이프라인·AI 인프라가 후보자의 Go 고동시성 게이트웨이(csms-gw), JVM(Kotlin/Java/Spring), GCP 전 영역 및 LLM 에이전트 실무 역량과 높게 일치함.
  - **도메인 (`95`)**: AI 기반 전력망(Electric Grid) 데이터 플랫폼 도메인으로, 후보자의 1만 대 규모 EV 충전기 CSMS·전력/IoT 커넥티비티(VoltUp) 및 사내 AI 에이전트(Voltbot) 구축 이력과 직접 맞닿아 있음.
- **`teddy-resume` 최적 어필 포인트**: csms-gw Go WebSocket Gateway(10,000대 충전기 OCPP 실시간 연결 및 재접속 폭주 장애 3,414→0 해소) + GCP 기반 8개 마이크로서비스 OpenTelemetry/FinOps 최적화(로그 85% 절감) + Voltbot AI 에이전트 플랫폼
- **종합 코멘트**: 전력망 AI 데이터 플랫폼이라는 도메인·GCP/Go/Java 기술 스택·Staff IC 커리어 성장성 모두 후보자의 EV 충전기 CSMS 및 대규모 분산 백엔드 경력과 최상급 궁합을 보입니다. 다만 Alphabet X 분사 법인 특성상 핵심 엔지니어링 허브가 미국 마운틴뷰에 있고 NZ 현지 INZ 인증 고용주(AEWV) 직접 스폰서십 또는 EOR 계약 여부가 불확실하므로 실제 NZ 비자 지원 가능 여부를 먼저 확인해야 합니다.

### #05. [Halter — Lead Software Engineer - Platform](https://jobs.ashbyhq.com/halter/f8b4cf6e-78d0-46ea-af8a-01dd9a8d9893) (종합 `84.2`점 · `🟢실시간오픈(직행)`)

- **검증 링크**: [https://jobs.ashbyhq.com/halter/f8b4cf6e-78d0-46ea-af8a-01dd9a8d9893](https://jobs.ashbyhq.com/halter/f8b4cf6e-78d0-46ea-af8a-01dd9a8d9893)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 195,000 - NZD 230,000+ (base, Lead급 추정; Senior급 NZD 195k+ 확인)`
- **비자·이주 메모**: INZ Accredited Employer(인증 고용주) 확인 완료. 해외 지원자 대상 AEWV 워크비자 스폰서십 및 이민 전문가 협업, 오클랜드 이주(Relocation) 지원을 공식 제공하며, Lead급 연봉(Senior 기준 NZD 195k+)이 Tier 1 기준(시간당 NZD 72.80 / 주 40시간 연 NZD 151,424)을 크게 상회합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`40`)**: 오클랜드 본사 중심의 'Office-first(사실상 100% 온사이트)' 근무 문화를 운영합니다. 업무 시간이나 예외적 원격 근무에 일부 유연성이 있을 수 있으나, 리모트 퍼스트나 정기 하이브리드를 기대하기는 어렵습니다.
  - **연차·휴가 (`90`)**: 무제한 유급 연차(Unlimited Paid Annual Leave)와 별도 유급 웰니스 휴가(Wellness Leave)를 제공하며, Southern Cross 건강보험, EAP, 주 양육자 6개월·부 양육자 4주 100% 유급 육아휴직 등 복지가 매우 우수합니다. 다만 빠른 스타트업 문화 특성상 실제 휴가 소진을 위한 개인 경계 설정이 중요합니다.
  - **회사 평점 (`80`)**: Prosple 기준 약 4.4/5.0(약 100건, 인턴·주니어 비중 높음)으로 기술력과 동료 역량 평가는 높으나, Glassdoor·Seek의 정량 종합 평점은 검색 결과에서 직접 확인되지 않았습니다. 커뮤니티(Reddit)·후기에서는 높은 업무 강도와 번아웃 위험, 빠른 성장에 따른 문서화·온보딩 미비, 까다로운 다단계 면접과 잦은 재공고 등이 단점으로 언급되어 보수적으로 80점(약 4.0/5.0 수준)으로 평가했습니다.
  - **커리어 향상 (`92`)**: 뉴질랜드 대표 고성장 딥테크/애그테크 스케일업으로 수백만 대 IoT 목걸이에서 발생하는 일일 수십억 건 이벤트를 처리하는 글로벌 규모 환경입니다. Lead Platform Engineer로서 클라우드 인프라·DX·보안·AI 기반 엔지니어링 방향을 총괄하며, ESOP 지분 보상과 연간 NZD 1,000 자기계발비 및 높은 수준의 동료 엔지니어 그룹을 제공합니다.
  - **기술스택 (`84`)**: Kubernetes/컨테이너, CI/CD, 관측성·보안 가드레일, AI 기반 개발자 경험(DX), 대규모 분산 IoT 이벤트 파이프라인에서 후보자의 K8s·OpenTelemetry·Voltbot(LiteLLM CI/CD 자동화)·Go/Kotlin 백엔드 역량과 강하게 일치합니다. 다만 Halter의 주력 클라우드가 AWS 기반인 반면 후보자의 심화 클라우드 인프라는 GCP 중심(AWS는 Athena 위주)이어서 클라우드 벤더 전환 적응 비용을 반영했습니다.
  - **도메인 (`92`)**: 대규모 IoT 하드웨어 연결 플랫폼(Halter 스마트 칼라)과 내부 플랫폼·DX·관측성·AI 엔지니어링 자동화 도메인이 후보자의 EV 충전기 IoT 연결(csms/csms-gw 10,000대 규모) 및 Voltbot AI DX·OpenTelemetry·WhaTap APM 경력과 직접적으로 겹칩니다. 농업(AgTech) 특화 도메인 차이는 플랫폼 리드 포지션 특성상 영향이 작습니다.
- **`teddy-resume` 최적 어필 포인트**: Voltbot AI DX 플랫폼(LiteLLM CI/CD 코드리뷰·보안 자동화) + OpenTelemetry 8개 서비스 분산 추적/85% 로그 비용 절감 + csms-gw(고동시성 IoT WebSocket 게이트웨이)
- **종합 코멘트**: Halter의 Lead Platform 포지션은 대규모 IoT 연결 안정화, OpenTelemetry 관측성, Voltbot AI DX 구축 경험을 모두 보유한 후보자와 직무·도메인 적합도가 최상위권이며 INZ 인증 고용주 및 NZD 195k+ 급여로 Green List Tier 1 영주권 요건도 확실히 충족합니다. 다만 오클랜드 오피스 중심(사실상 100% 출근) 근무 정책과 빠른 스케일업 특유의 높은 업무 강도는 워라밸·원격 근무 선호도와 상충하므로 사전 감안이 필요합니다.

### #06. [Partly — Senior / Principal Engineer](https://jobs.ashbyhq.com/partly.com/df4e71dc-d727-44c3-92c6-04c4c6ca27c4) (종합 `84.0`점 · `🟢실시간오픈(직행)`)

- **검증 링크**: [https://jobs.ashbyhq.com/partly.com/df4e71dc-d727-44c3-92c6-04c4c6ca27c4](https://jobs.ashbyhq.com/partly.com/df4e71dc-d727-44c3-92c6-04c4c6ca27c4)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 145,000 - NZD 195,000+ (Senior ~NZD 140k-NZD 170k, Principal ~NZD 165k-NZD 200k+ + equity)`
- **비자·이주 메모**: partly.com 채용 안내상 뉴질랜드 INZ 공인 고용주(Accredited Employer)로서 AEWV 비자 스폰서십 및 해외 이주(Relocation) 지원을 공식 명시하고 있습니다. ANZSCO 261313(Software Engineer) 해당 직무이며, VC 투자 스타트업 특성상 보너스·스톡옵션을 제외한 순수 보장 기본급(Base)이 시급 NZD 72.80(주 40시간 연 NZD 151,424 / 주 37.5시간 연 NZD 141,960) 이상인지 계약 단계에서 확인해야 합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`68`)**: 뉴질랜드 오클랜드 및 크라이스트처치 오피스 기반의 하이브리드(Hybrid) 근무를 운영하며, 주력 엔지니어링 허브는 크라이스트처치에 위치해 있습니다. 완전 원격(Remote-first)이나 해외 원격 근무 주간 정책은 확인되지 않아 오피스 출근 병행이 필요합니다.
  - **연차·휴가 (`65`)**: 뉴질랜드 법정 기본 연차 20일(4주) 및 병가 10일 기준이며, 보조 양육자 유급휴가(secondary carer leave)와 전사 글로벌 오프사이트('Season Openers') 등 스타트업 복지를 제공합니다. 다만 25일(5주) 연차나 별도 웰빙·연말 셧다운 유급휴가 제공 여부는 공개 정보상 확인되지 않았습니다.
  - **회사 평점 (`72`)**: 비상장 Series B 스케일업 특성상 Glassdoor·Seek의 공식 수치 평점(/5.0) 표본이 부족하거나 미공개 상태입니다. Welcome to the Jungle·Indeed 등에서는 전직 Rocket Lab 출신 창업진의 높은 엔지니어링 기준과 도전적인 AI 문제 해결 문화가 강점으로 꼽히나, 고성장 스타트업 특유의 빠른 업무 강도가 공존하며 평점 표본 부재를 반영해 보수적으로 평가했습니다.
  - **커리어 향상 (`88`)**: 전직 Rocket Lab 엔지니어들이 설립하고 글로벌 Series B 투자를 유치한 고성장 AI 인프라 스케일업으로 미국·글로벌 시장으로 확장 중입니다. Senior/Principal IC 트랙에서 자동차 부품 파운데이션 모델('Interpreter')과 대규모 B2B API를 설계할 수 있어 기술적 성장성과 글로벌 이력 가치가 높습니다.
  - **기술스택 (`90`)**: 핵심 백엔드 마이크로서비스에 Golang, 인프라에 Kubernetes, 프론트엔드에 TypeScript, AI/ML 파이프라인에 Python을 사용합니다. Teddy의 Go 고동시성 게이트웨이(csms-gw), TypeScript, Kubernetes(GKE), LLM 에이전트·평가 하네스(Voltbot) 실무 경험과 핵심 기술 스택이 크게 겹칩니다(단, ML 파이프라인용 Python 활용 비중은 확인 필요).
  - **도메인 (`88`)**: 자동차 부품·수리 시장을 위한 AI 카탈로그/매칭 인프라 및 B2B SaaS 플랫폼으로, 방대한 비정형·이기종 부품 데이터를 정교하게 매칭하는 것이 핵심입니다. Teddy의 카카오스타일 N:M 외부-내부 상품 카탈로그 매칭 경험과 Voltbot LLM Groundedness 검증·에이전트 플랫폼 구축 경험이 문제 구조와 직접 맞닿아 있습니다.
- **`teddy-resume` 최적 어필 포인트**: Kakao Style N:M External-to-Internal Catalog Product Matching (Kafka/Athena) + Voltbot LLM Groundedness & Evaluation Harness + csms-gw Go High-Concurrency Backend
- **종합 코멘트**: Partly의 핵심 스택(Go·TypeScript·Kubernetes·AI/LLM)과 자동차 부품 카탈로그 매칭 도메인이 Teddy의 카카오스타일 N:M 매칭, Voltbot AI 플랫폼, Go 분산 시스템 경험과 매우 높은 시너지를 냅니다. INZ 공인 고용주(AEWV) 및 해외 이주 지원이 확인되어 Green List Tier 1 유력 후보이나, 하이브리드 근무 및 오퍼 시 스톡옵션 제외 기본급 NZD 151,424/년(NZD 72.80/hr) 이상 확보 여부를 확인해야 합니다.

### #07. [ASB Bank — Senior Software Engineer (Digital Banking / Lend & Protect)](https://www.asb.co.nz/) (종합 `83.5`점 · `미검증(커리어홈)`)

- **검증 링크**: [https://www.asb.co.nz/](https://www.asb.co.nz/)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 140,000–NZD 170,000+ (ASB 시니어 기본급 조사치 NZD 130k–NZD 165k+ 및 디지털 스쿼드 추정 밴드 NZD 145k–NZD 180k+)`
- **비자·이주 메모**: INZ Accredited Employer(AEWV 공인 고용주) 확인 완료 및 ANZSCO 261313(Software Engineer) Green List Tier 1 직군 해당. 시니어 기본급 밴드(NZD 130k–NZD 165k+, 디지털 스쿼드 상단 NZD 170k–NZD 180k+) 특성상 9.5년 경력 기준 주 40시간 NZD 151,424(또는 37.5시간 NZD 141,960) 기준선 충족 가능성이 높으나, 보너스·KiwiSaver 제외 순수 기본급으로 NZD 72.80/hr 이상 명시 협상이 필수입니다. 시니어 기술 인재 대상 비자비·항공·임시숙소 등 이주 패키지는 오퍼 단계에서 케이스별 지원 가능합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`72`)**: 오클랜드 본사(North Wharf) 기반 하이브리드 근무제를 운영하며 재택(WFH)과 스쿼드 협업 출근(통상 주 2~3일 내외 오피스 출근)을 병행합니다. 팀별 유연성은 있으나 뉴질랜드 내 풀 리모트 또는 해외 원격근무(Remote-first) 모델은 아닙니다.
  - **연차·휴가 (`90`)**: 법정 기본 연차 4주(20일)를 입사 기념일 연도 내에 모두 소진하면 추가 5주차 유급휴가(총 25일=5주)를 부여하는 '5th Week' 제도로 잘 알려져 있습니다. 추가로 연 약 NZD 500 상당의 웰빙/혜택 카드, AIA Vitality 및 민간 건강·생명보험 지원, 직원 금융 우대 혜택을 제공합니다.
  - **회사 평점 (`77`)**: Glassdoor·Indeed·Seek 종합 평점 약 3.9~4.0/5.0 (Indeed 급여·복리후생 3.9/5.0). 오클랜드 North Wharf 현대적 오피스, 유연근무, 동료 협업 문화는 긍정적이나, 잦은 조직 개편·관료적 의사결정·레거시 연동 및 '완성도보다 속도' 압박에 대한 아쉬움이 보고됩니다.
  - **커리어 향상 (`78`)**: 뉴질랜드 4대 시중은행(CBA 자회사)이자 디지털 전환에 적극 투자하는 엔터프라이즈 환경으로, 대규모 트래픽·금융 컴플라이언스·안정성 경력을 쌓기에 좋습니다. 다만 은행권 특유의 거버넌스·레거시 코어 뱅킹 연동 및 잦은 조직 개편 보고가 있어 글로벌 순수 테크기업 대비 개발 속도나 Staff급 기술 자율성은 다소 제한적입니다.
  - **기술스택 (`78`)**: 디지털 뱅킹·모바일 백엔드에서 Java와 Kotlin 마이크로서비스 및 React/TypeScript 프론트엔드를 적극 사용해 테디의 주력 스택과 직접 겹칩니다. 다만 엔터프라이즈·레거시 영역의 .NET(C#) 혼용과 Azure/AWS 중심 클라우드 환경(테디의 주력인 GCP·Go 대비 차이)은 스쿼드 배정에 따라 일부 학습/적응이 필요합니다.
  - **도메인 (`88`)**: Digital Banking 및 Lend & Protect(여신·금융사기/고객보호) 도메인으로, VoltUp에서 직접 설계한 멀티 PG 결제·원장 분리·정합성(DB 락·재처리 배치)·포인트 월렛(Hold-Confirm-Release) 핀테크/결제 트랙레코드와 85~90% 수준으로 강하게 연결됩니다. 여신 심사·뱅킹 규제 도메인 특화 경험만 보강하면 즉시 투입 가능합니다.
- **`teddy-resume` 최적 어필 포인트**: VoltUp 멀티 PG 결제 플랫폼(DB AUTHORIZED 락 기반 중복결제 방지, DLQ/대사 배치, 원장 분리) 및 Point Wallet(Hold-Confirm-Release 정합성) + Kotlin/Java 마이크로서비스 및 React/TypeScript 풀스택 역량 강조
- **종합 코멘트**: ASB Bank는 INZ 공인 고용주 지위와 5주 유급휴가·금융 도메인 적합성(결제·원장 정합성 경험)을 갖춘 안정적인 Tier 1 영주권 스폰서 후보이며, 9.5년 차 시니어 기본급 협상 시 시급 NZD 72.80 이상 기준도 충족 가능성이 높습니다. 다만 Java·Kotlin·React 중심 디지털 스쿼드 포지션인지(.NET·Azure 비중 확인 필요)와 오클랜드 하이브리드 출근 및 은행권 관료주의 문화를 감안해 지원·협상하는 전략이 적합합니다.

### #08. [Sharesies — Staff Engineer](https://www.sharesies.nz/careers) (종합 `83.4`점 · `⏸현재공고0건`)

- **검증 링크**: [https://www.sharesies.nz/careers](https://www.sharesies.nz/careers)
- **근무지**: Wellington / Auckland / Remote (New Zealand)
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 160,000–NZD 200,000+`
- **비자·이주 메모**: Sharesies는 NZ 중견 핀테크 규모상 INZ AEWV 인증 기업일 가능성이 높으나 공개 채용 공고상 'NZ 합법 취업권 보유자' 조건이 흔히 붙으므로, Staff+ 핵심 직무 대상 해외 스폰서십 및 이주 지원 여부는 P&X 팀에 직접 확인 필요.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`84`)**: 웰링턴·오클랜드 오피스 기반의 유연 근무('work the way you like', 유연 출퇴근 및 하이브리드/원격 조율 가능) 문화를 표방하나, 해외 원격 주수 제공 등 완전한 Remote-first 여부는 확인되지 않음.
  - **연차·휴가 (`68`)**: NZ 법정 연차 20일(4주) 및 병가 10일 기반에 Living Wage 인증·Workride(자전거 세전 급여 공제)·금융 웰빙 복지 제공이 확인되나, 25일 이상 추가 유급휴가(웰빙데이/연말 셧다운 등) 여부는 공개 채용 정보상 미확인.
  - **회사 평점 (`78`)**: Glassdoor·Seek 정확한 별점 수치는 로그인 제한으로 직접 조회되지 않았으나, Indeed 리뷰 및 공개 조직 정보상 높은 신뢰와 자율성, Living Wage·B Corp 인증, 우수한 성별 임금 격차 지표 등 긍정적 엔지니어링 문화가 확인되어 보수적으로 산정.
  - **커리어 향상 (`87`)**: 뉴질랜드 대표 리테일 핀테크(WealthTech) 스케일업으로 공식 Staff+/Principal IC 트랙을 운영하며, 글로벌 주식·KiwiSaver 등 대규모 금융 트랜잭션 아키텍처와 팀 간 기술 전략을 리드할 수 있어 커리어 성장성이 높음.
  - **기술스택 (`72`)**: 프론트엔드 TypeScript/React 및 분산 시스템 아키텍처 역량은 직접 겹치나, 백엔드 주력 스택이 Python과 일부 C# 중심이라 후보자의 핵심 주력인 Kotlin/Java(Spring Boot)·Go와는 직접 중첩이 낮아 폴리글롯 전환 적응이 필요함.
  - **도메인 (`90`)**: 리테일 투자·자산관리(WealthTech) 및 금융 인프라·원장·규제기술(RegTech) 도메인으로, VoltUp 멀티 PG 결제 플랫폼의 원장 분리·이중청구 방지 락·대사 배치 및 Point Wallet(Hold-Confirm-Release) 경험과 강하게 맞닿음.
- **`teddy-resume` 최적 어필 포인트**: Multi-PG Billing Platform (Ledger Separation, AUTHORIZED Ownership Lock, DLQ/Reconciliation) + Point Wallet (Hold-Confirm-Release) + React/TypeScript APM & Dynamic Pricing Systems
- **종합 코멘트**: 뉴질랜드 대표 핀테크 기업으로서 결제·원장 분리·대사 시스템 및 TypeScript/React 기반의 Staff 엔지니어 도메인 적합성과 Green List Tier 1 연봉 기준(NZD 72.80/hr 이상)을 모두 무난히 충족합니다. 다만 주력 백엔드가 Kotlin/Go가 아닌 Python·C# 중심인 점과 일반 공고의 현지 취업권(Work Rights) 요구 조건은 오프쇼어 지원 시 인사팀(P&X)을 통해 AEWV 비자 스폰서십 가능 여부를 사전 확인해야 합니다.

### #09. [Trade Me — Senior Full Stack Developer / Engineer (Platforms)](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/301?c=trademe) (종합 `83.0`점 · `🟢실시간오픈(직행)`)

- **검증 링크**: [https://trademe.csod.com/ux/ats/careersite/1/home/requisition/301?c=trademe](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/301?c=trademe)
- **근무지**: Auckland / Wellington, New Zealand (Hybrid)
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 145,000 – NZD 175,000+ (Senior Full Stack / Platforms 기준, 스톡옵션 없이 기본급+KiwiSaver 중심)`
- **비자·이주 메모**: 뉴질랜드 대형 테크 기업으로 INZ AEWV 공인 고용주(Accredited Employer) 자격 보유 가능성이 높으나 INZ 공개 등록부 직접 일치는 미확인. Senior 밴드(NZD 145k~NZD 175k+) 중 상단(NZD 151,424+/yr @ 40h 또는 NZD 141,960+/yr @ 37.5h) 조건 충족 시 Green List Tier 1(261313) 요건 부합. 오프쇼어 지원자 리로케이션 지원 여부는 공고별 확인 필요.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`80`)**: 주 2일 오피스 앵커 데이(월요일 전사 출근 + 팀별 지정 1일)와 주 3일 재택을 병행하는 구조화된 하이브리드 근무제 운영.
  - **연차·휴가 (`70`)**: NZ 법정 기본 연차 4주(20일) 및 법정 공휴일 제공이 확인되며, 유급 육아휴직 확대 및 정신·신체 웰빙 지원 제도를 운영함. 5주(25일) 추가 연차나 별도 셧다운 휴가 여부는 공식 자료에서 미확인.
  - **회사 평점 (`88`)**: Indeed 기준 약 4.4/5.0 수준의 높은 평가를 유지하고 있으나, Glassdoor 및 Seek NZ의 최신 개별 평점은 검색 결과에서 직접 확인되지 않아 보수적으로 반영함(Seek NZ는 자체 기업 리뷰 DB 비중이 낮음).
  - **커리어 향상 (`84`)**: 뉴질랜드 대표 마켓플레이스 Trade Me의 Platforms 스쿼드로 사내 개발자 도구·검색/카탈로그 인프라·신뢰성 기반을 담당해 NZ 내 기술 브랜드와 플랫폼 아키텍처 영향력이 큼. 다만 글로벌 빅테크(Atlassian/Canva 등) 대비 내수 시장 중심 규모임.
  - **기술스택 (`68`)**: GCP, Kafka, SQL, Elasticsearch/OpenSearch 및 프론트엔드 TypeScript/React·Angular 영역은 높은 교집합을 보이나, 핵심 백엔드 스택이 C#/.NET 중심이어서 주력 언어인 Kotlin/Java/Go/Spring Boot와 직접 일치하지 않는 점을 감점 반영함.
  - **도메인 (`91`)**: 마켓플레이스 검색·카탈로그 인프라(Kakao Style N:M 상품 매칭·피드 파이프라인, Storelink 검색 랭킹 분석)와 사내 개발자 플랫폼·관측성(WhaTap APM, VoltUp OpenTelemetry·Voltbot) 경력이 직무 목적과 정확히 일치함.
- **`teddy-resume` 최적 어필 포인트**: Kakao Style N:M 카탈로그·Kafka 파이프라인 + WhaTap/VoltUp OpenTelemetry·내부 개발자 플랫폼(Voltbot) 구축 경험
- **종합 코멘트**: Trade Me의 마켓플레이스 검색·카탈로그 인프라와 사내 플랫폼 도구 구축 역할은 카카오스타일·와탭랩스·볼트업 경력과 도메인·플랫폼 역량 면에서 최상급으로 맞물립니다. 다만 주 백엔드가 C#/.NET 기반이므로 지원 시 GCP·Kafka·TypeScript·대규모 플랫폼 엔지니어링 강점을 전면에 내세우고 연봉 밴드 상단(NZD 151.5k+ @ 40h) 협상이 필요합니다.

### #10. [Xero — Senior Engineer - Product & Tech: Operations](https://jobs.ashbyhq.com/xero) (종합 `82.8`점 · `🔵ATS보드확인(해당직무마감)`)

- **검증 링크**: [https://jobs.ashbyhq.com/xero](https://jobs.ashbyhq.com/xero)
- **근무지**: Auckland / New Zealand (Hybrid)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 130,000 - NZD 165,000 base (Total Comp 평균 약 NZD 155,000 - NZD 165,000, Senior 상위 밴드 최대 NZD 180,000+ 포함)`
- **비자·이주 메모**: Xero는 INZ 인증 고용주(AEWV Accredited Employer)이며 해외 인재 비자 스폰서십 지원 이력이 확인됨. 직무는 Software Engineer(ANZSCO 261313)에 해당하나, Levels.fyi/Indeed 기준 Senior 기본급 밴드가 NZD 130k~NZD 165k(주식·보너스 제외)이므로 주 40시간 기준 Tier 1(NZD 151,424) 또는 37.5시간 기준(NZD 141,960) 충족 여부를 오퍼 단계에서 명확히 확인·협상해야 함.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`80`)**: Auckland 하이브리드 포지션이나 Xero의 'Flexible by Design' 정책에 따라 일률적 출근 강제 대신 팀 합의로 재택·원격·오피스 출근을 유연하게 조율함(주 1~3일 수준 하이브리드). 다만 완전 원격(Remote-first) 포지션은 아니므로 오클랜드 기반 출근 조율이 필요함.
  - **연차·휴가 (`96`)**: 법정 연차 20일 이상 외에 연말 셧다운 유급휴가(Holiday Leave) 3일, 자유 사용 Xtra Leave 5일, 연간 웰빙 휴가(Wellbeing Leave) 10일, 자원봉사 휴가 1일 및 Lifestyle Leave(추가 휴가 구매) 제공으로 총 유급 휴식 일수가 매우 우수함.
  - **회사 평점 (`79`)**: Glassdoor 종합 평점은 지역·시기에 따라 약 3.8~4.2/5.0 수준이며, Seek 및 NZ 로컬 리뷰에서는 유연근무·복지·동료 수준·커리어 브랜드가 높게 평가되는 반면 최근 스타트업 문화에서 체계적 대기업·성과지표 중심 문화로 전환되며 회의·사일로 증가에 대한 아쉬움도 공존함.
  - **커리어 향상 (`86`)**: 뉴질랜드 대표 글로벌 SaaS 기업(Product & Tech 약 2,000명 규모)으로 NZ 내 이력서 브랜드 가치가 매우 높고, Staff/Principal 트랙 및 엔지니어링 조직 전체 대상 AI·자동화 플랫폼 설계 경험을 쌓을 수 있음. 다만 고객 대면 핵심 제품이 아닌 사내 P&T Operations 조직이며 최근 대기업화·관료화 지적도 존재.
  - **기술스택 (`82`)**: 해당 Operations 팀은 Python, TypeScript 기반 풀스택 개발과 프로덕션 AI/LLM 에이전트·자동화 워크플로우(Jira/Confluence/Workday/데이터 웨어하우스 연동)를 중점 활용함. 후보자의 TypeScript/React 및 Voltbot LLM 에이전트·자동화 역량은 강점이나, 주력 백엔드인 Kotlin/Java/Go·GCP와 달리 Xero 이 팀은 Python/TS 및 광역 플랫폼의 AWS/.NET 비중이 높아 일부 스택 전환이 필요함.
  - **도메인 (`92`)**: 2,000명 규모 엔지니어링 조직의 운영 자동화·의존성/로드맵·예측 인텔리전스 및 사내 AI 워크플로우를 구축하는 역할로, 후보자의 Voltbot 사내 AI 에이전트 플랫폼·CI/CD 자동화·관측성/DX 엔지니어링 이력과 직접 부합함.
- **`teddy-resume` 최적 어필 포인트**: Voltbot 사내 멀티 에이전트 플랫폼(Gemini Function Calling, LLM Groundedness 87.7%→100%, 토큰 비용 46% 절감) + LiteLLM CI/CD 자동화 + WhaTap Labs/VoltUp 운영 자동화 및 관측성(로그 85% 절감)
- **종합 코멘트**: 후보자의 Voltbot 사내 AI 에이전트 플랫폼 및 운영·DX 자동화 경험이 Xero Global P&T Operations 직무와 매우 잘 맞물리며, 복지·휴가 및 오클랜드 기술 브랜드 가치도 최상위권입니다. 다만 Green List Tier 1은 보너스·주식을 제외한 기본급 기준(주 40시간 NZD 151,424 / 37.5시간 NZD 141,960 이상)이므로 오퍼 협상 시 기본급 상단(NZD 152k+) 확보와 Python/TypeScript 중심 스택 어필이 핵심입니다.

### #11. [Halter — Senior Software Engineer - Data Platforms](https://jobs.ashbyhq.com/halter/816a3d75-bb2c-4ee9-977d-92b69f871fed) (종합 `82.6`점 · `🟢실시간오픈(직행)`)

- **검증 링크**: [https://jobs.ashbyhq.com/halter/816a3d75-bb2c-4ee9-977d-92b69f871fed](https://jobs.ashbyhq.com/halter/816a3d75-bb2c-4ee9-977d-92b69f871fed)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313 (Software Engineer)`)
- **예상 기본급**: `NZD 150,000 - NZD 180,000+ (공고상 비공개, 오클랜드 시니어 데이터 플랫폼 시장가 기준)`
- **비자·이주 메모**: INZ 인증 고용주(Accredited Employer)로 확인되며, 해외 인재 대상 워크비자(AEWV) 스폰서십과 이주(Relocation) 지원을 공식 제공합니다. 공고에 연봉 수치가 명시되어 있지 않으므로 오퍼 단계에서 Green List Tier 1 최소 기준(주 40시간 기준 연 NZD 151,424 / 시급 NZD 72.80 이상) 충족 여부를 반드시 확정해야 합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`45`)**: 오클랜드 CBD 본사 중심의 'Office-First' 근무 철학을 채택하고 있어, 재택·리모트 중심보다는 대면 협업을 기본으로 합니다. 출퇴근 시간 자율성 등 일정 조율 유연성은 있으나, NZ 내 풀 리모트나 주 1~2일 출근 하이브리드를 기대하기는 어렵습니다.
  - **연차·휴가 (`90`)**: 무제한 유급 연차(Unlimited Paid Annual Leave)와 별도의 유급 웰니스 휴가(Wellness Leave)를 운영하며, 주 양육자 6개월/부 양육자 4주 유급 육아휴직, Southern Cross 건강보험, 연 NZD 1,000 자기계발비를 제공합니다. 다만 고강도 성과 문화 특성상 무제한 연차의 실질적 사용 분위기는 입사 전 확인이 필요합니다.
  - **회사 평점 (`86`)**: Prosple 평점 4.4/5.0 수준이며 Glassdoor·SEEK·Reddit에서도 높은 인재 밀도, 미션, 오피스 복지(바리스타 커피·간식·반려동물 동반), ESOP 보상에 대한 평가가 긍정적입니다. 반면 '일반적인 9-to-5가 아니다'라는 언급처럼 업무 강도와 속도가 높고 면접 과정이 까다롭다는 점이 단점으로 꼽힙니다(Glassdoor 정확한 평균 점수는 검색 결과 미표기).
  - **커리어 향상 (`88`)**: 뉴질랜드 대표 고성장 딥테크·애그테크 스케일업으로 미국·호주 등 글로벌 확장을 진행 중이며, 하루 수억~수십억 건의 IoT 텔레메트리 데이터를 처리하는 대규모 플랫폼 오너십을 가질 수 있습니다. 높은 기술적 기준과 AI 개발 도구(Claude Code/Codex) 적극 활용 문화, ESOP 지분 보상 등 커리어 임팩트가 큽니다.
  - **기술스택 (`76`)**: 후보자가 카카오스타일에서 경험한 AWS Athena 기반 카탈로그 데이터 파이프라인 및 대용량 스트리밍(Kafka/GCP Pub/Sub·BigQuery) 역량과 직접 맞닿아 있으며, AI 개발 도구 활용 문화도 Voltbot 경험과 잘 맞습니다. 다만 본 포지션은 Kotlin/Go 애플리케이션 백엔드보다 AWS Glue·dbt·Airflow·Kinesis·Parquet 레이크하우스 최적화 비중이 높아 일부 데이터 엔지니어링 도구 숙련도 보완이 필요합니다.
  - **도메인 (`90`)**: 스마트 목걸이(IoT 하드웨어)에서 발생하는 대규모 실시간 텔레메트리를 수집·처리하는 Connected IoT·애그테크 도메인으로, 후보자가 VoltUp에서 약 1만 대의 전기차 충전기 통신(CSMS/OCPP)과 대규모 연결 폭주(csms-gw)를 다룬 IoT 하드웨어 연계 경험과 구조적으로 매우 유사합니다.
- **`teddy-resume` 최적 어필 포인트**: Kakao Style AWS Athena·Kafka 대용량 데이터 파이프라인 + VoltUp 1만 대 IoT 충전기(csms-gw) 실시간 텔레메트리 처리 및 Cloud Logging 85% 절감(FinOps) 경험
- **종합 코멘트**: 대규모 IoT 하드웨어 텔레메트리(VoltUp)와 AWS Athena 기반 데이터 파이프라인(카카오스타일) 경험을 동시에 어필할 수 있고, INZ 인증 고용주로서 비자·리로케이션 지원과 그린리스트 Tier 1 충족 가능성이 높은 유망 포지션입니다. 다만 오클랜드 본사 Office-First 근무 형태와 빠른 스타트업 업무 강도, 그리고 dbt·Airflow·Glue 중심의 데이터 레이크하우스 비중을 감안해 지원 전략을 맞추는 것이 좋습니다.

### #12. [Air New Zealand — Principal Platform Engineer](https://careers.airnewzealand.co.nz/jobs) (종합 `81.1`점 · `🔵채용포털확인`)

- **검증 링크**: [https://careers.airnewzealand.co.nz/jobs](https://careers.airnewzealand.co.nz/jobs)
- **근무지**: Auckland CBD, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 유력 (ANZSCO `261313 (Software Engineer)`)
- **예상 기본급**: `NZD 160,000 - NZD 210,000+`
- **비자·이주 메모**: Air New Zealand와 같은 뉴질랜드 대표 대형 상장사는 통상 INZ Accredited Employer(AEWV 인가 고용주) 지위를 보유하며, Principal Platform Engineer(ANZSCO 261313) 예상 연봉(NZD 160k~NZD 210k+ NZD)은 Green List Tier 1 기준(NZD 72.80/hr, 연 NZD 151,424 @ 40h)을 크게 상회해 Straight to Residence 경로에 적합합니다. 다만 공고별 해외 직접 스폰서십 및 이주비 지원 여부는 채용 시점의 현지 수급 상황에 따라 달라 지원 전 확인이 필요합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`66`)**: 오클랜드 코퍼레이트/디지털 조직 기준 주 3일 사무실 출근 + 주 2일 재택의 표준 하이브리드 근무를 운영하며, 코어타임 기반 유연 출퇴근(7am~6pm)을 지원합니다. 풀 리모트가 아니므로 오클랜드 거주 및 대면 협업이 요구됩니다.
  - **연차·휴가 (`68`)**: 뉴질랜드 법정 기준 연차 4주(20일)와 병가·육아휴직, 장기근속 안식년/무급휴가 옵션을 제공하며 추가 유급 휴가일(5주 등)은 확인되지 않았습니다. 대신 본인 및 가족 대상 임직원 항공권 대폭 할인 및 파트너 항공사 스탠바이 탑승 혜택이 매우 강력합니다.
  - **회사 평점 (`80`)**: Indeed 및 기업 리뷰 집계 기준 약 4.0~4.2/5.0 수준입니다(디지털/IT 엔지니어링 단독 평점 표본은 제한적). 키위 특유의 실용적·안정적 문화와 파격적인 항공 혜택이 강점이나, 대형 국적 항공사 특성상 조직 위계·관료주의와 항공 경기 변동에 따른 비용 절감·구조조정 사이클이 단점으로 언급됩니다.
  - **커리어 향상 (`84`)**: 뉴질랜드 대표 플래그십 기업의 Principal 레벨로, 전사 플랫폼 서비스 아키텍처·엔지니어링 표준·CI/CD 및 기술 전략을 주도할 수 있어 ANZ 시장 내 Staff/Principal 레퍼런스로 가치가 높습니다. 다만 빅테크·클라우드 네이티브 SaaS 대비 전통 대형 항공사 특유의 규제·거버넌스 및 조직 의사결정 속도는 감안해야 합니다.
  - **기술스택 (`78`)**: Air NZ 플랫폼/DevOps 팀은 AWS·Azure 멀티클라우드, Kubernetes(EKS/AKS), Terraform, GitHub Actions/GitLab CI/Azure DevOps, Datadog/New Relic/Splunk 및 Go/Python 자동화를 주로 사용합니다. 테디의 GKE·Istio·ArgoCD·Docker·Go·OpenTelemetry·CI/CD 자동화 경험과 핵심 역량이 잘 겹치나, GCP 중심 경력(AWS Athena 포함) 대비 AWS/Azure 및 엔터프라이즈 Terraform 깊이는 면접에서 보강할 필요가 있습니다.
  - **도메인 (`86`)**: 항공 비즈니스 도메인은 신규 영역이지만, 직무 본질은 전사 플랫폼 엔지니어링·DevOps 표준·관측성(Observability) 및 아키텍처 거버넌스입니다. 테디의 8개 마이크로서비스 OpenTelemetry 추적 표준화(로그 비용 85% 절감), WhaTap APM/K8s 모니터링, 무중단 DB 백필 플랫폼, 사내 AI 진단 플랫폼(Voltbot) 구축 이력과 정면으로 일치합니다.
- **`teddy-resume` 최적 어필 포인트**: Cross-Service OpenTelemetry Observability Standardization (85% Cloud Logging FinOps Cut) + WhaTap APM/K8s Platform + Zero-Downtime Backfill & LiteLLM CI/CD Automation
- **종합 코멘트**: 뉴질랜드 대표 항공사(Air NZ)의 Principal Platform Engineer 포지션으로, 예상 연봉(NZD 160k~NZD 210k+)과 직무 코드(261313) 모두 Green List Tier 1 영주권 기준을 여유 있게 충족합니다. 테디의 OpenTelemetry 멀티서비스 관측성 표준화·FinOps 절감 및 K8s/CI/CD 아키텍처 역량과 궁합이 매우 좋으나, 주 3일 오클랜드 출근 하이브리드와 AWS/Azure 중심 클라우드·대기업 문화는 감안해야 합니다.

### #13. [Vector Limited — Full Stack Lead / Senior Full-Stack Engineering Leader](https://www.vector.co.nz/careers) (종합 `80.8`점 · `미검증(커리어홈)`)

- **검증 링크**: [https://www.vector.co.nz/careers](https://www.vector.co.nz/careers)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 150,000 - NZD 185,000+ (Auckland Lead / Engineering Leader)`
- **비자·이주 메모**: Vector Limited는 INZ Accredited Employer(AEWV 인증 고용주)로 확인되며, Lead급 연봉이 Tier 1 기준(NZD 72.80/hr = 연 NZD 151,424 @ 40h)을 충족할 가능성이 높습니다. 다만 내수 에너지 유틸리티 기업 특성상 공고별 해외 리로케이션 지원 및 비자 스폰서십 허용 여부는 지원 전 JD 확인이 필요합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`70`)**: 오클랜드 Newmarket 오피스 기반 하이브리드 근무 및 유연출퇴근제(Flexitime)를 공식 지원하지만, 완전 원격(Remote-first)이나 해외 원격 근무 정책은 확인되지 않아 주 2~3일 수준의 표준 하이브리드로 평가됩니다.
  - **연차·휴가 (`68`)**: 뉴질랜드 법정 연차(4주/20일) 외에 경쟁력 있는 유급 휴가, 웰빙 지원금 및 건강보험 등 복지를 제공하나, 공개 자료상 5주(25일) 연차나 연말 셧다운 휴무 여부는 명시적으로 확인되지 않았습니다.
  - **회사 평점 (`82`)**: Indeed 등 현지·글로벌 리뷰 평점은 약 4.2~4.3/5.0 수준으로 워라밸·포용성·지원적인 매니지먼트 평가가 긍정적이나, 지역 인프라 공기업 특성상 표본 수는 적은 편이며 업무 강도 및 내부 승진 속도는 약 3.8/5.0으로 보통 수준입니다.
  - **커리어 향상 (`78`)**: 뉴질랜드 최대 전력·가스 배전 공기업(NZX 상장)의 Vector31 에너지 전환 및 스마트그리드 핵심 포지션으로, 풀스택 아키텍처 오너십과 팀 멘토링을 겸비한 리더십 트랙입니다. 다만 글로벌 빅테크/SaaS 스케일보다는 NZ 내수 에너지 인프라 및 AWS 기반 디지털 플랫폼(VTS/Diverge) 중심의 안정적 커리어 성장 성격이 강합니다.
  - **기술스택 (`74`)**: 프론트엔드 TypeScript/React 및 클라우드 네이티브 API·이벤트 기반 아키텍처는 후보자 강점과 잘 맞으나, Vector 디지털 플랫폼(VTS/Diverge)의 메인 클라우드·백엔드가 GCP/Kotlin/Go가 아닌 AWS 서버리스(Node.js/TypeScript) 중심인 점에서 일부 스택 전환이 필요합니다.
  - **도메인 (`91`)**: 전력망·스마트그리드·에너지 전환(Vector31) 도메인으로, 후보자의 LG유플러스 VoltUp EV 충전기 ~10,000대 CSMS 및 OCPP 1.6/2.1 대규모 실시간 연결·결제·관제 도메인 경험과 직접적인 CleanTech/Energy 시너지가 매우 높습니다.
- **`teddy-resume` 최적 어필 포인트**: csms-gw Go WebSocket Gateway & EV CSMS (10,000대 충전기 스마트그리드·IoT 통신 아키텍처, 재접속 폭주 장애 0건 달성 및 멀티서비스 OpenTelemetry 트레이싱)
- **종합 코멘트**: 에너지·스마트그리드 도메인(91점)과 Green List Tier 1 요건(INZ 인증 고용주 및 NZD 155k+ 예상 연봉) 부합도가 매우 높아 뉴질랜드 영주권 직행 타깃으로 매력적인 시니어/리드 포지션입니다. 다만 백엔드 주력이 GCP/Kotlin·Go 대신 AWS 서버리스/Node.js·TypeScript 생태계이고 오클랜드(Newmarket) 하이브리드 출근이 요구되므로, TS/React 풀스택 및 대규모 에너지 IoT 아키텍처 강점을 전면에 내세워 지원하는 전략이 적합합니다.

### #14. [Air New Zealand Digital — Senior Software Engineer (Microservices)](https://careers.airnewzealand.co.nz/jobs) (종합 `80.6`점 · `🔵채용포털확인`)

- **검증 링크**: [https://careers.airnewzealand.co.nz/jobs](https://careers.airnewzealand.co.nz/jobs)
- **근무지**: Auckland, New Zealand (Hybrid)
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 145,000 - NZD 170,000+ (base, Auckland Senior band)`
- **비자·이주 메모**: Air New Zealand는 INZ Accredited Employer(AEWV 스폰서 가능)로 확인되며, Software Engineer(ANZSCO 261313) 직군은 Green List Tier 1 대상입니다. 시니어 오퍼 상단(NZD 151.4k~170k+) 협상 시 시급 NZD 72.80 요건을 충족할 가능성이 높으나, 공고상 해외 이주비(relocation) 지원 여부는 명시되지 않았고 현지 인재 검증(Job Check) 절차가 수반될 수 있습니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`65`)**: 오클랜드 오피스 기준 주 3일 출근 + 주 2일 재택(Standard Hybrid) 모델을 운영하며, 스쿼드 협업 및 애자일 세리머니를 위해 정기적인 오피스 출근을 요구합니다.
  - **연차·휴가 (`68`)**: 뉴질랜드 법정 기본 연차 4주(20일)와 병가·육아휴직·봉사휴가를 제공하며, 급여 공제로 최대 4주까지 추가 휴가를 구매할 수 있는 FlexiLeave와 장기근속 휴가(10년 차 10일), 대폭 할인/스탠바이 직원 항공권 혜택이 강점입니다(무상 추가 연차는 미확인).
  - **회사 평점 (`84`)**: Glassdoor 및 Indeed 기준 전체 평점 4.1~4.2/5.0 수준으로 양호합니다. 직원 항공 복지, 협업 문화, 브랜드 자부심이 긍정적으로 평가되나 대기업 특유의 관료주의와 항공업 경기 변동성·레거시 혼재가 단점으로 언급됩니다.
  - **커리어 향상 (`82`)**: 뉴질랜드 대표 국영 항공사의 디지털 전환 핵심 조직으로, 대규모 승객·운항 트래픽 기반의 미션 크리티컬 마이크로서비스 및 AI 네이티브 개발 워크플로우 경험을 쌓을 수 있어 현지 커리어 브랜드 가치가 높습니다. 다만 빅테크/글로벌 SaaS 대비 대기업 관료주의 및 레거시 시스템 혼재 가능성이 있습니다.
  - **기술스택 (`90`)**: 공고 핵심 스택인 Java, Spring Boot, Kafka, REST API, 분산 마이크로서비스 및 AI 네이티브 워크플로우가 후보자의 주력 백엔드(Java/Kotlin·Spring Boot·Kafka) 및 Voltbot AI 에이전트 구축 이력과 매우 높게 일치합니다. 주 클라우드가 GCP 중심이었던 점 대비 AWS 실무 깊이에만 약간의 전환 적응이 필요합니다.
  - **도메인 (`70`)**: 항공·여행(Aviation Digital) 도메인 자체는 후보자의 직접 경력(EV 충전·결제·이커머스·옵저버빌리티)과는 다른 산업군입니다. 다만 예약·발권·실시간 운항 장애(Disruption) 대응 등 고가용성 이벤트 기반 트랜잭션 및 가격/결제 연동 성격이 있어 기능적 인접성은 확보됩니다.
- **`teddy-resume` 최적 어필 포인트**: VoltUp Spring Boot 마이크로서비스 분리(voltup-order) 및 다중 결제 원장/재처리 아키텍처 + Kakao Style Kafka 기반 가격·카탈로그 파이프라인 + Voltbot AI 네이티브 워크플로우
- **종합 코멘트**: Java·Spring Boot·Kafka 기반 마이크로서비스와 AI 네이티브 워크플로우가 후보자의 핵심 강점과 정확히 일치하며, INZ 공인 고용주(AEWV) 및 Green List Tier 1(261313) 요건 충족 가능성도 높습니다. 다만 주 3일 출근 하이브리드와 기본 4주 연차(항공 혜택 및 유상 휴가 구매 별도)는 평이한 수준이므로 오퍼 시 주 40시간 기준 연봉 NZD 151,424 이상 확보 여부가 핵심입니다.

### #15. [Halter — Senior Software Engineer - Product & Engineering / Go-to-Market](https://jobs.ashbyhq.com/halter/47506f11-a952-4b34-9672-75195b50566c) (종합 `80.4`점 · `🟢실시간오픈(직행)`)

- **검증 링크**: [https://jobs.ashbyhq.com/halter/47506f11-a952-4b34-9672-75195b50566c](https://jobs.ashbyhq.com/halter/47506f11-a952-4b34-9672-75195b50566c)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 150,000 - NZD 200,000+ (plus ESOP)`
- **비자·이주 메모**: Relocate.me/WeAreDistributed 등 비자·이주 친화 채널에 등재된 뉴질랜드 시니어 포지션이며, Series E 유니콘으로서 전문 시니어 글로벌 인재 대상 AEWV 스폰서십을 지원하는 것으로 파악됨(INZ 공식 인가 명부 직접 대조는 미수행하여 ACCREDITED_LIKELY로 분류). 연봉 NZD 150k~NZD 200k+ 수준으로 Tier 1 기준(NZD 72.80/hr = 주 40시간 기준 NZD 151,424) 충족 가능성이 높음.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`45`)**: 오클랜드 본사 중심의 철저한 '오피스 퍼스트(Office-first)' 대면 협업 문화를 운영하며, 하드웨어-소프트웨어 통합 속도 제고를 위해 주 4~5일 출근 기반에 개인·가족 사정에 따른 탄력 근무/예외적 원격만 허용하는 편임.
  - **연차·휴가 (`88`)**: 무제한 유급 연차(Unlimited paid annual leave)와 별도 웰니스 휴가(Wellness leave), 1차 양육자 6개월 유급 육아휴직(2차 4주), 연간 자기계발비 NZD 1,000 및 건강보험·ESOP 등 복지가 우수하나, 고성장 스케일업 특성상 실제 휴식 사용에는 자기 주도적 조율이 필요함.
  - **회사 평점 (`78`)**: 검색된 공개 자료에서 Glassdoor/Seek의 5점 만점 수치 평점은 직접 확인되지 않았으나, Prosple 기준 문화 평점 9.3~9.4/10으로 매우 높고 Seek·Reddit 커뮤니티에서도 높은 연봉과 우수한 동료·최신 기술 스택이 호평받음. 반면 고성장 스타트업 특유의 빠른 업무 강도와 워라밸 유지의 어려움(burnout 우려)이 단점으로 언급됨.
  - **커리어 향상 (`90`)**: Series E 멀티빌리언 밸류에이션을 달성한 뉴질랜드 대표 애그테크(AgTech) 유니콘(Founders Fund·Bessemer·Blackbird 투자)으로, 호주·미국 시장 확장 및 위성 통신(One NZ/Starlink) 등 글로벌 스케일업 경험과 이력서 브랜드 가치가 매우 높음.
  - **기술스택 (`82`)**: React/TypeScript 기반 풀스택 제품 개발, GraphQL/REST 기반 확장 가능한 백엔드 API, 사내 툴링 및 AI 모니터링 에이전트 구축 경험과 직접 맞닿아 있으나, 클라우드 인프라는 GCP 대신 AWS 비중이 높고 본 포지션의 구체적인 백엔드 주력 언어(폴리글랏)가 공고에 명시되지 않아 일부 불확실성이 존재함.
  - **도메인 (`76`)**: Halter는 태양광 GPS 스마트 목걸이 기반의 정밀 농업(AgTech)·IoT 하드웨어-클라우드 플랫폼 기업으로, 후보자의 EV 충전기 1만 대 IoT 연결·CSMS 도메인과 하드웨어-소프트웨어 결합 맥락은 유사하나 본 포지션은 직접적인 IoT 펌웨어가 아닌 고객·GTM(Go-to-Market) 제품 및 사내 툴링 중심임.
- **`teddy-resume` 최적 어필 포인트**: Kakao Style Final Pricing GraphQL/Spring Boot + WhaTap React/TypeScript Dashboards + Voltbot Internal Tooling/Agent Automation (plus csms-gw IoT hardware-cloud scale context)
- **종합 코멘트**: 뉴질랜드 대표 유니콘 기업이자 연봉·복지·비자 스폰서십 조건이 Green List Tier 1 기준을 넉넉히 충족하는 매력적인 시니어 포지션입니다. 다만 오클랜드 본사 중심의 오피스 퍼스트(Office-first) 근무 문화와 빠른 스케일업 업무 강도가 예상되므로, 원격근무 유연성 선호도와 워크라이프 밸런스 기준을 함께 고려해야 합니다.

### #16. [Sharesies — Senior Software Engineer](https://www.sharesies.nz/careers) (종합 `80.0`점 · `⏸현재공고0건`)

- **검증 링크**: [https://www.sharesies.nz/careers](https://www.sharesies.nz/careers)
- **근무지**: Wellington / Auckland / Remote (New Zealand)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 140,000–NZD 170,000+ (market est. NZD 130,000–NZD 175,000+)`
- **비자·이주 메모**: ANZSCO 261313(Software Engineer)로 Green List Tier 1 직군에 해당하며, NZ 중후기 핀테크 특성상 시니어 인재 대상 AEWV/이주 지원 가능성이 높으나 INZ 공인 고용주(AEWV) 등록 및 해외 지원자 스폰서 가능 여부는 리크루터 스크리닝에서 확인이 필요합니다. 연봉 밴드(NZD 130k–NZD 175k+)가 Tier 1 하한선(주 40시간 기준 NZD 151,424 / 주 37.5시간 기준 NZD 141,960)에 걸쳐 있어 9.5년 차 경력을 근거로 NZD 152k+ 이상 기본급 협상이 필수입니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`88`)**: Wellington·Auckland 오피스 허브를 두면서도 팀/개인 리듬에 맞춘 뉴질랜드 전역 풀 리모트 및 유연 하이브리드('Work to your rhythms') 근무를 공식 지원합니다. 다만 해외 원격 근무(overseas remote weeks) 정책은 확인되지 않았습니다.
  - **연차·휴가 (`78`)**: NZ 법정 연차(4주=20일)·병가(10일) 외에 유급 웰니스 휴가(wellness leave), 법정 기준 상회 육아휴직, 생명보험 및 Workride(전기)자전거 급여공제 혜택을 제공합니다. 다만 25일 이상 고정 연차나 연말 셧다운 추가 일수는 공개 자료로 확인되지 않았습니다.
  - **회사 평점 (`75`)**: 웹 검색 결과에서 Glassdoor 및 Seek의 구체적인 평점 수치(5점 만점)와 리뷰 수는 공개 색인에서 확인되지 않았습니다. 다만 공인 B Corp 및 Living Wage 고용주로서 투명한 성별 임금 격차 공개, 유연 근무('Work to your rhythms') 등 긍정적 문화 신호가 뚜렷하며 핀테크 업황 변동성은 감안할 필요가 있습니다.
  - **커리어 향상 (`84`)**: NZ·AU 100만+ 유저를 보유한 대표 리테일 핀테크 스케일업으로 NZX/ASX/US 다중 시장 연동 및 RegTech·고트래픽 금융 인프라를 운영합니다. Staff 엔지니어 트랙과 직무 교육·컨퍼런스 지원 예산을 갖추었으나, 글로벌 빅테크 대비로는 ANZ 지역 중심 규모입니다.
  - **기술스택 (`78`)**: 프론트엔드의 TypeScript/React와 Kubernetes·이벤트 기반 마이크로서비스 인프라는 후보자 역량과 잘 맞으며, 외부 채용 분석상 Go/Kotlin 활용 스쿼드도 존재합니다. 다만 본 공고 핵심 키워드에 Python과 C#이 포함되어 있어, 해당 스쿼드가 C#/Python 중심일 경우 주력 JVM/Go 대비 초기 온보딩 갭이 발생할 수 있습니다.
  - **도메인 (`92`)**: 고트래픽 금융 거래, 자산 원장(Ledger), 동적 가격/시장 데이터 처리를 다루는 WealthTech 플랫폼으로, 후보자의 멀티 PG 결제 플랫폼(원장 분리·DB 락 기반 중복결제 방지·대사 배치), 포인트 월렛(Hold-Confirm-Release), 동적 가격 파이프라인(Kakao Style) 경력과 직접 맞닿아 있습니다.
- **`teddy-resume` 최적 어필 포인트**: Multi-PG Billing Platform (DB-backed AUTHORIZED lock, DLQ/reconciliation, ledger separation) + Point Wallet (Hold-Confirm-Release lifecycle) + Dynamic Pricing API (Kakao Style)
- **종합 코멘트**: 핀테크 원장 분리·대규모 트랜잭션 처리 도메인 적합도가 매우 높고 TypeScript/React 및 NZ 내 유연 원격근무 환경도 우수합니다. 다만 공고 키워드상 Python/C# 비중 확인과 함께 Green List Tier 1 기준(NZD 151,424/년@40h) 충족 연봉 협상 및 AEWV 비자 스폰서십 여부를 초기 스크리닝에서 확정해야 합니다.

### #17. [Trade Me — Principal Software Engineer](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/254?c=trademe) (종합 `80.0`점 · `🟢실시간오픈(직행)`)

- **검증 링크**: [https://trademe.csod.com/ux/ats/careersite/1/home/requisition/254?c=trademe](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/254?c=trademe)
- **근무지**: Auckland / Wellington, New Zealand (Hybrid)
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 155,000 - NZD 195,000+ / year (NZ Principal Software Engineer 기준)`
- **비자·이주 메모**: Trade Me는 INZ Accredited Employer(공인 고용주)로 AEWV 비자 스폰이 가능하며, Principal Software Engineer(ANZSCO 261313) 직군은 Green List Tier 1 직종·임금 요건을 충족함. 다만 해외 거주 지원자 대상 리로케이션 지원 여부는 .NET/플랫폼 도메인 적합성과 포지션 긴급도에 따라 달라질 수 있음.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`78`)**: Flexible Hybrid 근무제 운영 중으로 주 2일 오피스 출근(월요일 전사 공통 Anchor Day + 팀별 지정 Anchor Day 1일)이 필수이며, 나머지 ~3일은 재택 유연 근무가 가능함(완전 원격·해외 원격 제도는 아님).
  - **연차·휴가 (`72`)**: NZ 법정 연차 4주(20일) + 병가 10일 기반에 유급 육아휴직 지원 및 웰빙(신체·정신 건강) 리소스, 학습/개발 지원 등 복지 제도를 운영하나, 5주(25일) 기본 연차나 고정 전사 장기 휴무 여부는 공개 채용 정보상 확정되지 않음.
  - **회사 평점 (`80`)**: Glassdoor 및 Indeed 종합 평점 4.0~4.4/5.0 수준으로 워라밸과 협업 문화 평가가 우수함. 다만 Apax Partners 인수 이후 상업적 지표 압박 변화와 오래된 레거시 코드베이스·기술 부채에 대한 내부 개발자 피드백이 일부 존재함.
  - **커리어 향상 (`84`)**: 뉴질랜드 최대 온라인 마켓플레이스(Trade Me)의 Principal IC 트랙으로, 다수 스쿼드 대상 기술 전략·RFC 주도, Team Topologies 기반 Thinnest Viable Platform 구축 및 시니어 엔지니어 멘토링 경험을 쌓을 수 있음. 다만 글로벌 빅테크 대비 내수 중심 트래픽 규모와 1999년 설립 레거시(.NET 모놀리스/기술 부채) 정리 부담이 일부 존재함.
  - **기술스택 (`62`)**: 공고 핵심 키워드가 .NET/C# 기반 아키텍처·플랫폼 엔지니어링이며 Trade Me 핵심 서비스에도 .NET 비중이 커, 주력인 Kotlin/Java/Spring Boot 및 GCP 중심 스택과 직접 교집합이 제한적임. 다만 Trade Me가 고성능 마이크로서비스에 Go(Golang)와 AWS를 병행 활용하고 있어 Teddy의 Go(csms-gw)·TypeScript/React·분산 아키텍처 경험으로 일부 보완 가능함.
  - **도메인 (`88`)**: 뉴질랜드 최대 온라인 마켓플레이스·커머스·결제·플랫폼 영역으로, Kakao Style(지그재그) 동적 프라이싱/N:M 상품 매칭/카탈로그 피드, Storelink 검색 랭킹 분석, VoltUp 멀티 PG 결제·원장 분리 및 플랫폼 관측성 구축 이력과 도메인 적합도가 매우 높음.
- **`teddy-resume` 최적 어필 포인트**: Kakao Style (Zigzag) 대용량 커머스 카탈로그·동적 프라이싱 파이프라인 + VoltUp Go 고동시성 게이트웨이(csms-gw)·멀티 PG 결제 아키텍처·8개 서비스 OpenTelemetry 플랫폼 표준화 경험을 앞세워, .NET 단일 언어 숙련도 대신 마켓플레이스 확장성과 플랫폼 엔지니어링 리드 역량으로 포지셔닝
- **종합 코멘트**: Trade Me는 INZ 공인 고용주이자 Principal 연봉 밴드(NZD 155k–NZD 195k+)가 기준치(NZD 72.80/hr)를 넉넉히 상회해 Green List Tier 1 영주권 경로가 매우 확실하며, 커머스·결제·플랫폼 도메인 일치도 또한 뛰어납니다. 다만 주 2일 오피스 앵커 데이(Auckland/Wellington 하이브리드)와 공고의 .NET/C# 중심 기술 스택이 주력인 Kotlin/Java·GCP 기반 경력과 직접 겹치지 않아 Go 및 아키텍처 리딩 강점을 통한 폴리글랏 설득이 관건입니다.

### #18. [Xero — Senior Platform Engineer / Senior Engineer (Product Platforms)](https://jobs.ashbyhq.com/xero) (종합 `79.6`점 · `🔵ATS보드확인(해당직무마감)`)

- **검증 링크**: [https://jobs.ashbyhq.com/xero](https://jobs.ashbyhq.com/xero)
- **근무지**: Wellington / Auckland, New Zealand (Hybrid or Remote NZ)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 140,000 - NZD 170,000 base/year (Levels.fyi 기준 총보상 평균 ~NZD 155,000 - NZD 165,000+ NZD)`
- **비자·이주 메모**: Xero는 INZ 인증 고용주(AEWV Accredited Employer)이며 시니어·전문 기술직군에 대해 해외 인재 비자 스폰서십을 지원합니다. ANZSCO 261313(Software Engineer) 해당으로 Green List Tier 1 요건(주 40시간 기준 기본급 NZD 151,424 이상 / 37.5시간 기준 NZD 141,960 이상, 보너스·주식 제외)을 충족하려면 기본급 밴드(NZD 140k~NZD 170k) 중상단인 NZD 152,000+ 협상이 중요합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`88`)**: 유연근무 우선(Flexible-first) 정책으로 전사 일괄 의무 출근일 없이 팀 합의에 따라 하이브리드 또는 리모트 우선 근무 가능하며 재택근무 지원금도 제공됨(다만 해외 원격근무 주간 제도는 확인되지 않음).
  - **연차·휴가 (`95`)**: 법정 연차 20일(4주) + 공휴일 11일에 더해 연말 셧다운 휴가 3일, Xtra Leave 약 5일, 별도 웰빙 휴가(Wellbeing Leave) 10일(총 ~28일 휴가 + 10일 웰빙데이), 유급 자원봉사(Community Connect) 및 추가 휴가 구매(Lifestyle Leave) 제도 운영.
  - **회사 평점 (`76`)**: Glassdoor 평점 약 3.5~4.0/5.0 구간(리전·시기에 따라 변동). Seek 및 NZ 커뮤니티에서는 유연근무·오피스 환경·이력서 브랜드 가치를 높게 평가하는 반면, 최근 대기업화·조직 개편에 따른 관료화 및 시장 최상단 대비 다소 보수적인 기본급이 단점으로 언급됨.
  - **커리어 향상 (`87`)**: 뉴질랜드 대표 글로벌 SaaS 기업으로 ANZ 이력서 브랜드 가치("Xero Resume Effect")가 높고 수백만 사용자 규모의 분산 클라우드·Product Platforms 아키텍처 및 Staff/Principal IC 성장 경로가 탄탄함. 다만 스타트업에서 대기업으로 전환하며 프로세스·관료화가 늘었다는 평가는 감안 필요.
  - **기술스택 (`68`)**: 주요 백엔드가 C#/.NET 및 AWS 중심이라 테디의 주력(Kotlin/Java/Spring Boot, Go, GCP)과 언어·클라우드 차이는 있으나, 해당 포지션은 모놀리스 분산 아키텍처·Kubernetes·자동화 테스트·React 중심의 기술 스택 무관(tech-stack agnostic) 성격을 띠어 K8s/Istio/ArgoCD 및 분산 시스템 역량으로 상당 부분 상쇄 가능.
  - **도메인 (`88`)**: 글로벌 회계·청구·결제 SaaS 플랫폼의 'Product Platforms' 팀으로, 테디의 (D) 플랫폼·관측성(WhaTap APM/K8s 대시보드, OpenTelemetry, FinOps, backfill-service, 서비스 분리) 및 (B) 결제·원장 분리 도메인 이력과 높은 시너지를 냄.
- **`teddy-resume` 최적 어필 포인트**: CSMS 내 충전주문 도메인 분리(voltup-order) 및 Go WebSocket 게이트웨이(csms-gw)·무중단 백필(backfill-service) 아키텍처, GKE/Istio/ArgoCD·OpenTelemetry 기반 플랫폼 엔지니어링 + Multi-PG 결제/원장 분리 경험
- **종합 코멘트**: Xero Product Platforms는 모놀리스의 분산 서비스 전환과 Kubernetes 기반 플랫폼 역량을 강하게 요구해 테디의 CSMS 서비스 격리·GKE/Istio·결제/원장 경험과 도메인 궁합이 뛰어나며, 28일 이상의 휴가·웰빙데이와 유연근무·AEWV 비자 스폰서십이 큰 강점입니다. 다만 주력 스택이 C#/.NET·AWS(스택 무관 채용 기조로 완화)이고 NZ 시니어 기본급(NZD 140k~NZD 170k) 하단이 40시간 기준 Green List Tier 1(NZD 151,424)에 걸쳐 있어 오퍼 시 NZD 152k+ 기본급 협상이 필요합니다.

### #19. [Tracksuit — Senior Site Reliability Engineer](https://jobs.ashbyhq.com/tracksuit/77e7957b-fe8d-446f-b1c0-033ebf036dc9) (종합 `79.5`점 · `🟢실시간오픈(직행)`)

- **검증 링크**: [https://jobs.ashbyhq.com/tracksuit/77e7957b-fe8d-446f-b1c0-033ebf036dc9](https://jobs.ashbyhq.com/tracksuit/77e7957b-fe8d-446f-b1c0-033ebf036dc9)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 150,000 – NZD 190,000/yr`
- **비자·이주 메모**: Salary band (NZD 150k–NZD 190k) mostly clears the >= NZD 72.80/hr Green List Tier 1 threshold (NZD 151,424 @ 40h/wk; NZD 141,960 @ 37.5h/wk), except the very bottom (NZD 150k) if on a 40h contract. High-growth NZ tech firm likely holds INZ AEWV accreditation, but verify active INZ Accredited Employer status, offshore relocation support, and ensure the job description & contract align with ANZSCO 261313 (Software Engineer — building golden paths, observability/AI tooling) rather than non-Tier-1 sysadmin codes.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`74`)**: 오클랜드 중심가 오피스를 기반으로 한 하이브리드/유연 근무 형태를 운영하나, 완전 원격(Remote-first)이나 해외 원격 근무 주수 제공 여부는 확인되지 않아 표준~유연 하이브리드 수준으로 평가됩니다.
  - **연차·휴가 (`72`)**: NZ 법정 기본 연차 20일(4주) 외에 웰니스 이니셔티브, ESOP(스톡옵션), 반기별 연봉 리뷰 및 포괄적 휴가 패키지가 안내되나 25일 이상 유급휴가나 크리스마스 셧다운 등 구체적 추가 휴가 일수는 공고상 미확인입니다.
  - **회사 평점 (`90`)**: Swooped 등 테크 섹터 리뷰 집계 기준 약 4.8~4.9/5.0으로 매우 높은 만족도와 유연하고 협업적인 스타트업 문화가 보고되나, 2021년 설립 스케일업 특성상 Glassdoor/SEEK 대규모 검증 표본이 아닌 소규모 표본 기반 추정치입니다.
  - **커리어 향상 (`84`)**: 2021년 오클랜드에서 설립되어 시드니·뉴욕·런던으로 확장 중인 고성장 B2B SaaS 스케일업으로, 플랫폼 전반의 가용성·골든 패스·옵저버빌리티와 프로덕션 에이전트 시스템(MCP 서버·모델 기반 기능) 인프라를 주도할 수 있어 AI/플랫폼 엔지니어링 커리어 확장성이 높습니다. 다만 글로벌 빅테크 수준의 정형화된 Staff/Principal 트랙 체계는 미확인입니다.
  - **기술스택 (`83`)**: AWS 인프라·SRE·옵저버빌리티·골든 패스·MCP 서버 및 모델 기반 AI 에이전트 툴링 스택을 요구합니다. 테디의 OpenTelemetry·K8s/Docker/ArgoCD·WhaTap APM·Voltbot LLM 에이전트/툴링 역량과 강하게 겹치나, AWS 프로덕션 인프라 심화 경험(주력 GCP 대비, AWS Athena만 보유)에서 일부 보완이 필요합니다.
  - **도메인 (`88`)**: 본업은 B2B SaaS 브랜드 트래킹 플랫폼(Category C)이나, 본 포지션의 핵심 도메인이 SRE·플랫폼 옵저버빌리티·AI 에이전트 툴링(Category D)에 정확히 해당합니다. WhaTap Labs의 APM/인프라/K8s 모니터링 구축 및 VoltUp의 OpenTelemetry·Voltbot 에이전트 플랫폼 경험과 강하게 맞물립니다.
- **`teddy-resume` 최적 어필 포인트**: Voltbot AI Agent Platform + OpenTelemetry Cross-Service Observability & 85% Cloud Logging FinOps (plus WhaTap Labs APM/K8s & csms-gw reliability)
- **종합 코멘트**: 옵저버빌리티·플랫폼 신뢰성·AI 에이전트/MCP 인프라라는 역할이 테디의 OpenTelemetry/FinOps, WhaTap APM, Voltbot 에이전트 플랫폼 이력과 매우 잘 맞고 급여 밴드(NZD 150k~NZD 190k)도 Green List Tier 1 기준을 충족할 가능성이 높습니다. 다만 주력 클라우드가 GCP에서 AWS 중심으로 전환되며, SRE 직무명이 INZ ANZSCO 261313(Software Engineer) 및 인증 고용주 스폰서십 요건을 충족하는지 사전 확인이 필요합니다.

### #20. [Lightspeed (Vend NZ) — Staff Site Reliability Engineer](https://www.lightspeedhq.com/careers/openings/) (종합 `79.2`점 · `⏸현재NZ엔지니어0건`)

- **검증 링크**: [https://www.lightspeedhq.com/careers/openings/](https://www.lightspeedhq.com/careers/openings/)
- **근무지**: Auckland, New Zealand
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 유력 (ANZSCO `261313 (Software Engineer; SRE 직무기술서 기준 확인 필요)`)
- **예상 기본급**: `NZD 160,000 - NZD 200,000+ (base, + equity/RSUs)`
- **비자·이주 메모**: Staff SRE 기본급(약 NZD 160k~NZD 200k+)은 Green List Tier 1 기준(NZD 72.80/hr, 주 40시간 기준 NZD 151,424/yr)을 무난히 충족하며 공고상 비자/이주(relocation) 지원이 명시되어 있음. 단, 직함상 SRE가 비대상 인프라 직군(262113 등)이 아닌 ANZSCO 261313(Software Engineer) 직무 요건으로 분류·계약되는지 및 INZ Accredited Employer 최신 등재 여부를 오퍼 단계에서 확인 필요.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`84`)**: 오클랜드 오피스 기반의 유연한 하이브리드(팀 협의에 따른 재택·출근 병행)를 운영하며, 전 세계 어디서나 연 최대 60일 원격 근무가 가능한 제도를 제공함. (오클랜드 오피스는 조식/중식 및 반려견 동반 등 지원)
  - **연차·휴가 (`84`)**: 정규/엔지니어링 직군 대상 무제한 유급휴가(Unlimited PTO) 정책과 NZ 법정 휴가(병가·공휴일 등), 강화된 육아휴직, 연간 웰니스 지원금(약 NZD 500) 및 Southern Cross 의료보험 혜택을 제공함. 다만 무제한 PTO는 팀·매니저 승인에 좌우되고 퇴사 시 미사용 수당 정산이 없는 점을 감안해 84점으로 평가함.
  - **회사 평점 (`72`)**: 글로벌 Lightspeed Commerce 기준 Glassdoor 평점은 약 3.5~4.0/5.0(3.7~3.8대) 수준으로, 오클랜드 허브(구 Vend)는 우수한 로컬 동료와 유연한 문화가 강점이나 인수 이후 대기업식 관료화·구조조정 피로도가 단점으로 지적됨.
  - **커리어 향상 (`85`)**: 북미·글로벌 상장사(Lightspeed Commerce)의 오클랜드 핵심 엔지니어링 허브(구 Vend) 소속 Staff 레벨 IC 트랙으로, 글로벌 클라우드 커머스 플랫폼 안정성·아키텍처 오너십과 영미권 이력서 브랜드 가치가 높음. 다만 2021년 인수 이후 글로벌 본사(캐나다) 주도의 조직 개편 및 비용 효율화 이력이 일부 존재함.
  - **기술스택 (`78`)**: AWS 및 Terraform(IaC), Kubernetes, 대규모 클라우드 커머스 플랫폼 SRE가 핵심임. 후보자의 Go 고동시성 시스템, Kubernetes(GKE)·Istio·ArgoCD, OpenTelemetry, 무중단 DB 마이그레이션 역량과 강하게 겹치나, 주력 클라우드(GCP 위주 vs AWS) 및 Terraform 실무 비중은 일부 보완이 필요함.
  - **도메인 (`88`)**: 클라우드 커머스·리테일 POS SaaS 및 플랫폼 SRE/관측성 도메인으로, 후보자의 SRE·관측성(WhaTap APM, OpenTelemetry, FinOps) 및 이커머스/결제 플랫폼(카카오스타일, VoltUp 결제·원장) 경력과 직접 맞닿아 있음.
- **`teddy-resume` 최적 어필 포인트**: OpenTelemetry 분산 추적 및 Cloud Logging 85% FinOps 절감, csms-gw(Go) 재접속 폭주 방어, backfill-service 무중단 DB 마이그레이션 및 WhaTap APM/K8s 모니터링 구축 경험
- **종합 코멘트**: Staff SRE 연봉 수준이 Green List Tier 1 임금 기준(NZD 72.80/hr)을 상회하고 연 60일 글로벌 원격근무·비자/이주 지원 등 조건이 우수하나, SRE 직무가 INZ ANZSCO 261313(Software Engineer)으로 인정되도록 직무기술서 확인이 필요합니다. 후보자의 OpenTelemetry 관측성·FinOps 절감, Go 기반 대규모 동시성 제어, 무중단 DB 전환 역량이 Lightspeed의 클라우드 커머스 인프라 신뢰성 과제와 매우 잘 부합합니다.

### #21. [Kiwibank — Software Engineer / Senior Software Engineer (Java, Spring Boot, React)](https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople) (종합 `79.2`점 · `🔵ATS포털`)

- **검증 링크**: [https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople](https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople)
- **근무지**: Wellington / Hybrid, New Zealand
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 유력 (ANZSCO `261313 (Software Engineer)`)
- **예상 기본급**: `NZD 105,000–NZD 140,000 (Mid) / NZD 140,000–NZD 170,000+ (Senior base, excluding 3–4% KiwiSaver)`
- **비자·이주 메모**: Kiwibank는 NZ 주요 은행으로서 INZ Accredited Employer일 가능성이 높으나(직접 등재 목록 미조회로 LIKELY 표기), 공고가 Mid~Senior 겸용(NZD 105k~NZD 170k+)이라 주 40시간 기준 NZD 151,424(37.5시간 기준 NZD 141,960) 이상인 Senior 상위 밴드로 처우를 확정해야 Green List Tier 1 충족 가능. 또한 은행권 신원조회 및 AEWV 현지 우선 채용 절차상 해외 직접 스폰서십 허들이 있을 수 있음.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`68`)**: 웰링턴(Waterloo Quay) 및 오클랜드 허브 중심의 표준 하이브리드 근무제 운영(팀별 유연 근무 협의, 풀 리모트·해외 원격근무는 미지원 수준으로 추정)(68점).
  - **연차·휴가 (`84`)**: 기본 법정 연차 4주(20일, 5년 근속 시 5주)에 더해 분기별 Wellbeing Day 연 4일(실질 24일), 봉사휴가(Better Off Leave), 유연 병가(Supported Leave), Southern Cross Wellbeing One 의료보험 및 유급 육아휴직 보전 제공(84점).
  - **회사 평점 (`83`)**: Glassdoor·Indeed·Seek 종합 평점 약 4.1~4.2/5.0(워라밸 약 4.0/5.0, 기업문화 약 4.1/5.0). 사회적 목적의식과 워라밸이 강점이나, 대형 금융사 특유의 사일로 및 결재·규제 절차에 대한 아쉬움 존재(83점).
  - **커리어 향상 (`72`)**: Thought Machine Vault 기반 코어 뱅킹 현대화 및 클라우드 네이티브 마이크로서비스 전환 경험은 매력적이나, NZ 내수 은행 규모와 엄격한 금융 규제·거버넌스로 인해 글로벌 테크기업 대비 Staff/Principal 트랙 및 이력서 파급력은 다소 제한적(72점).
  - **기술스택 (`91`)**: Java 17+/Spring Boot/Kotlin 마이크로서비스와 React/TypeScript 프론트엔드, Docker/Kubernetes 환경이 Teddy의 핵심 기술 스택과 정면 일치하며 클라우드 벤더 차이(AWS/Azure vs GCP)만 경미한 수준(91점).
  - **도메인 (`90`)**: 코어 뱅킹 및 디지털 뱅킹 도메인으로, Teddy의 VoltUp 멀티 PG 결제 플랫폼(원장 분리·대사·락 기반 이중청구 방지), Hold-Confirm-Release 포인트 지갑, 무중단 DB 백필 설계 경험과 높은 정합성 보유(90점).
- **`teddy-resume` 최적 어필 포인트**: Multi-PG Billing Platform (DB AUTHORIZED Lock, Ledger Separation, DLQ/Reconciliation) + Point Wallet (Hold-Confirm-Release) + Zero-Downtime Backfill Service (Kotlin/Java/Spring Boot + React)
- **종합 코멘트**: Java/Spring Boot/Kotlin 및 React 풀스택과 결제·원장 도메인 경험이 Kiwibank의 코어 뱅킹 현대화 수요와 매우 잘 맞으며 연 24일 수준의 실질 휴가 복지도 우수합니다. 다만 SE/Senior SE 겸용 공고이므로 Green List Tier 1(주 40시간 기준 NZD 151,424 이상) 충족을 위해 Senior 상위 밴드 오퍼가 필수적이며, 웰링턴 하이브리드 출근 및 해외 지원자 비자 심사 장벽을 확인해야 합니다.

### #22. [Kiwibank — Senior Platform Engineer](https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople) (종합 `78.9`점 · `🔵ATS포털`)

- **검증 링크**: [https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople](https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople)
- **근무지**: Wellington / Auckland (Hybrid)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 140,000 - NZD 170,000+ (base)`
- **비자·이주 메모**: 뉴질랜드 주요 국영은행으로 INZ Accredited Employer일 가능성이 높으나(Living Wage/Gender Tick/B Corp 인증은 확인, AEWV 등재 여부는 INZ 공식 명단 직접 대조 필요), 국내 은행 특성상 해외(한국) 체류자 직접 비자 스폰서십 허들은 사전에 확인해야 합니다. 시니어 플랫폼 엔지니어 시장 밴드(NZD 140k~NZD 170k+)는 주 37.5시간 기준(NZD 141,960) 이상일 가능성이 높으나, 주 40시간 기준(NZD 151,424) 충족 여부와 함께 직무가 시스템 관리자(2621xx)가 아닌 Software Engineer(261313)로 인정되는 JD인지 확인이 필수입니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`76`)**: 웰링턴·오클랜드(및 크라이스트처치) 주요 허브 기반의 하이브리드 근무를 공식 운영하며, 개인·가족 일정에 맞춘 근무 장소·시간 유연성을 강조합니다(뉴질랜드 은행권 표준 주 2~3일 출근 하이브리드 수준).
  - **연차·휴가 (`86`)**: 기본 연차 4주(20일, 5년 근속 시 5주=25일)에 더해 분기별 Wellbeing Days 연 4일, 봉사휴가(Better Off Leave), 유연 병가/가족돌봄(Supported Leave), 경조사 5일 및 Southern Cross 의료·생명보험 혜택을 제공합니다.
  - **회사 평점 (`80`)**: Indeed 4.2/5.0(리뷰 40건+, 워라밸·문화 4.0~4.1), Jobstore 3.8/5.0, Payscale 공정 보상 점수 2.6/5.0으로 확인됩니다(Glassdoor·Seek 단일 평점은 검색 요약상 미노출). 유연한 근무환경과 목적의식은 호평받으나 관료주의·레거시·상대적으로 느린 연봉 인상이 단점으로 지적됩니다.
  - **커리어 향상 (`76`)**: 뉴질랜드 국영(B Corp 인증) 주요 은행의 Digital & Technology 허브에서 클라우드 네이티브 전환과 내부 개발자 플랫폼(IDP) 구축을 주도할 수 있어 현지 은행권 네임밸류가 좋습니다. 다만 글로벌 빅테크/SaaS 대비 내수 중심 규모이며, 리뷰상 관료주의·레거시 시스템 및 호주계 대형 은행 대비 보수적인 보상 상승 폭이 한계로 꼽힙니다.
  - **기술스택 (`84`)**: Kubernetes(AKS/EKS)·Docker·ArgoCD·GitHub Actions/GitLab CI·Go·옵저버빌리티(Grafana/Prometheus/Datadog)가 테디의 GKE·Istio·ArgoCD·Go·OTel 경험과 강하게 겹칩니다. 단, 퍼블릭 클라우드가 GCP가 아닌 AWS/Azure 및 Terraform/IaC 중심이고 Kotlin/Spring Boot 앱 개발 비중은 낮을 수 있습니다.
  - **도메인 (`88`)**: 금융/뱅킹 도메인(VoltUp 멀티PG 결제·원장 분리·이중청구 방지 락)과 플랫폼·옵저버빌리티/SRE 도메인(WhaTap K8s 모니터링·OpenTelemetry 분산추적·내부 AI 개발생산성 플랫폼 Voltbot) 모두 테디의 핵심 이력과 직접 맞닿아 있습니다.
- **`teddy-resume` 최적 어필 포인트**: GKE·Istio·ArgoCD 플랫폼 자동화 + OpenTelemetry 8개 서비스 분산추적 및 Cloud Logging 85% 절감(FinOps) + Go 고동시성 게이트웨이(csms-gw)·무중단 DB 백필(backfill-service) + 멀티PG 결제 원장·락 아키텍처
- **종합 코멘트**: Kiwibank Senior Platform Engineer는 테디의 Kubernetes·ArgoCD·Go·옵저버빌리티(OTel/FinOps) 및 금융·결제 도메인 역량과 매우 잘 부합하며, 웰빙데이 4일을 포함한 복지와 유연근무 수준도 우수합니다. 다만 Green List Tier 1 적용을 위해 직무 기술서상 ANZSCO 261313(Software Engineer) 매핑과 시급 NZD 72.80 이상(NZD 141,960@37.5h / NZD 151,424@40h) 충족 및 해외 지원자 스폰서십 여부를 사전 확인해야 합니다.

### #23. [AI-Forward Fintech Scale-Up / Emerge (via Humankind) — Senior Backend Engineer](https://www.seek.co.nz/jobs?keywords=AI-Forward+Fintech+Scale-Up+%2F+Emerge+%28via+Humankind%29+Senior+Backend+Engineer) (종합 `78.7`점 · `SEEK검색`)

- **검증 링크**: [https://www.seek.co.nz/jobs?keywords=AI-Forward+Fintech+Scale-Up+%2F+Emerge+%28via+Humankind%29+Senior+Backend+Engineer](https://www.seek.co.nz/jobs?keywords=AI-Forward+Fintech+Scale-Up+%2F+Emerge+%28via+Humankind%29+Senior+Backend+Engineer)
- **근무지**: Auckland CBD, New Zealand (Hybrid)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · 고용주 인증 확인필요 (ANZSCO `261313`)
- **예상 기본급**: `NZD 145,000–NZD 175,000 (공고 미기재, 오클랜드 시니어 Kotlin/Spring Boot 핀테크 시장 밴드 추정)`
- **비자·이주 메모**: 실제 고용주는 오클랜드 핀테크 스케일업 Emerge(emerge.nz)로 파악되나, 공개 자료상 INZ Accredited Employer(AEWV) 인가 여부와 해외 비자 스폰서십/리로케이션 지원 여부가 확인되지 않았습니다(참고: 검색 시 혼동되기 쉬운 Emerge Aotearoa는 별개의 헬스케어 NGO임). 시니어 백엔드 추정 연봉(NZD 145k~NZD 175k)은 9.5년 이상 경력 기준 40시간 NZD 151,424/yr(시급 NZD 72.80) 이상 충족 가능성이 높지만, Green List Tier 1(ANZSCO 261313) 진행을 위해 Humankind 측에 AEWV 인가 보유 여부와 하한선 이상 베이스 연봉을 사전 확인해야 합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`68`)**: 오클랜드 CBD 오피스 기반의 하이브리드 근무(SEEK 공고 기준 Hybrid, Emerge 타 오클랜드 포지션 기준 주 2~3일 출근 협업 모델)로 운영되며, 뉴질랜드 전역 풀리모트나 해외 원격근무(Work from anywhere) 정책은 확인되지 않아 68점으로 평가합니다.
  - **연차·휴가 (`65`)**: 뉴질랜드 법정 기본 연차 4주(20일) 및 병가 10일 외에 5주 연차(25일)나 추가 웰빙/셧다운 휴가 제도는 공개 채용 정보에서 확인되지 않았습니다. 일반적인 NZ 초기·성장기 스타트업 표준 복리후생 수준으로 보아 65점으로 평가합니다.
  - **회사 평점 (`68`)**: Emerge(emerge.nz)는 규모가 작은 민간 핀테크 스케일업으로 Glassdoor 및 Seek Company Reviews에 집계된 공식 고용주 평점이 존재하지 않습니다(동명의 비영리 헬스케어 기관 Emerge Aotearoa는 별개 조직). 검증된 직원 리뷰 표본 부재와 초기 스케일업 리스크를 반영해 보수적으로 68점을 부여합니다.
  - **커리어 향상 (`82`)**: Icehouse Ventures 투자를 받은 뉴질랜드 핀테크 스케일업(Emerge)에서 코어 뱅킹·원장·실시간 결제 트랜잭션 및 한도/승인 시스템을 주도적으로 설계·소유할 수 있고, AI-forward 엔지니어링 워크플로우를 적극 도입하는 환경입니다. 다만 글로벌 빅테크 대비 조직 규모가 작아 체계적인 Staff/Principal 커리어 트랙이나 글로벌 네임밸류 면에서는 한계가 있어 82점으로 평가합니다.
  - **기술스택 (`94`)**: 핵심 백엔드 스택이 Kotlin, Spring Boot, PostgreSQL, AWS 및 AI 코딩/엔지니어링 환경으로 구성되어 후보자의 주력 JVM 백엔드(Kotlin/Spring Boot/JPA/QueryDSL) 및 AI 에이전트 플랫폼(Voltbot) 역량과 직접 일치합니다. 주 클라우드가 GCP 대신 AWS인 점만 경미한 차이(후보자는 AWS Athena 실무 보유)여서 94점으로 평가합니다.
  - **도메인 (`95`)**: 실시간 금융 상품, 트랜잭션 경로, 코어 뱅킹 플랫폼, 원장(Ledger), 승인/한도(Authorizations/Limits) 및 기업/개인 디지털 결제 도메인으로, 후보자의 VoltUp 다중 PG 결제 플랫폼·원장 분리·이중결제 방지 락·포인트 지갑(Hold-Confirm-Release) 구축 경험과 95% 이상 직결됩니다.
- **`teddy-resume` 최적 어필 포인트**: VoltUp Multi-PG Billing & Ledger Architecture (DB-backed AUTHORIZED ownership locks preventing duplicate charges, DLQ/reconciliation, Point Wallet Hold-Confirm-Release) + Voltbot AI Engineering (Agent Routing & LLM Evaluation Harness)
- **종합 코멘트**: 실제 채용 주체는 오클랜드 기반 핀테크 스케일업 Emerge(emerge.nz)로 보이며, Kotlin·Spring Boot·PostgreSQL 스택과 실시간 결제/원장/AI 엔지니어링 도메인이 후보자 경력과 최상위 수준으로 일치합니다. 다만 소규모 스케일업 특성상 INZ Accredited Employer 등록 여부, 해외 비자 스폰서십 지원, 시급 NZD 72.80(연 NZD 151,424 @ 40h) 이상 연봉 보장 여부를 Humankind 리크루터에게 가장 먼저 확인해야 합니다.

### #24. [Immersve — Backend / Senior Software Engineer](https://www.immersve.com/careers) (종합 `78.5`점 · `미검증(커리어홈)`)

- **검증 링크**: [https://www.immersve.com/careers](https://www.immersve.com/careers)
- **근무지**: Remote / New Zealand-anchored (Auckland HQ)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · 고용주 인증 확인필요 (ANZSCO `261313 (Software Engineer)`)
- **예상 기본급**: `NZD 120,000–NZD 165,000+ (광고된 중·시니어 TypeScript/Node.js 구간 NZD 90k–NZD 130k, 시니어 결제 인프라 기준 NZD 145k–NZD 180k+ 추정)`
- **비자·이주 메모**: ANZSCO 261313(Software Engineer)으로 Tier 1 직군에는 해당하나, 2022년 설립된 소규모 오클랜드 스케일업이어서 INZ Accredited Employer(AEWV) 인증 보유 및 해외 거주자 비자 스폰서십 지원 여부가 공개 자료상 미확인(UNCERTAIN) 상태입니다. 또한 일부 TypeScript/Node.js 공고 급여(NZD 90k–NZD 130k)가 Tier 1 임금 기준(NZD 72.80/hr = 주 40시간 기준 NZD 151,424/yr, 37.5시간 기준 NZD 141,960/yr)보다 낮아 시니어 결제 인프라 레벨로 기준 이상 기본급 확정이 필요합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`92`)**: 뉴질랜드 전역 완전 원격(Fully remote from anywhere in NZ) 근무를 지원하며 시간대에 구애받지 않는 신뢰 기반 유연 근무제와 재택근무 장비 지원금을 운영 중임(단, 해외 원격 근무 주수 허용 정책 여부는 미확인).
  - **연차·휴가 (`85`)**: 뉴질랜드 법정 기본 유급 연차 4주(20일), 병가 10일, 공휴일 11일이 보장되며, 채용 공고 요약(JobLeads)상 뉴질랜드 원격 근무 패키지에 5주(25일) 유급 연차 및 재택근무 지원금(home office stipend)이 포함된 것으로 파악됨(단, 공식 핸드북 기준 전 직군 일괄 적용 여부는 추가 확인 필요).
  - **회사 평점 (`68`)**: Glassdoor 및 Seek Company Reviews에서 표본 부족으로 확정 평점(5.0 만점)이 공개되지 않음(소규모 비상장 핀테크 스케일업 특성상 공개 리뷰 데이터가 제한적). 다만 Mastercard Principal Member 자격의 정식 오클랜드 본사 핀테크로서 대외 신뢰도와 유연한 원격 엔지니어링 문화 평판은 긍정적임.
  - **커리어 향상 (`78`)**: Mastercard Principal Member로서 글로벌 Web3·임베디드 카드 발급 인프라를 구축하는 고성장 핀테크 스케일업으로, 코어 결제 아키텍처 오너십과 스톡옵션(지분) 성장 잠재력이 큼. 다만 2022년 설립된 소규모 팀 특성상 대기업 수준의 체계적인 Staff/Principal IC 트랙이나 글로벌 브랜드 인지도는 제한적임.
  - **기술스택 (`76`)**: 채용 키워드(Go, TypeScript, Node.js, Cloud-Native) 및 확인된 실제 기술 스택(Node.js, TypeScript, Hapi, AWS EKS/DynamoDB/Terraform)이 후보자의 Go 고동시성 게이트웨이(csms-gw), TypeScript, Kubernetes 경험과 잘 연결됨. 다만 주력 백엔드가 후보자의 메인인 Kotlin/Spring Boot/GCP/MySQL 대신 Node.js(Hapi)/AWS/DynamoDB 중심인 점은 일부 스택 전환 비용이 발생함.
  - **도메인 (`90`)**: 임베디드 카드 발급 및 결제·정산 인프라 도메인으로, 후보자의 LG유플러스 VoltUp 멀티 PG 결제 플랫폼 구축, DB 기반 AUTHORIZED 락을 통한 중복결제 방지, DLQ·대사(reconciliation) 배치, 포인트 월렛(Hold-Confirm-Release) 및 원장 분리 경험과 직접 맞닿아 있음(카드 스킴·Web3 정산 세부 지식만 추가 습득 필요).
- **`teddy-resume` 최적 어필 포인트**: Multi-PG Billing DB Approval Lock & Ledger Reconciliation (LG Uplus VoltUp) + csms-gw Go High-Concurrency Gateway
- **종합 코멘트**: Immersve의 카드 발급·임베디드 결제 인프라는 후보자의 멀티 PG 결제 승인 락·원장 분리 경험 및 Go/TypeScript/K8s 역량과 도메인·기술 적합도가 매우 높고 NZ 전역 풀리모트 환경도 우수합니다. 다만 소규모(2022년 설립) 핀테크 특성상 INZ 인증 고용주(AEWV) 보유 여부와 해외 비자 스폰서십이 미확인 상태이며, 일부 광고된 급여 밴드(NZD 90k–NZD 130k)가 Green List Tier 1 기준(주 40시간 기준 NZD 151,424 / 37.5시간 기준 NZD 141,960)에 미달할 수 있어 시니어 레벨 연봉 협상 및 비자 지원 확인이 필수적입니다.

### #25. [Crimson Education (Revision Village) — Senior Software Engineer, Platform (Revision Village)](https://www.crimsoneducation.org/nz/careers) (종합 `78.5`점 · `미검증(커리어홈)`)

- **검증 링크**: [https://www.crimsoneducation.org/nz/careers](https://www.crimsoneducation.org/nz/careers)
- **근무지**: Auckland / Remote, New Zealand
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 유력 (ANZSCO `261313 (Software Engineer)`)
- **예상 기본급**: `Not stated in listing; NZ Senior Platform market benchmark ~NZD 145,000–NZD 180,000+ (est.)`
- **비자·이주 메모**: 오클랜드 본사를 둔 글로벌 중견 이상 기업으로 INZ Accredited Employer(AEWV) 보유 가능성이 높으나 공식 등재 여부는 공고상 미확인. ANZSCO 261313(Software Engineer) 직군으로 Green List Tier 1 대상이며, NZ 시니어 플랫폼 평균 연봉(NZD 145k-NZD 180k+)을 고려하면 시급 NZD 72.80(주 40시간 기준 NZD 151,424/년) 충족 가능성이 높음. 원격 포지션이라도 비자 스폰서십 시 NZ 내 거주 필수이므로 지원 시 해외 리로케이션/비자 지원 및 기본급 조건 사전 확인 필요.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`88`)**: 뉴질랜드(및 호주) 전역 원격 근무 친화(Remote-friendly) 포지션으로 오클랜드 거점 외 재택·유연 근무가 가능함. 다만 해외 원격 근무(work-from-anywhere) 주간 제공 여부는 미확인이며, 비자 스폰서십 시 뉴질랜드 내 거주 및 세무 주소가 요구됨.
  - **연차·휴가 (`65`)**: 뉴질랜드 법정 기본 연차 4주(20일), 유급 병가 10일, 공휴일 11일이 적용되나, 공고 및 공개 검색 결과에서 추가 웰빙 휴가나 연말 유급 셧다운 등 상향 휴가 제도는 확인되지 않음.
  - **회사 평점 (`72`)**: Glassdoor/Seek의 정확한 단일 종합 평점은 미확인이나, Indeed 등 리뷰 종합상 워라밸(약 4.1/5.0)과 높은 오너십·원격 유연성은 긍정적이며, 반면 빠른 스케일업 환경에 따른 잦은 우선순위 변경·중간 관리 편차·평균 이상 이직률이 단점으로 언급됨.
  - **커리어 향상 (`82`)**: 오클랜드 본사 기반 글로벌 21개국 EdTech 스케일업(Revision Village는 글로벌 IB 학습 플랫폼)으로, AI 코딩 에이전트 워크플로우·컨텍스트/평가 파이프라인·보안 인증 등 최신 AI-forward 플랫폼 엔지니어링 경험과 높은 오너십을 쌓을 수 있음. 다만 빅테크 대비 브랜드 인지도와 잦은 우선순위 변경 리스크를 감안해 82점 부여.
  - **기술스택 (`85`)**: 공고 핵심 스택인 TypeScript, Docker, CI/CD, Observability 및 AI 코딩 에이전트(컨텍스트·권한·평가) 영역에서 후보자의 TS/React/Next.js, OpenTelemetry, Voltbot, LiteLLM CI/CD 경험과 강하게 겹침. 다만 주력 클라우드/IaC가 GCP/K8s/ArgoCD 중심이고 백엔드가 Kotlin/Go 주력이라 AWS·Terraform·Node.js·Buildkite 실무 적응 여부가 소폭 감점 요인.
  - **도메인 (`88`)**: 제품 버티컬은 EdTech이지만 역할 본질이 Developer Productivity·CI/CD·Observability 및 AI 코딩 에이전트 플라이휠 구축(플랫폼 엔지니어링)으로, 후보자의 Voltbot 멀티에이전트/평가 하네스, LiteLLM CI/CD 자동화, OpenTelemetry 추적 및 WhaTap APM 경력과 직접적으로 맞닿아 있음.
- **`teddy-resume` 최적 어필 포인트**: Voltbot AI Agent Platform (Groundedness Evals & LiteLLM CI/CD Automation) + Cross-Service OpenTelemetry Observability & WhaTap APM
- **종합 코멘트**: AI 코딩 에이전트 워크플로우, CI/CD 자동화 및 관측성(Observability)을 다루는 플랫폼 엔지니어 역할로 후보자의 Voltbot·OpenTelemetry·WhaTap 이력과 핵심 도메인 적합도가 매우 높습니다. 다만 연봉·INZ 인증·해외 비자 스폰서십 여부와 AWS/Terraform/Node.js 중심 스택 비중을 채용 초기 단계에서 명확히 확인하는 것이 좋습니다.

### #26. [Auror — Staff Software Engineer (Auror Subject Recognition / ASR)](https://apply.workable.com/auror/) (종합 `78.4`점 · `⏸현재공고0건`)

- **검증 링크**: [https://apply.workable.com/auror/](https://apply.workable.com/auror/)
- **근무지**: Auckland, New Zealand (Remote-in-NZ flexibility)
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 150,000 – NZD 175,000/yr base + NZD 5,500 annual bonus + employee share scheme`
- **비자·이주 메모**: ANZSCO 261313(Software Engineer) 해당 직무이며 기본급 밴드(NZD 150,000–NZD 175,000)가 9.5년+ 경력 Staff 기준 Tier 1 요건(40h 기준 NZD 151,424, 37.5h 기준 NZD 141,960)을 충족할 가능성이 높습니다. 단, 밴드 하단(NZD 150k)은 주 40시간 계약 시 기준액에 소폭 미달하므로 오퍼 시 NZD 152,000 이상 확정 및 INZ Accredited Employer(AEWV) 공식 등록·해외 지원자 비자 스폰서 여부를 지원 전 확인해야 합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`88`)**: 오클랜드 본사 기반이나 채용 공고상 뉴질랜드 내 리모트 근무(Remote-in-NZ flexibility) 및 비동기·성과 중심의 유연 근무를 공식 지원합니다. 다만 해외 원격 근무(해외 워케이션 주간 등) 지원 여부는 확인되지 않았습니다.
  - **연차·휴가 (`95`)**: 매주 금요일 오후 유급 휴무(실질 주 4.5일제)와 연간 10일의 유급 Wellness Days(신체·정신 건강 및 부양가족 돌봄용)를 제공하며, 법정 연차(20일+) 및 Day-1 유급 육아휴직을 포함해 뉴질랜드 테크 업계 최상위권 휴가·웰빙 복지를 운영합니다.
  - **회사 평점 (`76`)**: 이번 검색 결과에서 Glassdoor·Seek의 구체적인 평점 수치(5.0 만점 기준)는 직접 확인되지 않았습니다(NZ 로컬 오피스 특성상 리뷰 표본이 제한적일 수 있음). 다만 4dayweek.io 등재, 투명한 급여 밴드 운영, 4.5일제 및 높은 자율성 문화로 대외적인 엔지니어링 평판은 긍정적입니다.
  - **커리어 향상 (`88`)**: 오클랜드 본사에 런던·덴버·멜버른 오피스를 둔 뉴질랜드 대표 글로벌 스케일업(소매 범죄 인텔리전스 SaaS)으로, ASR(Subject Recognition) 플랫폼의 아키텍처 방향을 주도하는 Staff IC 포지션입니다. 명확한 IC/리더십 트랙, L&D 지원금, AI 도구 투자 및 직원 주식매수제도(ESS)가 갖춰져 있습니다.
  - **기술스택 (`56`)**: 프론트엔드(React, TypeScript) 영역은 WhaTap·Next.js 경험과 겹치나, 핵심 백엔드 및 클라우드 스택이 C#, .NET Core, Azure, Edge AI/Computer Vision 중심이어서 테디의 주력인 Kotlin/Java/Spring Boot, Go, GCP 스택과 직접 교집합이 적습니다. Staff 레벨 분산 시스템 역량은 이식 가능하지만 주력 백엔드 언어 전환 부담으로 감점이 필요합니다.
  - **도메인 (`65`)**: 소매 범죄 예방(Retail Crime Intelligence) 및 컴퓨터 비전 기반 객체 인식 도메인은 테디의 기존 커리어(EV 충전·결제·이커머스)와 산업 버티컬이 다릅니다. 다만 1만 대 규모 물리적 충전기(Edge)와 클라우드 서버 간 실시간 시그널 처리·장애 격리(CSMS) 경험이 엣지-클라우드 분산 파이프라인 설계 관점에서 부분적으로 연결됩니다.
- **`teddy-resume` 최적 어필 포인트**: csms-gw Go WebSocket Gateway & OCPP (~10,000 edge hardware connectivity & reconnect-storm resilience) + WhaTap React/TypeScript real-time telemetry UI + Voltbot LLM/signal evaluation pipeline
- **종합 코멘트**: 오클랜드 기반 글로벌 스케일업의 Staff 포지션으로 주 4.5일제·연 10일 웰니스 휴가·NZ 리모트 유연성과 Green List Tier 1을 충족하는 처우(NZD 150k~NZD 175k)가 매우 매력적입니다. 다만 핵심 백엔드·클라우드가 C#/.NET Core·Azure 및 Computer Vision 중심이라 Kotlin/Go·GCP 강점과의 기술 스택 괴리를 React/TS 및 엣지-클라우드 대규모 분산 시스템 역량으로 보완 어필해야 합니다.

### #27. [Air New Zealand Digital — Senior Customer Identity Engineer](https://careers.airnewzealand.co.nz/jobs) (종합 `78.2`점 · `🔵채용포털확인`)

- **검증 링크**: [https://careers.airnewzealand.co.nz/jobs](https://careers.airnewzealand.co.nz/jobs)
- **근무지**: Auckland, New Zealand (Hybrid)
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 확인 (ANZSCO `261313`)
- **예상 기본급**: `NZD 145,000 - NZD 170,000+ (공고 비공개, 오클랜드 시니어 보안·CIAM 엔지니어 시장 기준)`
- **비자·이주 메모**: INZ Accredited Employer(AEWV)로 공식 확인된 대기업입니다. 단, 본 공고에는 해외 지원자 비자 스폰서 및 리로케이션 패키지 제공 여부가 명시되지 않았고 24/7 온콜 로테이션이 포함되어 있어, 지원 초기 단계에서 AEWV/Green List 해외 채용 가능 여부와 기본급이 NZD 72.80/hr(주 40시간 기준 NZD 151,424/yr) 이상인지 확인해야 합니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`65`)**: 오클랜드 CBD 본사 기준 주 3일 출근 / 주 2일 재택(3:2) 형태의 표준 하이브리드 근무제를 운영하고 있습니다. 풀 리모트(Remote-first) 포지션은 아니며 팀 및 운영 상황에 따라 출근 비중이 적용됩니다.
  - **연차·휴가 (`70`)**: 뉴질랜드 법정 기본 연차 4주(20일)가 제공되며 추가 무상 유급 휴가는 확인되지 않았습니다. 대신 급여 차감 방식의 FlexiLeave(최대 4주 추가 휴가 구매), 10년 근속 시 10일 장기근속 휴가, 직원 항공권 할인 및 생명보험 등 복지가 우수합니다.
  - **회사 평점 (`83`)**: Indeed 및 주요 고용주 평가 종합 약 4.1~4.2/5.0 수준이며 Randstad 뉴질랜드 인기 직장 상위권에 꾸준히 오릅니다. 친화적(whānau) 조직 문화와 항공권 혜택이 호평받으나, 대기업 관료주의·부서 간 사일로·항공업 경기 변동에 따른 구조조정 이력이 단점으로 지적됩니다.
  - **커리어 향상 (`78`)**: 뉴질랜드 대표 항공사 Air New Zealand Digital의 전 고객 대상 CIAM(OAuth 2.0, OIDC, Passkeys/FIDO2, SSO) 핵심 인증 플랫폼을 다루며 MACH·클라우드 현대화를 추진 중입니다. 다만 글로벌 빅테크/고성장 SaaS 대비 엔터프라이즈 대기업의 의사결정 속도와 레거시 공존, 24/7 로스터 온콜 부담이 있어 기술적 성장 폭은 중상위권으로 평가됩니다.
  - **기술스택 (`84`)**: Java 기반 백엔드 서비스, REST API, PostgreSQL 등 RDBMS, 컨테이너/클라우드·CI/CD가 핵심 요구사항으로 테디의 주력 JVM/Spring 백엔드·인프라 역량과 높게 일치합니다. 다만 OAuth 2.0/OIDC/SSO/FIDO2 등 CIAM 프로토콜 실무 전문성과 24/7 온콜 운영 경험 비중이 크고, Go·Flutter·LLM 에이전트 스택 활용도는 낮습니다.
  - **도메인 (`68`)**: 항공사 디지털 고객 신원·접근 관리(CIAM) 도메인으로 테디의 핵심 이력(EV 충전·결제·이커머스·옵저버빌리티)과 직접 겹치지는 않습니다. 다만 VoltUp의 PKI 기반 Plug-and-Charge(PnC) 인증·인가 구축과 결제 보안/무결성 제어, 대규모 B2C 멤버십 마이그레이션 경험이 인증 파이프라인 도메인으로 자연스럽게 연결됩니다.
- **`teddy-resume` 최적 어필 포인트**: VoltUp Plug-and-Charge(PKI PnC) 인증·인가 파이프라인 설계 + Multi-PG 결제 원장/동시성 락 아키텍처 + Java/Spring 기반 고가용성 백엔드 및 OpenTelemetry 장애 대응 경험
- **종합 코멘트**: INZ 인증 고용주(AEWV)이자 Java 백엔드 기반 시니어 직무로 그린 리스트 Tier 1 요건을 충족할 가능성이 높고, 9.5년 이상의 Java/분산 시스템 및 PKI 인증 경험이 강점으로 작용합니다. 다만 주 3일 오클랜드 출근 하이브리드·24/7 온콜이 요구되며 공고상 해외 리로케이션/비자 스폰서 및 급여(NZD 151,424+/yr 기준) 확정이 필요하므로 초기 인터뷰에서 확인해야 합니다.

### #28. [Kraken (Octopus Energy Group) — Senior Backend / Platform Engineer (Distributed / Remote)](https://jobs.lever.co/octoenergy) (종합 `78.1`점 · `미검증(ATS)`)

- **검증 링크**: [https://jobs.lever.co/octoenergy](https://jobs.lever.co/octoenergy)
- **근무지**: Remote / Distributed (NZ / APAC / Global)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · 고용주 인증 확인필요 (ANZSCO `261313`)
- **예상 기본급**: `NZD 140,000 – NZD 180,000+ / yr (공고 미공개; NZ 시니어 기준 추정, Kraken 기본급은 동종 빅테크 대비 중~하위권 성향)`
- **비자·이주 메모**: ANZSCO 261313(Software Engineer) 직무는 Green List Tier 1 대상이나, 분산/리모트(NZ/APAC/Global) 공고상 Octopus Energy NZ 등 뉴질랜드 현지 법인의 INZ Accredited Employer(AEWV) 직접 고용 여부가 불확실함(해외 본사·EOR·계약직 고용 시 AEWV/Green List 스폰서 불가). 또한 Kraken의 기본급이 다소 보수적인 편이라 시급 NZD 72.80(주 40시간 기준 연 NZD 151,424 / 주 37.5시간 기준 NZD 141,960) 충족 여부를 오퍼 단계에서 확정해야 함.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`90`)**: Remote / Distributed(NZ / APAC / Global) 조건의 분산형 엔지니어링 스쿼드 포지션으로, 풀 리모트 근무 유연성이 매우 높음. 단, 뉴질랜드 내 현지 법인 정규직 고용인지 EOR(Deel/Remote 등) 또는 계약직 형태인지에 따라 비자 스폰서 여부가 달라지므로 확인 필요.
  - **연차·휴가 (`68`)**: 뉴질랜드 현지 법인 직접 고용 시 법정 기본 연차 4주(20일) + 병가 10일 + 공휴일 11일 적용. 글로벌 테크/Octopus 계열의 웰빙 지원 및 추가 휴가 혜택 언급은 있으나, NZ 리모트/분산 포지션 기준 25일 이상 추가 연차 확정 정보는 미확인되어 표준 수준으로 보수적 평가.
  - **회사 평점 (`78`)**: Glassdoor 기준 전반적으로 4.0+/5.0 수준의 높은 평점과 다수의 직장상 수상 이력을 보유. 다만 개발자 커뮤니티(Reddit/HN 등)에서는 미션 중심의 높은 자율성(무스프린트)을 긍정 평가하는 한편, 과도한 몰입/야근 분위기, 리뷰 관리 의혹, 체계 부족한 HR/승진 체계 및 다소 보수적인 기본급에 대한 비판도 공존함.
  - **커리어 향상 (`86`)**: Octopus Energy Group 산하 글로벌 에너지/클린테크 유니콘 플랫폼으로 영국·유럽·호주·일본 등 다국가 전력/유틸리티 인프라를 단일 코드베이스로 운영하는 높은 스케일과 브랜드 가치가 강점. 다만 급성장에 따른 비정형 자율 구조(스프린트 부재) 및 승진/레벨 체계의 불투명성이 일부 단점으로 지적됨.
  - **기술스택 (`68`)**: 공고 핵심 스택은 Python, Django, GraphQL, AWS, Terraform 중심. Teddy의 GraphQL(Netflix DGS), 분산 과금/동시성 제어(MySQL/락), K8s·관측성(OpenTelemetry), AWS(Athena) 역량은 높은 시너지를 내지만, 주력 백엔드 언어가 Kotlin/Java/Go·GCP 중심이라 Python/Django·Terraform 실무 전환 갭을 반영함.
  - **도메인 (`95`)**: 에너지·클린테크·유틸리티 과금/그리드 플랫폼 도메인으로, Teddy의 (A) EV 충전/그리드·IoT CSMS(10,000대 충전기 운영·로밍·PnC) 경력 및 (B) 멀티 PG 결제·원장 분리·대사 배치·동적 가격(Dynamic Pricing) 도메인과 최상급으로 정합됨.
- **`teddy-resume` 최적 어필 포인트**: LG Uplus VoltUp EV 충전/그리드 플랫폼(csms-gw 2,000/sec 폭주 방어 및 backfill-service 무중단 데이터 복구) + Multi-PG 결제/원장 정합성 아키텍처(DB 승인 락·대사 배치) + Kakao Style GraphQL 동적 가격 API 경험을 결합해 '에너지·클린테크 + 대규모 과금/원장 + GraphQL' 전문가로 어필
- **종합 코멘트**: EV 충전·그리드와 결제 원장·GraphQL 경험을 동시에 살릴 수 있는 최상위 클린테크 도메인 및 풀 리모트 포지션이나, 주력 스택이 Python/Django·AWS·Terraform이라 언어/클라우드 전환 비용이 존재합니다. 분산 리모트(NZ/APAC/Global) 공고 특성상 Octopus Energy NZ 현지 법인 직접 고용을 통한 INZ AEWV 스폰서십 가능 여부와 연봉 NZD 151,424(시급 NZD 72.80) 이상 보장 여부를 반드시 선확인해야 합니다.

### #29. [Kami — Staff Software Engineer](https://ats.rippling.com/kami/jobs) (종합 `78.0`점 · `⏸현재엔지니어0건`)

- **검증 링크**: [https://ats.rippling.com/kami/jobs](https://ats.rippling.com/kami/jobs)
- **근무지**: Auckland, New Zealand (Parnell, Hybrid)
- **Green List Tier 1 판정**: 🟢 유력 (Strong) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 160,000 – NZD 200,000+ (추정, 공고 미기재)`
- **비자·이주 메모**: ANZSCO 261313(Software Engineer) 해당. 오클랜드 기반 Staff 레벨 보상 수준이 시급 NZD 72.80(연 NZD 151,424 @ 40h) 기준을 상회할 가능성이 크며, SEEK 공고상 오클랜드 리로케이션 지원 및 해외 시니어·스태프 인재 대상 AEWV 스폰서십 가능성이 확인됨(INZ 공식 공인고용주 등재 여부는 지원 전 최종 확인 권장).
- **6대 항목 개별 평가**:
  - **재택 유연성 (`65`)**: 오클랜드 Parnell 오피스 기반 주 3일 출근(월·수·금) 및 주 2일 재택(화·목)의 고정 하이브리드 근무 형태로, 풀 리모트나 유연 원격근무는 아님.
  - **연차·휴가 (`65`)**: 뉴질랜드 법정 기본 연차(연 4주/20일) 수준으로 확인되며 5주 연차나 별도 셧다운·웰빙 휴가 여부는 미확인. 단체 의료보험, 매일 무료 점심·간식·커피, 주차 또는 대중교통(AT) 할인 등 오피스 복지 제공.
  - **회사 평점 (`74`)**: Glassdoor/SEEK 로그인 제한으로 정확한 별점 수치는 미확인(프로필 존재 확인됨). 로컬 테크 커뮤니티 및 채용 공고상 사용자 밀착형 제품 문화와 빠른 성장 속도의 스케일업 환경으로 평가됨.
  - **커리어 향상 (`88`)**: 전 세계 수천만 명의 학생과 교사가 사용하는 글로벌 EdTech 플랫폼의 Staff Software Engineer 포지션으로, 서비스 스쿼드 간 아키텍처 설계·기술 리딩·멘토링 경험을 쌓을 수 있어 커리어 성장성이 높음.
  - **기술스택 (`82`)**: Java·TypeScript·JavaScript·React·GCP·Kafka 등 핵심 스택이 지원자의 강점(Java/Kotlin, TS/React, GCP, Kafka)과 크게 맞물리며 Go 시스템 경험이 Rust 서비스 이해에 유리함. 다만 Rust 및 Ruby on Rails 실무 경험 부재는 일부 감점 요인.
  - **도메인 (`68`)**: 글로벌 대규모 SaaS 및 실시간 문서 협업·플랫폼 확장성 관점의 엔지니어링 접점은 있으나, EdTech 도메인 자체는 지원자의 기존 EV 충전/IoT·결제/원장·이커머스·옵저버빌리티 경력과 직접 겹치지는 않음.
- **`teddy-resume` 최적 어필 포인트**: csms-gw 고동시성 게이트웨이(폭주 실패 3,414→0건·메모리 50% 절감) + 8개 마이크로서비스 OpenTelemetry 추적 및 클라우드 비용 85% 절감 + Kakao Style Kafka/대규모 플랫폼 아키텍처 리딩
- **종합 코멘트**: 글로벌 수천만 유저를 다루는 오클랜드 대표 EdTech 스케일업의 Staff 포지션으로, Java·TypeScript·GCP·Kafka 스택 교집합과 Green List Tier 1(261313) 연봉 충족 가능성이 매우 높습니다. 다만 월·수·금 주 3일 고정 출근 하이브리드와 EdTech 도메인·Rust/Rails 일부 스택 차이는 지원 시 고려해야 할 요소입니다.

### #30. [Centrapay — Infrastructure & Platform Engineer / Backend Engineer](https://centrapay.workable.com/) (종합 `77.9`점 · `미검증(ATS)`)

- **검증 링크**: [https://centrapay.workable.com/](https://centrapay.workable.com/)
- **근무지**: Auckland / Wellington / Christchurch / Remote (New Zealand)
- **Green List Tier 1 판정**: 🟡 가능/협상 (Possible) · INZ 공인고용주 유력 (ANZSCO `261313`)
- **예상 기본급**: `NZD 145,000–NZD 175,000 (공고 미공개, NZ 핀테크 시니어/플랫폼 추정)`
- **비자·이주 메모**: 해외 테크 인재 채용 이력과 핀테크 업력을 고려할 때 AEWV 인증 기업일 가능성이 높으나(findvisasponsors 등 언급), INZ 공식 등록부 직접 확인이 필요합니다. Green List Tier 1 임금 하한(주 40시간 기준 NZD 151,424 / 주 37.5시간 기준 NZD 141,960) 대비 추정 밴드(NZD 145k~NZD 175k) 하단이 40시간 기준에 걸쳐 있어, 9.5년+ 시니어/스태프 경력으로 NZD 152k 이상 기본급 협상이 관건입니다.
- **6대 항목 개별 평가**:
  - **재택 유연성 (`86`)**: Workable 등 채용 공고에서 오클랜드·웰링턴·크라이스트처치 및 뉴질랜드 전역 원격(Remote)/하이브리드 근무를 공식 지원합니다. 다만 글로벌 빅테크(Canva·Atlassian 등) 수준의 해외 원격 근무 주간(work-from-abroad) 제도는 확인되지 않았습니다.
  - **연차·휴가 (`65`)**: NZ 법정 기본 휴가(연차 4주=20일, 병가 10일, 공휴일 11일, KiwiSaver) 기준은 확인되나, 5주 연차나 추가 웰빙·생일·연말 유급 셧다운 휴가 등 별도 플러스 요인은 공고상 공개 확인되지 않았습니다.
  - **회사 평점 (`68`)**: Glassdoor 및 Seek Company Reviews에서 약 100~250명 규모 비상장 스타트업 특성상 표본 부족으로 공식 집계 평점이 확인되지 않았습니다. 대신 채용 공고 기준 높은 엔지니어링 오너십과 정기 피드백 문화가 확인되나, 검증된 재직자 평점 부재를 반영해 보수적으로 산정했습니다.
  - **커리어 향상 (`78`)**: BNZ(Payap)와 협업하는 NZ 대표 디지털 결제·오픈뱅킹 핀테크로, 'You build it, you run it, you own it' 오너십 문화와 카오스 엔지니어링·리전 DR·AI 하네스(Claude Code/Cursor) 등 현대적 플랫폼 성숙도가 높습니다. 다만 약 100~250명 규모의 NZ 내수 중심 비상장 기업으로 글로벌 빅테크 대비 네임밸류 및 Staff/Principal 승진 트랙의 대외 인지도는 다소 제한적입니다.
  - **기술스택 (`84`)**: 채용 키워드(Go, TypeScript, Java/Kotlin, Spring Boot, Kafka, Kubernetes, AWS)와 실제 인프라·플랫폼 공고 스택(AWS, Kubernetes, Terraform, OpenTelemetry, Honeycomb, Node.js, DynamoDB, Redis, Vue.js, Claude Code/Cursor)을 종합하면 Kubernetes·OpenTelemetry·Redis·TypeScript·AI 개발 하네스 및 폴리글롯 백엔드 역량이 잘 맞습니다. 다만 주력 클라우드가 GCP가 아닌 AWS이며 Terraform·DynamoDB·Node.js/Vue 비중이 높아 일부 스택 적응이 필요합니다.
  - **도메인 (`94`)**: 디지털 결제 인프라, 결제 토큰, 디지털 월렛, 오픈뱅킹(BNZ Payap) 도메인에 더해 플랫폼/인프라 신뢰성(부하 테스트, DR, OpenTelemetry 관측성)까지 담당하는 포지션입니다. 후보자의 VoltUp 멀티 PG 결제·원장 분리·포인트 월렛(Hold-Confirm-Release) 구축 경험 및 Go 게이트웨이·백필·OTel 추적 경험과 정면으로 부합합니다.
- **`teddy-resume` 최적 어필 포인트**: Multi-PG Payment Platform (AUTHORIZED DB Lock, Ledger Separation, Point Wallet Hold-Confirm-Release) + csms-gw Surge Resilience & OpenTelemetry Tracing (8 Microservices)
- **종합 코멘트**: 결제·디지털 월렛·오픈뱅킹 및 플랫폼·관측성(OTel) 도메인 정합성이 매우 뛰어나며, NZ 전역 원격 유연성과 현대적 엔지니어링 문화가 강점인 포지션입니다. 다만 실제 채용 공고상 Node.js·AWS·Terraform 비중과 연봉 상단(NZD 72.80/hr 충족 여부), INZ 인증 및 추가 복지는 초기 인터뷰에서 반드시 확인이 필요합니다.

---

## 5. 뉴질랜드 개발자 채용 공고 100개 전수 평가 일람표 (#001 ~ #100)

| 순위 | 총점 | 오픈상태 | 기업명 | 포지션 (클릭 시 이동) | 지역 | Tier 1 | 예상 기본급 | 재택 | 연차 | 평점 | 성장 | 스택 | 도메인 | 핵심 평가 코멘트 |
| :---: | :---: | :---: | :--- | :--- | :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | **89.3** | 🔵ATS보드확인(해당직무마감) | Xero | [Senior / Lead / Principal Software Engineer](https://jobs.ashbyhq.com/xero) | Auckland / Wellington, New Zealand | 🟢 유력 | Senior: NZD 140,000–NZD 170,000 base (NZD 150k–NZD 185k+ TC) / Lead: NZD 170,000–NZD 215,000 base (NZD 180k–NZD 235k+ TC) / Principal: NZD 210,000–NZD 270,000+ base (NZD 230k–NZD 290k+ TC) | 92 | 96 | 76 | 90 | 76 | 91 | Xero는 INZ 인증 고용주이자 Green List Tier 1 임금 기준(시간당 NZD 72.80)을 Senior 상위~Lead/Principal 밴드에서 안정적으로 충족하며, 연간 38일 수준의 파격적인 휴가와 연 90일 글로벌 원격근무 등 뉴질랜드 최고 수준의 근무 환경을 제공합니다. 주력 백엔드가 C#/.NET 및 AWS 중심이라는 점은 보완이 필요하지만, 폴리글랏 마이크로서비스 문화(Java·Go·TypeScript·React·K8s)와 결제·원장·대사 도메인의 높은 적합도를 고려할 때 9.5년 차 백엔드·플랫폼 시니어/리드 포지션으로 매우 유력한 지원 대상입니다. |
| 2 | **87.1** | 🟢실시간오픈(직행) | Xero | [Senior Full Stack Engineer - AI Harness (MyXero / Identity & Platform Group)](https://jobs.ashbyhq.com/xero/9f47da32-dd07-46ea-94ea-1e77d661af92) | New Zealand (Remote / Hybrid - Auckland or Wellington) | 🟢 유력 | NZD 145,000–NZD 165,000+ (시장 범위 NZD 125k–NZD 210k+ NZD, RSU/복리후생 포함) | 90 | 95 | 75 | 90 | 68 | 92 | Xero의 AI 하네스·검증 루프·모놀리스 분리 과제는 후보자의 Voltbot 기반 AI 에이전트 검증 및 대규모 마이크로서비스 분리 역량과 매우 잘 맞으며, NZ 최상위권 유연근무·휴가·비자 스폰서십을 갖췄습니다. 다만 주력 백엔드가 C#/.NET 및 SQL Server 기반이므로 해당 스택 적응 의사를 어필해야 하며, RSU를 제외한 순수 기본급이 Green List Tier 1 기준(NZD 141,960~NZD 151,424+)을 넘는지 오퍼 단계에서 확인이 필요합니다. |
| 3 | **86.0** | ⏸현재NZ엔지니어0건 | Lightspeed (Vend NZ) | [Senior Staff Software Engineer](https://www.lightspeedhq.com/careers/openings/) | Auckland, New Zealand | 🟢 유력 | NZD 160,000 – NZD 210,000+ base (+ RSU/보너스 별도) | 86 | 83 | 72 | 88 | 76 | 91 | 글로벌 클라우드 커머스·POS 도메인과 Go 기반 분산 아키텍처, 연봉(NZD 160k~NZD 210k+) 및 이주·비자 지원 면에서 Green List Tier 1 직행과 Staff 레벨 커리어 확장에 매우 유리한 포지션입니다. 다만 코어 레거시에 PHP 등이 혼재되어 있고 인수 이후 조직 재편에 따른 전사 평점(3.3~4.0/5.0) 변동성이 있어 팀별 기술 스택과 업무 방식을 인터뷰에서 확인하는 것이 좋습니다. |
| 4 | **84.8** | 미검증(커리어홈) | Tapestry (Alphabet) | [Staff Backend Software Engineer](https://x.company/projects/tapestry/) | New Zealand (Global remote/hybrid components) | 🟡 가능 | NZD 180,000 - NZD 240,000+ (Staff급 추정, 공고 미기재) | 74 | 78 | 86 | 95 | 90 | 95 | 전력망 AI 데이터 플랫폼이라는 도메인·GCP/Go/Java 기술 스택·Staff IC 커리어 성장성 모두 후보자의 EV 충전기 CSMS 및 대규모 분산 백엔드 경력과 최상급 궁합을 보입니다. 다만 Alphabet X 분사 법인 특성상 핵심 엔지니어링 허브가 미국 마운틴뷰에 있고 NZ 현지 INZ 인증 고용주(AEWV) 직접 스폰서십 또는 EOR 계약 여부가 불확실하므로 실제 NZ 비자 지원 가능 여부를 먼저 확인해야 합니다. |
| 5 | **84.2** | 🟢실시간오픈(직행) | Halter | [Lead Software Engineer - Platform](https://jobs.ashbyhq.com/halter/f8b4cf6e-78d0-46ea-af8a-01dd9a8d9893) | Auckland, New Zealand | 🟢 유력 | NZD 195,000 - NZD 230,000+ (base, Lead급 추정; Senior급 NZD 195k+ 확인) | 40 | 90 | 80 | 92 | 84 | 92 | Halter의 Lead Platform 포지션은 대규모 IoT 연결 안정화, OpenTelemetry 관측성, Voltbot AI DX 구축 경험을 모두 보유한 후보자와 직무·도메인 적합도가 최상위권이며 INZ 인증 고용주 및 NZD 195k+ 급여로 Green List Tier 1 영주권 요건도 확실히 충족합니다. 다만 오클랜드 오피스 중심(사실상 100% 출근) 근무 정책과 빠른 스케일업 특유의 높은 업무 강도는 워라밸·원격 근무 선호도와 상충하므로 사전 감안이 필요합니다. |
| 6 | **84.0** | 🟢실시간오픈(직행) | Partly | [Senior / Principal Engineer](https://jobs.ashbyhq.com/partly.com/df4e71dc-d727-44c3-92c6-04c4c6ca27c4) | Auckland, New Zealand | 🟢 유력 | NZD 145,000 - NZD 195,000+ (Senior ~NZD 140k-NZD 170k, Principal ~NZD 165k-NZD 200k+ + equity) | 68 | 65 | 72 | 88 | 90 | 88 | Partly의 핵심 스택(Go·TypeScript·Kubernetes·AI/LLM)과 자동차 부품 카탈로그 매칭 도메인이 Teddy의 카카오스타일 N:M 매칭, Voltbot AI 플랫폼, Go 분산 시스템 경험과 매우 높은 시너지를 냅니다. INZ 공인 고용주(AEWV) 및 해외 이주 지원이 확인되어 Green List Tier 1 유력 후보이나, 하이브리드 근무 및 오퍼 시 스톡옵션 제외 기본급 NZD 151,424/년(NZD 72.80/hr) 이상 확보 여부를 확인해야 합니다. |
| 7 | **83.5** | 미검증(커리어홈) | ASB Bank | [Senior Software Engineer (Digital Banking / Lend & Protect)](https://www.asb.co.nz/) | Auckland, New Zealand | 🟢 유력 | NZD 140,000–NZD 170,000+ (ASB 시니어 기본급 조사치 NZD 130k–NZD 165k+ 및 디지털 스쿼드 추정 밴드 NZD 145k–NZD 180k+) | 72 | 90 | 77 | 78 | 78 | 88 | ASB Bank는 INZ 공인 고용주 지위와 5주 유급휴가·금융 도메인 적합성(결제·원장 정합성 경험)을 갖춘 안정적인 Tier 1 영주권 스폰서 후보이며, 9.5년 차 시니어 기본급 협상 시 시급 NZD 72.80 이상 기준도 충족 가능성이 높습니다. 다만 Java·Kotlin·React 중심 디지털 스쿼드 포지션인지(.NET·Azure 비중 확인 필요)와 오클랜드 하이브리드 출근 및 은행권 관료주의 문화를 감안해 지원·협상하는 전략이 적합합니다. |
| 8 | **83.4** | ⏸현재공고0건 | Sharesies | [Staff Engineer](https://www.sharesies.nz/careers) | Wellington / Auckland / Remote (New Zealand) | 🟢 유력 | NZD 160,000–NZD 200,000+ | 84 | 68 | 78 | 87 | 72 | 90 | 뉴질랜드 대표 핀테크 기업으로서 결제·원장 분리·대사 시스템 및 TypeScript/React 기반의 Staff 엔지니어 도메인 적합성과 Green List Tier 1 연봉 기준(NZD 72.80/hr 이상)을 모두 무난히 충족합니다. 다만 주력 백엔드가 Kotlin/Go가 아닌 Python·C# 중심인 점과 일반 공고의 현지 취업권(Work Rights) 요구 조건은 오프쇼어 지원 시 인사팀(P&X)을 통해 AEWV 비자 스폰서십 가능 여부를 사전 확인해야 합니다. |
| 9 | **83.0** | 🟢실시간오픈(직행) | Trade Me | [Senior Full Stack Developer / Engineer (Platforms)](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/301?c=trademe) | Auckland / Wellington, New Zealand (Hybrid) | 🟢 유력 | NZD 145,000 – NZD 175,000+ (Senior Full Stack / Platforms 기준, 스톡옵션 없이 기본급+KiwiSaver 중심) | 80 | 70 | 88 | 84 | 68 | 91 | Trade Me의 마켓플레이스 검색·카탈로그 인프라와 사내 플랫폼 도구 구축 역할은 카카오스타일·와탭랩스·볼트업 경력과 도메인·플랫폼 역량 면에서 최상급으로 맞물립니다. 다만 주 백엔드가 C#/.NET 기반이므로 지원 시 GCP·Kafka·TypeScript·대규모 플랫폼 엔지니어링 강점을 전면에 내세우고 연봉 밴드 상단(NZD 151.5k+ @ 40h) 협상이 필요합니다. |
| 10 | **82.8** | 🔵ATS보드확인(해당직무마감) | Xero | [Senior Engineer - Product & Tech: Operations](https://jobs.ashbyhq.com/xero) | Auckland / New Zealand (Hybrid) | 🟡 가능 | NZD 130,000 - NZD 165,000 base (Total Comp 평균 약 NZD 155,000 - NZD 165,000, Senior 상위 밴드 최대 NZD 180,000+ 포함) | 80 | 96 | 79 | 86 | 82 | 92 | 후보자의 Voltbot 사내 AI 에이전트 플랫폼 및 운영·DX 자동화 경험이 Xero Global P&T Operations 직무와 매우 잘 맞물리며, 복지·휴가 및 오클랜드 기술 브랜드 가치도 최상위권입니다. 다만 Green List Tier 1은 보너스·주식을 제외한 기본급 기준(주 40시간 NZD 151,424 / 37.5시간 NZD 141,960 이상)이므로 오퍼 협상 시 기본급 상단(NZD 152k+) 확보와 Python/TypeScript 중심 스택 어필이 핵심입니다. |
| 11 | **82.6** | 🟢실시간오픈(직행) | Halter | [Senior Software Engineer - Data Platforms](https://jobs.ashbyhq.com/halter/816a3d75-bb2c-4ee9-977d-92b69f871fed) | Auckland, New Zealand | 🟢 유력 | NZD 150,000 - NZD 180,000+ (공고상 비공개, 오클랜드 시니어 데이터 플랫폼 시장가 기준) | 45 | 90 | 86 | 88 | 76 | 90 | 대규모 IoT 하드웨어 텔레메트리(VoltUp)와 AWS Athena 기반 데이터 파이프라인(카카오스타일) 경험을 동시에 어필할 수 있고, INZ 인증 고용주로서 비자·리로케이션 지원과 그린리스트 Tier 1 충족 가능성이 높은 유망 포지션입니다. 다만 오클랜드 본사 Office-First 근무 형태와 빠른 스타트업 업무 강도, 그리고 dbt·Airflow·Glue 중심의 데이터 레이크하우스 비중을 감안해 지원 전략을 맞추는 것이 좋습니다. |
| 12 | **81.1** | 🔵채용포털확인 | Air New Zealand | [Principal Platform Engineer](https://careers.airnewzealand.co.nz/jobs) | Auckland CBD, New Zealand | 🟢 유력 | NZD 160,000 - NZD 210,000+ | 66 | 68 | 80 | 84 | 78 | 86 | 뉴질랜드 대표 항공사(Air NZ)의 Principal Platform Engineer 포지션으로, 예상 연봉(NZD 160k~NZD 210k+)과 직무 코드(261313) 모두 Green List Tier 1 영주권 기준을 여유 있게 충족합니다. 테디의 OpenTelemetry 멀티서비스 관측성 표준화·FinOps 절감 및 K8s/CI/CD 아키텍처 역량과 궁합이 매우 좋으나, 주 3일 오클랜드 출근 하이브리드와 AWS/Azure 중심 클라우드·대기업 문화는 감안해야 합니다. |
| 13 | **80.8** | 미검증(커리어홈) | Vector Limited | [Full Stack Lead / Senior Full-Stack Engineering Leader](https://www.vector.co.nz/careers) | Auckland, New Zealand | 🟢 유력 | NZD 150,000 - NZD 185,000+ (Auckland Lead / Engineering Leader) | 70 | 68 | 82 | 78 | 74 | 91 | 에너지·스마트그리드 도메인(91점)과 Green List Tier 1 요건(INZ 인증 고용주 및 NZD 155k+ 예상 연봉) 부합도가 매우 높아 뉴질랜드 영주권 직행 타깃으로 매력적인 시니어/리드 포지션입니다. 다만 백엔드 주력이 GCP/Kotlin·Go 대신 AWS 서버리스/Node.js·TypeScript 생태계이고 오클랜드(Newmarket) 하이브리드 출근이 요구되므로, TS/React 풀스택 및 대규모 에너지 IoT 아키텍처 강점을 전면에 내세워 지원하는 전략이 적합합니다. |
| 14 | **80.6** | 🔵채용포털확인 | Air New Zealand Digital | [Senior Software Engineer (Microservices)](https://careers.airnewzealand.co.nz/jobs) | Auckland, New Zealand (Hybrid) | 🟢 유력 | NZD 145,000 - NZD 170,000+ (base, Auckland Senior band) | 65 | 68 | 84 | 82 | 90 | 70 | Java·Spring Boot·Kafka 기반 마이크로서비스와 AI 네이티브 워크플로우가 후보자의 핵심 강점과 정확히 일치하며, INZ 공인 고용주(AEWV) 및 Green List Tier 1(261313) 요건 충족 가능성도 높습니다. 다만 주 3일 출근 하이브리드와 기본 4주 연차(항공 혜택 및 유상 휴가 구매 별도)는 평이한 수준이므로 오퍼 시 주 40시간 기준 연봉 NZD 151,424 이상 확보 여부가 핵심입니다. |
| 15 | **80.4** | 🟢실시간오픈(직행) | Halter | [Senior Software Engineer - Product & Engineering / Go-to-Market](https://jobs.ashbyhq.com/halter/47506f11-a952-4b34-9672-75195b50566c) | Auckland, New Zealand | 🟢 유력 | NZD 150,000 - NZD 200,000+ (plus ESOP) | 45 | 88 | 78 | 90 | 82 | 76 | 뉴질랜드 대표 유니콘 기업이자 연봉·복지·비자 스폰서십 조건이 Green List Tier 1 기준을 넉넉히 충족하는 매력적인 시니어 포지션입니다. 다만 오클랜드 본사 중심의 오피스 퍼스트(Office-first) 근무 문화와 빠른 스케일업 업무 강도가 예상되므로, 원격근무 유연성 선호도와 워크라이프 밸런스 기준을 함께 고려해야 합니다. |
| 16 | **80.0** | ⏸현재공고0건 | Sharesies | [Senior Software Engineer](https://www.sharesies.nz/careers) | Wellington / Auckland / Remote (New Zealand) | 🟡 가능 | NZD 140,000–NZD 170,000+ (market est. NZD 130,000–NZD 175,000+) | 88 | 78 | 75 | 84 | 78 | 92 | 핀테크 원장 분리·대규모 트랜잭션 처리 도메인 적합도가 매우 높고 TypeScript/React 및 NZ 내 유연 원격근무 환경도 우수합니다. 다만 공고 키워드상 Python/C# 비중 확인과 함께 Green List Tier 1 기준(NZD 151,424/년@40h) 충족 연봉 협상 및 AEWV 비자 스폰서십 여부를 초기 스크리닝에서 확정해야 합니다. |
| 17 | **80.0** | 🟢실시간오픈(직행) | Trade Me | [Principal Software Engineer](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/254?c=trademe) | Auckland / Wellington, New Zealand (Hybrid) | 🟢 유력 | NZD 155,000 - NZD 195,000+ / year (NZ Principal Software Engineer 기준) | 78 | 72 | 80 | 84 | 62 | 88 | Trade Me는 INZ 공인 고용주이자 Principal 연봉 밴드(NZD 155k–NZD 195k+)가 기준치(NZD 72.80/hr)를 넉넉히 상회해 Green List Tier 1 영주권 경로가 매우 확실하며, 커머스·결제·플랫폼 도메인 일치도 또한 뛰어납니다. 다만 주 2일 오피스 앵커 데이(Auckland/Wellington 하이브리드)와 공고의 .NET/C# 중심 기술 스택이 주력인 Kotlin/Java·GCP 기반 경력과 직접 겹치지 않아 Go 및 아키텍처 리딩 강점을 통한 폴리글랏 설득이 관건입니다. |
| 18 | **79.6** | 🔵ATS보드확인(해당직무마감) | Xero | [Senior Platform Engineer / Senior Engineer (Product Platforms)](https://jobs.ashbyhq.com/xero) | Wellington / Auckland, New Zealand (Hybrid or Remote NZ) | 🟡 가능 | NZD 140,000 - NZD 170,000 base/year (Levels.fyi 기준 총보상 평균 ~NZD 155,000 - NZD 165,000+ NZD) | 88 | 95 | 76 | 87 | 68 | 88 | Xero Product Platforms는 모놀리스의 분산 서비스 전환과 Kubernetes 기반 플랫폼 역량을 강하게 요구해 테디의 CSMS 서비스 격리·GKE/Istio·결제/원장 경험과 도메인 궁합이 뛰어나며, 28일 이상의 휴가·웰빙데이와 유연근무·AEWV 비자 스폰서십이 큰 강점입니다. 다만 주력 스택이 C#/.NET·AWS(스택 무관 채용 기조로 완화)이고 NZ 시니어 기본급(NZD 140k~NZD 170k) 하단이 40시간 기준 Green List Tier 1(NZD 151,424)에 걸쳐 있어 오퍼 시 NZD 152k+ 기본급 협상이 필요합니다. |
| 19 | **79.5** | 🟢실시간오픈(직행) | Tracksuit | [Senior Site Reliability Engineer](https://jobs.ashbyhq.com/tracksuit/77e7957b-fe8d-446f-b1c0-033ebf036dc9) | Auckland, New Zealand | 🟡 가능 | NZD 150,000 – NZD 190,000/yr | 74 | 72 | 90 | 84 | 83 | 88 | 옵저버빌리티·플랫폼 신뢰성·AI 에이전트/MCP 인프라라는 역할이 테디의 OpenTelemetry/FinOps, WhaTap APM, Voltbot 에이전트 플랫폼 이력과 매우 잘 맞고 급여 밴드(NZD 150k~NZD 190k)도 Green List Tier 1 기준을 충족할 가능성이 높습니다. 다만 주력 클라우드가 GCP에서 AWS 중심으로 전환되며, SRE 직무명이 INZ ANZSCO 261313(Software Engineer) 및 인증 고용주 스폰서십 요건을 충족하는지 사전 확인이 필요합니다. |
| 20 | **79.2** | ⏸현재NZ엔지니어0건 | Lightspeed (Vend NZ) | [Staff Site Reliability Engineer](https://www.lightspeedhq.com/careers/openings/) | Auckland, New Zealand | 🟡 가능 | NZD 160,000 - NZD 200,000+ (base, + equity/RSUs) | 84 | 84 | 72 | 85 | 78 | 88 | Staff SRE 연봉 수준이 Green List Tier 1 임금 기준(NZD 72.80/hr)을 상회하고 연 60일 글로벌 원격근무·비자/이주 지원 등 조건이 우수하나, SRE 직무가 INZ ANZSCO 261313(Software Engineer)으로 인정되도록 직무기술서 확인이 필요합니다. 후보자의 OpenTelemetry 관측성·FinOps 절감, Go 기반 대규모 동시성 제어, 무중단 DB 전환 역량이 Lightspeed의 클라우드 커머스 인프라 신뢰성 과제와 매우 잘 부합합니다. |
| 21 | **79.2** | 🔵ATS포털 | Kiwibank | [Software Engineer / Senior Software Engineer (Java, Spring Boot, React)](https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople) | Wellington / Hybrid, New Zealand | 🟡 가능 | NZD 105,000–NZD 140,000 (Mid) / NZD 140,000–NZD 170,000+ (Senior base, excluding 3–4% KiwiSaver) | 68 | 84 | 83 | 72 | 91 | 90 | Java/Spring Boot/Kotlin 및 React 풀스택과 결제·원장 도메인 경험이 Kiwibank의 코어 뱅킹 현대화 수요와 매우 잘 맞으며 연 24일 수준의 실질 휴가 복지도 우수합니다. 다만 SE/Senior SE 겸용 공고이므로 Green List Tier 1(주 40시간 기준 NZD 151,424 이상) 충족을 위해 Senior 상위 밴드 오퍼가 필수적이며, 웰링턴 하이브리드 출근 및 해외 지원자 비자 심사 장벽을 확인해야 합니다. |
| 22 | **78.9** | 🔵ATS포털 | Kiwibank | [Senior Platform Engineer](https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople) | Wellington / Auckland (Hybrid) | 🟡 가능 | NZD 140,000 - NZD 170,000+ (base) | 76 | 86 | 80 | 76 | 84 | 88 | Kiwibank Senior Platform Engineer는 테디의 Kubernetes·ArgoCD·Go·옵저버빌리티(OTel/FinOps) 및 금융·결제 도메인 역량과 매우 잘 부합하며, 웰빙데이 4일을 포함한 복지와 유연근무 수준도 우수합니다. 다만 Green List Tier 1 적용을 위해 직무 기술서상 ANZSCO 261313(Software Engineer) 매핑과 시급 NZD 72.80 이상(NZD 141,960@37.5h / NZD 151,424@40h) 충족 및 해외 지원자 스폰서십 여부를 사전 확인해야 합니다. |
| 23 | **78.7** | SEEK검색 | AI-Forward Fintech Scale-Up / Emerge (via Humankind) | [Senior Backend Engineer](https://www.seek.co.nz/jobs?keywords=AI-Forward+Fintech+Scale-Up+%2F+Emerge+%28via+Humankind%29+Senior+Backend+Engineer) | Auckland CBD, New Zealand (Hybrid) | 🟡 가능 | NZD 145,000–NZD 175,000 (공고 미기재, 오클랜드 시니어 Kotlin/Spring Boot 핀테크 시장 밴드 추정) | 68 | 65 | 68 | 82 | 94 | 95 | 실제 채용 주체는 오클랜드 기반 핀테크 스케일업 Emerge(emerge.nz)로 보이며, Kotlin·Spring Boot·PostgreSQL 스택과 실시간 결제/원장/AI 엔지니어링 도메인이 후보자 경력과 최상위 수준으로 일치합니다. 다만 소규모 스케일업 특성상 INZ Accredited Employer 등록 여부, 해외 비자 스폰서십 지원, 시급 NZD 72.80(연 NZD 151,424 @ 40h) 이상 연봉 보장 여부를 Humankind 리크루터에게 가장 먼저 확인해야 합니다. |
| 24 | **78.5** | 미검증(커리어홈) | Immersve | [Backend / Senior Software Engineer](https://www.immersve.com/careers) | Remote / New Zealand-anchored (Auckland HQ) | 🟡 가능 | NZD 120,000–NZD 165,000+ (광고된 중·시니어 TypeScript/Node.js 구간 NZD 90k–NZD 130k, 시니어 결제 인프라 기준 NZD 145k–NZD 180k+ 추정) | 92 | 85 | 68 | 78 | 76 | 90 | Immersve의 카드 발급·임베디드 결제 인프라는 후보자의 멀티 PG 결제 승인 락·원장 분리 경험 및 Go/TypeScript/K8s 역량과 도메인·기술 적합도가 매우 높고 NZ 전역 풀리모트 환경도 우수합니다. 다만 소규모(2022년 설립) 핀테크 특성상 INZ 인증 고용주(AEWV) 보유 여부와 해외 비자 스폰서십이 미확인 상태이며, 일부 광고된 급여 밴드(NZD 90k–NZD 130k)가 Green List Tier 1 기준(주 40시간 기준 NZD 151,424 / 37.5시간 기준 NZD 141,960)에 미달할 수 있어 시니어 레벨 연봉 협상 및 비자 지원 확인이 필수적입니다. |
| 25 | **78.5** | 미검증(커리어홈) | Crimson Education (Revision Village) | [Senior Software Engineer, Platform (Revision Village)](https://www.crimsoneducation.org/nz/careers) | Auckland / Remote, New Zealand | 🟡 가능 | Not stated in listing; NZ Senior Platform market benchmark ~NZD 145,000–NZD 180,000+ (est.) | 88 | 65 | 72 | 82 | 85 | 88 | AI 코딩 에이전트 워크플로우, CI/CD 자동화 및 관측성(Observability)을 다루는 플랫폼 엔지니어 역할로 후보자의 Voltbot·OpenTelemetry·WhaTap 이력과 핵심 도메인 적합도가 매우 높습니다. 다만 연봉·INZ 인증·해외 비자 스폰서십 여부와 AWS/Terraform/Node.js 중심 스택 비중을 채용 초기 단계에서 명확히 확인하는 것이 좋습니다. |
| 26 | **78.4** | ⏸현재공고0건 | Auror | [Staff Software Engineer (Auror Subject Recognition / ASR)](https://apply.workable.com/auror/) | Auckland, New Zealand (Remote-in-NZ flexibility) | 🟢 유력 | NZD 150,000 – NZD 175,000/yr base + NZD 5,500 annual bonus + employee share scheme | 88 | 95 | 76 | 88 | 56 | 65 | 오클랜드 기반 글로벌 스케일업의 Staff 포지션으로 주 4.5일제·연 10일 웰니스 휴가·NZ 리모트 유연성과 Green List Tier 1을 충족하는 처우(NZD 150k~NZD 175k)가 매우 매력적입니다. 다만 핵심 백엔드·클라우드가 C#/.NET Core·Azure 및 Computer Vision 중심이라 Kotlin/Go·GCP 강점과의 기술 스택 괴리를 React/TS 및 엣지-클라우드 대규모 분산 시스템 역량으로 보완 어필해야 합니다. |
| 27 | **78.2** | 🔵채용포털확인 | Air New Zealand Digital | [Senior Customer Identity Engineer](https://careers.airnewzealand.co.nz/jobs) | Auckland, New Zealand (Hybrid) | 🟢 유력 | NZD 145,000 - NZD 170,000+ (공고 비공개, 오클랜드 시니어 보안·CIAM 엔지니어 시장 기준) | 65 | 70 | 83 | 78 | 84 | 68 | INZ 인증 고용주(AEWV)이자 Java 백엔드 기반 시니어 직무로 그린 리스트 Tier 1 요건을 충족할 가능성이 높고, 9.5년 이상의 Java/분산 시스템 및 PKI 인증 경험이 강점으로 작용합니다. 다만 주 3일 오클랜드 출근 하이브리드·24/7 온콜이 요구되며 공고상 해외 리로케이션/비자 스폰서 및 급여(NZD 151,424+/yr 기준) 확정이 필요하므로 초기 인터뷰에서 확인해야 합니다. |
| 28 | **78.1** | 미검증(ATS) | Kraken (Octopus Energy Group) | [Senior Backend / Platform Engineer (Distributed / Remote)](https://jobs.lever.co/octoenergy) | Remote / Distributed (NZ / APAC / Global) | 🟡 가능 | NZD 140,000 – NZD 180,000+ / yr (공고 미공개; NZ 시니어 기준 추정, Kraken 기본급은 동종 빅테크 대비 중~하위권 성향) | 90 | 68 | 78 | 86 | 68 | 95 | EV 충전·그리드와 결제 원장·GraphQL 경험을 동시에 살릴 수 있는 최상위 클린테크 도메인 및 풀 리모트 포지션이나, 주력 스택이 Python/Django·AWS·Terraform이라 언어/클라우드 전환 비용이 존재합니다. 분산 리모트(NZ/APAC/Global) 공고 특성상 Octopus Energy NZ 현지 법인 직접 고용을 통한 INZ AEWV 스폰서십 가능 여부와 연봉 NZD 151,424(시급 NZD 72.80) 이상 보장 여부를 반드시 선확인해야 합니다. |
| 29 | **78.0** | ⏸현재엔지니어0건 | Kami | [Staff Software Engineer](https://ats.rippling.com/kami/jobs) | Auckland, New Zealand (Parnell, Hybrid) | 🟢 유력 | NZD 160,000 – NZD 200,000+ (추정, 공고 미기재) | 65 | 65 | 74 | 88 | 82 | 68 | 글로벌 수천만 유저를 다루는 오클랜드 대표 EdTech 스케일업의 Staff 포지션으로, Java·TypeScript·GCP·Kafka 스택 교집합과 Green List Tier 1(261313) 연봉 충족 가능성이 매우 높습니다. 다만 월·수·금 주 3일 고정 출근 하이브리드와 EdTech 도메인·Rust/Rails 일부 스택 차이는 지원 시 고려해야 할 요소입니다. |
| 30 | **77.9** | 미검증(ATS) | Centrapay | [Infrastructure & Platform Engineer / Backend Engineer](https://centrapay.workable.com/) | Auckland / Wellington / Christchurch / Remote (New Zealand) | 🟡 가능 | NZD 145,000–NZD 175,000 (공고 미공개, NZ 핀테크 시니어/플랫폼 추정) | 86 | 65 | 68 | 78 | 84 | 94 | 결제·디지털 월렛·오픈뱅킹 및 플랫폼·관측성(OTel) 도메인 정합성이 매우 뛰어나며, NZ 전역 원격 유연성과 현대적 엔지니어링 문화가 강점인 포지션입니다. 다만 실제 채용 공고상 Node.js·AWS·Terraform 비중과 연봉 상단(NZD 72.80/hr 충족 여부), INZ 인증 및 추가 복지는 초기 인터뷰에서 반드시 확인이 필요합니다. |
| 31 | **77.8** | 🟢실시간오픈(직행) | Halter | [Lead React Native Engineer](https://jobs.ashbyhq.com/halter/05147ed1-97bc-4047-97af-fa32cad7d627) | Auckland, New Zealand | 🟢 유력 | NZD 150,000 – NZD 190,000 / year + ESOP | 38 | 90 | 75 | 86 | 72 | 84 | INZ 인증 고용주로서 해외 비자 스폰서십·이주 지원이 적극적이고 연봉(NZD 150k~NZD 190k)과 무제한 연차 등 보상·그린리스트 Tier 1 요건이 매우 우수합니다. 다만 오클랜드 HQ 대면 출근(Office-first) 및 고강도 스타트업 문화와, Flutter/웹 React 중심 경력 대비 Lead급 React Native 네이티브·오프라인 아키텍처 심층 검증이 핵심 변수입니다. |
| 32 | **77.6** | 미검증(커리어홈) | ASB Bank | [Senior Software Engineer (Payments Tribes / Core Transactional Infrastructure)](https://www.asb.co.nz/) | Auckland, New Zealand | 🟡 가능 | NZD 130,000 - NZD 165,000+ (Senior base/year) | 70 | 64 | 77 | 78 | 88 | 94 | ASB Bank의 Payments Tribes 시니어 엔지니어 포지션은 Kotlin/Java/Spring Boot 백엔드 스택과 다중 PG 결제·원장 분리·대사 배치 도메인 경험이 맞물리는 매우 높은 적합도의 공고입니다. 다만 주 40시간 기준 Green List Tier 1 임금 하한(NZD 151,424)을 넘기려면 시니어 밴드(NZD 130k~NZD 165k+) 상단 협상과 해외 AEWV 스폰서십 가능 여부 확인이 선행되어야 합니다. |
| 33 | **77.1** | 🟢실시간오픈(직행) | Tracksuit | [Senior Full Stack Engineer](https://jobs.ashbyhq.com/tracksuit/de9c5173-1ff3-46c8-8619-1cc03f47bdc2) | Auckland, New Zealand | 🟡 가능 | NZD 144,000 – NZD 200,000 / year (approx. NZD 69.23–NZD 96.15/hr @ 40h, ~NZD 73.85–NZD 102.56/hr @ 37.5h; 9.5+ YoE 기준 상단 오퍼 기대) | 76 | 94 | 75 | 82 | 80 | 76 | 연 6주(30일) 유급 휴가와 NZD 144K~200K 연봉 밴드, TypeScript·AI-native 워크플로우 중심 스택이 강점이며 테디의 React/TS 대시보드 및 Voltbot AI 에이전트 실전 경험과 잘 맞물립니다. 다만 주력 백엔드가 Node.js/TS 중심이고 INZ 인증 고용주 여부 및 오프쇼어 비자 스폰서십 가능 여부는 채용팀 확인이 필요합니다. |
| 34 | **77.0** | 미검증(커리어홈) | One New Zealand (One NZ) | [Core Network DevOps Principal Engineer](https://one.nz/careers/) | New Zealand (Auckland / Hybrid) | 🟡 가능 | NZD 165,000 - NZD 210,000+ | 82 | 80 | 72 | 84 | 78 | 82 | One NZ는 INZ 인증 고용주이자 Principal급 연봉(NZD 165k~NZD 210k+)으로 Tier 1 임금 요건과 하이브리드·연 20일 해외 원격근무 등 근무 환경이 매우 우수한 편입니다. 다만 코어 네트워크 DevOps 직무 특성상 Green List Tier 1(ANZSCO 261313/261399) 인정을 위해 직무기술서의 소프트웨어·자동화 비중 확인과 5G 코어/IaC 스택 보완이 필요합니다. |
| 35 | **76.7** | 🟢실시간오픈(직행) | Partly | [Senior Software Engineer, NZ](https://jobs.ashbyhq.com/partly.com/843134db-a865-4c36-8482-eb9d5b4b1b9e) | Auckland / Christchurch / Remote, New Zealand | 🟡 가능 | NZD 150,000 – NZD 185,000+ (plus equity) | 85 | 68 | 75 | 88 | 78 | 80 | Partly는 글로벌 톱티어 VC 투자를 받은 NZ 대표 AI·데이터 스케일업으로, NZ 전역 리모트 유연성과 Green List Tier 1 기준을 충족할 가능성이 높은 시니어 연봉대 및 높은 커리어 성장성을 제공합니다. 백엔드 주력이 AWS·TypeScript/Python 계열로 추정되어 GCP·Kotlin/Go 중심 경력과 일부 클라우드·언어 간극은 있으나, 대규모 카탈로그 매칭과 무중단·장애 내성 시스템 및 LLM 에이전트 경험을 결합하면 매우 경쟁력 있는 후보가 될 수 있습니다. |
| 36 | **76.6** | SEEK검색 | Global Fintech (via Talent Army) | [Senior Payments Engineer - Java/Kotlin](https://www.seek.co.nz/jobs?keywords=Global+Fintech+%28via+Talent+Army%29+Senior+Payments+Engineer+-+Java%2FKotlin) | Auckland / Fully Remote across New Zealand | 🟡 가능 | NZD 110–NZD 140/hr (6개월 계약직 기준; 정규직 전환 시 NZD 160,000–NZD 190,000/yr 상당) | 90 | 40 | 65 | 78 | 94 | 90 | Java/Kotlin·Spring Boot·Kafka 기술 스택과 결제/원장/대사 도메인이 후보자 경력과 최상위 수준으로 일치하며 뉴질랜드 전역 100% 원격 근무가 가능한 매력적인 포지션입니다. 다만 리크루팅 에이전시(Talent Army)를 통한 익명 고객사 6개월 계약직이므로 해외 비자 스폰서십 및 Green List Tier 1 요건(계약직 시급 NZD 109.20+10년 경력 또는 정규직 전환·고용주 인증 확인) 충족 여부를 사전 검증해야 합니다. |
| 37 | **76.5** | 미검증(커리어홈) | ASB Bank | [Senior Software Engineer - Platform Engineer / Software Specialist (Platform Engineer)](https://www.asb.co.nz/) | Auckland (Albany / Tāmaki Makaurau) | 🟡 가능 | NZD 140,000 - NZD 165,000+ | 72 | 84 | 75 | 78 | 76 | 90 | 뉴질랜드 인가 고용주(AEWV)이자 뱅킹 플랫폼 신뢰성/K8s 직무로 테디의 고가용성·Observability·금융/결제 안정화 경력과 도메인 궁합이 매우 좋습니다. 다만 주 스택이 Azure(AKS)·Windows·C#/Java 혼재 환경이고 은행권 기본급이 Tier 1 기준(NZD 142k~NZD 151k+) 경계선에 걸칠 수 있어 오퍼 시 계약 시간당 기본급(>= NZD 72.80/hr) 확약이 필수입니다. |
| 38 | **76.1** | 미검증(커리어홈) | Basis NZ Limited | [Senior Platform Engineer](https://www.wearebasis.com/careers) | Christchurch Central or Auckland (Hybrid), New Zealand | 🟡 가능 | NZD 150,000 - NZD 175,000+ (시장 벤치마크 기반 추정, 공고 비공개) | 70 | 90 | 68 | 80 | 70 | 95 | 스마트 에너지 패널·전력망 IoT 플랫폼과 고신뢰성 SRE 역량이 VoltUp CSMS·관측성 경험과 95% 이상 맞물리는 매우 매력적인 도메인 포지션입니다. 다만 AWS·Terraform 중심 스택(주력 언어 비공개)과 INZ 인증 고용주(AEWV)·비자 스폰서십 및 Tier 1 연봉 하한(NZD 151.4k/년) 충족 여부는 지원 전 확인이 필요합니다. |
| 39 | **76.1** | 미검증(커리어홈) | Evnex | [Intermediate / Senior Software Developer (EV Charging Management Platforms)](https://www.evnex.com/careers) | Christchurch, New Zealand | 🟡 가능 | NZD 95,000–NZD 125,000 (공고 추정치) / 크라이스트처치 Senior 협상 시 NZD 135,000–NZD 155,000+ | 65 | 68 | 74 | 74 | 84 | 98 | EV 스마트 충전 관리 플랫폼 도메인이 Teddy의 VoltUp CSMS·OCPP 경력과 1:1로 맞물려 도메인·기술 적합도가 매우 높습니다. 다만 공고 추정 급여가 시급 NZD 72.80(연 NZD 151,424 @40h / NZD 141,960 @37.5h) 기준에 경계선이고 INZ 공인 고용주 및 해외 비자 스폰서 여부가 미확인 상태이므로, 지원 시 Senior 최상단 연봉 협상과 AEWV 스폰서 가능 여부를 우선 확인해야 합니다. |
| 40 | **76.0** | 🔵커리어목록확인 | EROAD | [Intermediate / Senior Software Engineer (Java)](https://www.eroad.com/careers) | Albany, Auckland (Hybrid), New Zealand | 🟡 가능 | NZD 110,000 - NZD 160,000+ (Intermediate ~NZD 100k-NZD 130k / Senior ~NZD 130k-NZD 160k+) | 68 | 65 | 70 | 78 | 90 | 89 | Java/Kotlin 기반 마이크로서비스, 커넥티드 IoT 하드웨어-클라우드 도메인, AI 코딩 에이전트 활용 문화까지 후보자의 핵심 강점과 기술·도메인 정합성이 매우 높은 포지션입니다. 다만 Intermediate/Senior 통합 공고이므로 Green List Tier 1 기준(시급 NZD 72.80 이상)을 충족하는 Senior 상위 연봉 오퍼와 AEWV 비자 스폰서십 가능 여부를 반드시 사전 확인해야 합니다. |
| 41 | **76.0** | SEEK검색 | Humankind (hiring for Emerge) | [Senior Backend Engineer](https://www.seek.co.nz/jobs?keywords=Humankind+%28hiring+for+Emerge%29+Senior+Backend+Engineer) | Auckland CBD / Hybrid, New Zealand | 🟡 가능 | NZD 145,000 - NZD 175,000 (공고 미기재, 오클랜드 시니어 핀테크 백엔드 추정) | 68 | 65 | 68 | 76 | 90 | 92 | Kotlin/Spring Boot와 결제·원장·승인/정합성 도메인이 후보자의 VoltUp 결제 플랫폼 및 포인트 월렛 이력과 매우 강하게 맞물리는 오클랜드 핀테크 스케일업(Emerge) 포지션입니다. 다만 채용 공고가 HR 파트너(Humankind) 명의로 올라와 있고 연봉·비자 스폰서십·INZ 인증 여부가 미기재이므로, Emerge의 AEWV 인증 여부와 시급 NZD 72.80(연 NZD 151.4k @ 40h) 충족 여부를 사전 확인해야 합니다. |
| 42 | **75.7** | 🔵커리어목록확인 | EROAD | [Senior C# and Java Engineer](https://www.eroad.com/careers) | Auckland, New Zealand (Albany HQ) | 🟡 가능 | NZD 140,000 – NZD 180,000+ (오클랜드 시니어 평균 약 NZD 160,000+) | 75 | 65 | 76 | 76 | 80 | 92 | Java·마이크로서비스 역량과 VoltUp 1만 대 EV 충전기 IoT 플릿 연동 도메인 경험이 EROAD의 커넥티드 차량 SaaS와 매우 잘 맞물리는 포지션입니다. 다만 C#/.NET 병행 스택 적응과 오클랜드 알바니 하이브리드 출근, 그리고 Green List Tier 1 충족을 위한 연봉(40시간 기준 NZD 151,424+ 또는 37.5시간 기준 NZD 141,960+) 협상 확인이 필요합니다. |
| 43 | **75.3** | 🟢실시간오픈(직행) | Trade Me | [Senior Platform & Full-Stack Engineer](https://trademe.csod.com/ux/ats/careersite/1/home/requisition/301?c=trademe) | Auckland / Wellington, New Zealand | 🟡 가능 | NZD 140,000 - NZD 170,000+ (levels.fyi Senior/Full-Stack 범위 NZD 117,000 - NZD 167,000+) | 80 | 76 | 88 | 81 | 62 | 89 | 뉴질랜드 대표 마켓플레이스 플랫폼으로 후보자의 Kakao Style 이커머스/가격 파이프라인 및 클라우드 플랫폼·관측성 도메인과 궁합이 뛰어나며 유연 하이브리드·평점(4.3~4.4)도 우수합니다. 다만 백엔드 주력이 C#/.NET 중심이라 JVM/Go 경력과의 스택 갭이 존재하고, Senior 연봉 밴드 하단이 Green List Tier 1 기준(NZD 72.80/hr)에 걸쳐 있어 상단 오퍼 및 해외 스폰서십 협상이 필수입니다. |
| 44 | **75.1** | 미검증(커리어홈) | Serko | [Senior Software Engineer - Serko.ai & B4B](https://www.serko.com/careers) | Auckland, New Zealand (Hybrid) | 🟡 가능 | NZD 145,000 - NZD 175,000 (Senior NZ 시장 및 Serko.ai/AI 특화 스쿼드 기준 상위권 기대) | 72 | 76 | 75 | 82 | 76 | 84 | Serko.ai 및 B4B 스쿼드의 Next.js·React 웹앱과 Agentic AI 워크플로우 요구사항이 후보자의 Voltbot 멀티에이전트 및 커머스 BFF 이력과 잘 맞물립니다. 다만 백엔드 주력이 C#/.NET·Python이라 Kotlin/Go 주력 스택과의 갭이 있고 오클랜드 하이브리드 근무 및 오퍼 기본급의 Tier 1 임계치(NZD 151,424/40h) 충족 여부 확인이 필요합니다. |
| 45 | **74.7** | 미검증(ATS) | Contact Energy | [Senior Software Engineer](https://www.smartrecruiters.com/ContactEnergy) | Auckland or Wellington (Hybrid), New Zealand | 🟡 가능 | NZD 140,000 - NZD 165,000+ (시장 추정치, 공고 미공개) | 75 | 72 | 78 | 70 | 76 | 92 | EV 충전·에너지 그리드 및 결제 도메인 적합도가 매우 높고 유연한 하이브리드·웰빙 복지가 강점인 뉴질랜드 대형 에너지 기업입니다. 다만 기본급 밴드(NZD 140k~NZD 165k 추정)가 Green List Tier 1 기준(NZD 72.80/hr) 경계에 걸쳐 있고 AWS/Azure 중심 환경이므로, 오퍼 단계에서 기준 이상 기본급과 AEWV 해외 스폰서십 가능 여부를 반드시 확인해야 합니다. |
| 46 | **74.6** | 미검증(커리어홈) | Westpac New Zealand | [Senior Software Engineer (Payments / KTH Platform)](https://www.westpac.co.nz/about-us/careers/) | Auckland (Takutai Square) / Wellington | 🟢 유력 | NZD 150,000 - NZD 180,000 base (Levels.fyi 기준 총 보상 NZD 163,000 - NZD 187,000+) | 72 | 88 | 66 | 76 | 48 | 88 | 결제 시스템 안정성과 무중단 DB·프로덕션 운영 경험 측면에서 도메인 적합도가 높고 INZ 공인 고용주 지위와 연봉·복지(유급 웰빙 5일 포함) 조건이 Green List Tier 1에 부합하는 유망한 포지션입니다. 다만 C#/.NET·MS SQL Server·Windows Server 및 KTH 레거시 플랫폼 위주 스택이라 후보자의 Kotlin/Java/Go·GCP·K8s 주력 스택과 괴리가 크고 Glassdoor 평점(3.5/5.0)상 대형 은행 관료주의 리스크를 감안해야 합니다. |
| 47 | **74.5** | 미검증(커리어홈) | Meridian Energy | [Tech Lead](https://www.meridianenergy.co.nz/about-us/careers) | New Zealand (Wellington / Christchurch / Hybrid) | 🟡 가능 | NZD 140,000 – NZD 190,000+ (NZ 엔터프라이즈 유틸리티 Tech Lead 시장 기준) | 74 | 80 | 76 | 78 | 66 | 92 | 재생에너지 발전·전력 리테일(Powershop) 도메인이 테디의 EV 충전 그리드(VoltUp CSMS) 및 결제·원장 아키텍처 경력과 매우 강력하게 맞물리며 워라밸·복지 평판도 우수한 기업입니다. 다만 주력 클라우드(AWS·Azure/Databricks)와 테디의 GCP·JVM/Go 스택 간 차이, 그리고 Tech Lead 직무의 Green List Tier 1(ANZSCO 261313 매핑·해외 AEWV 스폰서십 및 NZD 151.4k+ 계약) 충족 여부는 채용 공고별 확인이 필요합니다. |
| 48 | **73.9** | 🔵커리어목록확인 | EROAD Limited | [Senior Site Reliability Engineer](https://www.eroad.com/careers) | Albany, Auckland / Hybrid, New Zealand | 🟡 가능 | NZD 135,000 - NZD 170,000+ | 68 | 65 | 70 | 78 | 78 | 92 | 커넥티드 IoT/텔레매틱스 도메인과 Kubernetes 장애 RCA·OpenTelemetry 기반 FinOps(로그 비용 85% 절감) 경험이 EROAD Senior SRE 요구사항과 매우 강하게 부합합니다. 다만 INZ 공인 고용주임에도 SRE 직무명의 Tier 1 ANZSCO(261313) 분류 요건과 경계선 수준인 연봉 밴드(주 40시간 기준 NZD 151,424 이상 협상 필요), Albany 하이브리드 출근 조건을 면접 과정에서 확인해야 합니다. |
| 49 | **73.6** | 미검증(커리어홈) | Cin7 | [Engineering Team Lead](https://www.cin7.com/careers/) | Auckland, New Zealand (Parnell / Grey Lynn) | 🟡 가능 | NZD 140,000 - NZD 190,000+ (Auckland Lead/EM base; upper total comp NZD 160k-NZD 230k) | 76 | 72 | 65 | 78 | 78 | 84 | 오클랜드 기반 글로벌 이커머스·재고관리 SaaS 기업으로, Go/TypeScript/React 스택 및 이커머스·주문 도메인에서 테디의 경력과 잘 맞물리며 INZ 인증 고용주로서 리드급 연봉으로 Green List Tier 1 요건 충족 가능성이 높습니다. 다만 직무명이 Engineering Team Lead인 만큼 ANZSCO 261313(Software Engineer) 분류 및 NZD 151,424 이상 기본급 확인이 필수이며, 급성장·PE 투자 이후 조직 문화와 기술 부채에 대한 리뷰가 엇갈려 팀별 인터뷰 검증이 필요합니다. |
| 50 | **73.2** | 미검증(커리어홈) | Vector Limited | [Senior Software Developer](https://www.vector.co.nz/careers) | Auckland, New Zealand | 🟡 가능 | NZD 140,000 - NZD 165,000 | 68 | 76 | 77 | 68 | 72 | 94 | 뉴질랜드 최대 전력·가스 배전 기업 Vector의 스마트그리드 및 EV 생태계 도메인은 Teddy의 VoltUp CSMS·고동시성 게이트웨이 경력과 매우 강하게 맞닿아 있습니다. 다만 백엔드에 Java 외 C#(.NET)과 AWS 비중이 크고, 시니어 연봉 밴드(NZD 130k~NZD 165k)가 Green List Tier 1 기준(NZD 151,424/40h) 경계선에 걸쳐 있어 연봉 하한 확약 및 해외 지원자 비자 스폰서십 여부를 사전 확인해야 합니다. |
| 51 | **72.6** | 미검증(커리어홈) | Mercury NZ | [Software Engineer / Enterprise Software Developer](https://www.mercury.co.nz/careers) | Auckland or Hamilton, New Zealand | 🟡 가능 | NZD 105,000–NZD 140,000 (Mid) / NZD 140,000–NZD 180,000+ (Senior) | 74 | 92 | 73 | 72 | 58 | 92 | Mercury NZ는 INZ 인가 고용주 지위와 총 25일(법정 20일 + My Days 5일) 수준의 우수한 휴가·웰빙 복지를 갖추고 있으며, 재생에너지 자동화·유틸리티 과금 도메인이 후보자의 VoltUp 그리드·결제 이력과 90점대 수준으로 맞닿아 있습니다. 다만 엔터프라이즈 백엔드 주력이 C#/.NET·Python·Azure 중심이라 주력 스택(Kotlin/Go/GCP) 전환 부담이 있고, Green List Tier 1(NZD 72.80/hr, 주 40시간 기준 약 NZD 151,424) 충족을 위해서는 반드시 Senior 상단/Lead 밴드 이상의 연봉 오퍼 확보가 필요합니다. |
| 52 | **72.6** | 미검증(커리어홈) | Hnry | [Software Engineer (Banking Engine Squad / AI Squad)](https://hnry.co.nz/careers/) | Wellington, New Zealand | 🟡 가능 | NZD 120,000–NZD 145,000+ (Senior parity band; Intermediate is NZD 90,000–NZD 115,000) | 80 | 74 | 75 | 78 | 58 | 92 | 결제·뱅킹 연동(Banking Engine)과 사내 AI 에이전트(AI Squad) 도메인 모두 후보자의 VoltUp 결제 정합성 및 Voltbot 경험과 매우 잘 맞습니다. 다만 주력 백엔드가 Ruby on Rails 기반이라 JVM/Go 스택과 거리가 있고, 보고된 시니어 연봉 밴드(NZD 120k–NZD 145k+)가 Green List Tier 1 기준(NZD 141,960–NZD 151,424) 경계선에 걸쳐 있어 시니어 상위 밴드 협상이 필수입니다. |
| 53 | **72.5** | ⏸현재엔지니어0건 | Kami | [Senior Full-Stack Developer / Senior Software Engineer](https://ats.rippling.com/kami/jobs) | Auckland, New Zealand (Parnell, Hybrid) | 🟡 가능 | NZD 145,000 - NZD 175,000+ base (Levels.fyi 기준 총보상 NZD 157k - NZD 185k+) | 65 | 65 | 70 | 80 | 86 | 76 | TypeScript/React 프론트엔드와 Java/고성능 백엔드를 아우르는 Kami의 풀스택 스택은 Teddy의 9.5년 차 경력과 잘 맞으며, 시니어 연봉 수준(총보상 NZD 157k~185k+)을 고려하면 Green List Tier 1 임금 요건 충족 가능성이 높습니다. 다만 주 3일 출근(월/수/금) 하이브리드 정책, 표준 법정 연차 위주 구성, 빠른 성장세에 따른 일부 업무 강도·프로세스 변화 리스크는 면접에서 기본급·AEWV 비자 스폰서십 여부와 함께 확인이 필요합니다. |
| 54 | **72.4** | 미검증(커리어홈) | Vista Group | [Senior Software Engineer / Senior Software Engineer - Team Lead](https://www.vistagroup.co.nz/careers) | Auckland (Ellerslie), New Zealand (Hybrid) | 🟢 유력 | NZD 150,000–NZD 175,000 | 74 | 82 | 76 | 78 | 54 | 64 | 오클랜드 본사의 글로벌 영화 SaaS 선도 기업으로 주 4.5일제(금요일 반차)·하이브리드·강화된 육아휴직 등 근무 환경과 Green List Tier 1(261313) 적합도가 우수합니다. 다만 주력 백엔드·클라우드가 C#/.NET Core·SQL Server·Azure 중심이라 후보자의 Kotlin/Java·Go·GCP 스택과 직접 교집합이 작아 기술 전환 학습 비용이 수반됩니다. |
| 55 | **72.2** | ⏸현재공고0건 | Auror | [Senior Software Engineer (ASR - Edge / Full Stack)](https://apply.workable.com/auror/) | Auckland, New Zealand (Remote-in-NZ flexibility) | 🟡 가능 | NZD 120,000–NZD 150,000 (IC3 Senior 기준, 보너스·지분 별도; Staff IC4 NZD 150,000–NZD 175,000+) | 84 | 88 | 78 | 83 | 58 | 72 | 뉴질랜드 유망 SaaS 스케일업으로서 원격/하이브리드 유연성과 금요일 오후 유급 휴무 등 근무 환경은 매력적이며 엣지 디바이스 운영·관측성 경험도 잘 맞물립니다. 다만 주력 백엔드·클라우드가 C#/.NET Core·Azure 중심이고 IC3 Senior 기본급 밴드(NZD 120k–NZD 150k)가 Green List Tier 1 기준(NZD 151,424 @ 40h)에 경계선이므로, 상단 연봉 협상 또는 Staff(IC4) 레벨링이 필수적입니다. |
| 56 | **71.8** | 미검증(ATS) | Flux Federation | [Software Engineer / Backend & Platform Engineer](https://careers.workwithflux.com/) | Wellington or Remote-first in New Zealand | 🟡 가능 | NZD 145,000 – NZD 175,000+ (Senior/Lead 기준; Mid-level 시 NZD 105,000 – NZD 140,000) | 92 | 68 | 70 | 72 | 56 | 94 | 에너지·과금 도메인 적합도와 뉴질랜드 내 완전 Remote-first 근무 환경은 최상위 수준이나, 주력 백엔드가 Ruby on Rails여서 Kotlin·Go 기반 경력과 기술 스택 괴리가 큽니다. 또한 시니어 이상 밴드에서만 Green List Tier 1(NZD 72.80/hr) 충족이 가능하고 모기업 플랫폼 전환에 따른 구조조정 이력이 있어, 채용 포지션의 연차/연봉 밴드와 해외 AEWV 스폰서십 의사를 반드시 사전 확인해야 합니다. |
| 57 | **71.6** | 미검증(커리어홈) | Cin7 | [Senior Software Engineer](https://www.cin7.com/careers/) | Auckland, New Zealand (Parnell / Grey Lynn) | 🟡 가능 | NZD 140,000 - NZD 170,000+ (base, Auckland Senior market range; JD 미기재) | 68 | 65 | 64 | 76 | 78 | 86 | Cin7은 글로벌 B2B 이커머스·재고 SaaS 도메인과 Go/TypeScript/React 스택이 후보자의 Kakao Style 카탈로그 매칭 및 Go 분산 백엔드 경력과 잘 맞물리는 오클랜드 핵심 타깃입니다. 다만 표준 하이브리드·법정 4주 휴가 수준이고 리뷰상 업무 강도 및 연봉 하단(NZD 140k대) 리스크가 있어, 오퍼 단계에서 기본급 NZD 72.80/hr(NZD 151,424/yr @40h) 이상 충족과 오프쇼어 AEWV 비자 스폰서십 확약이 핵심 관건입니다. |
| 58 | **71.5** | 미검증(커리어홈) | Timely (EverCommerce) | [EverWell - Senior Software Engineer (Remote, NZ)](https://www.gettimely.com/careers/) | Remote, New Zealand (Auckland / Wellington hubs) | 🟡 가능 | NZD 140,000 – NZD 175,000+/year (미기재, NZ 원격 시니어 SaaS 시장 밴드 기준) | 90 | 76 | 72 | 76 | 65 | 74 | NZ 대표 리모트 친화 SaaS 기업인 Timely(EverCommerce)의 시니어 포지션으로, 풀 리모트 근무와 Green List Tier 1(261313) 요건 충족 가능성이 열려 있으나 연봉(NZD 151,424+ 이상 협상)과 AEWV 스폰서십 확인이 선행되어야 합니다. 주력 백엔드가 .NET/C# 기반이라 Kotlin/Java/Go 중심인 테디의 스택과는 다소 괴리가 있으나, React·K8s·분산시스템·AI 툴링 경험으로 보완 어필이 가능합니다. |
| 59 | **71.3** | 미검증(커리어홈) | Pushpay | [Senior Full Stack Software Engineer](https://pushpay.com/careers/) | Auckland, New Zealand | 🟡 가능 | NZD 135,000–NZD 165,000 (Pushpay Auckland Senior data up to ~NZD 140k+; broader NZ Senior market NZD 140k–NZD 170k) | 76 | 74 | 74 | 76 | 62 | 86 | Pushpay는 INZ 인증 고용주(2028년 5월까지 유효)이자 결제·기부 SaaS 도메인 및 React/TS/모바일 풀스택 역량이 강하게 겹치는 오클랜드 대표 테크 기업입니다. 다만 주력 백엔드가 C#/.NET 중심이고 시니어 기본급이 Tier 1 기준(NZD 72.80/hr) 경계선에 걸쳐 있어, 오퍼 협상 시 연봉 하한선 충족 여부와 백엔드 언어 전환 수용성을 반드시 확인해야 합니다. |
| 60 | **71.3** | 미검증(커리어홈) | The Warehouse Group | [Senior Integration Engineer (Solution Engineer)](https://www.thewarehousegroup.co.nz/careers) | Auckland CBD, New Zealand (Hybrid) | 🟡 가능 | NZD 130,000–NZD 170,000+ (listing unstated; senior NZ corporate retail market typically NZD 145k–NZD 170k) | 52 | 80 | 64 | 72 | 83 | 85 | Java/Spring Boot·Kafka·API 현대화와 이커머스/결제 시스템 연동 경험 측면에서 기술·도메인 적합도가 매우 높으나, 본사(Store Support Office) 기준 주 4일 출근 하이브리드와 리테일 기업 특유의 조직 개편·평점(3.4~3.7)은 아쉽습니다. Green List Tier 1 직행 영주권을 위해서는 Job Check 상 ANZSCO 261313(Software Engineer) 분류와 기본급 NZD 151,424(주 40시간 기준) 이상 협상이 반드시 선행 확인되어야 합니다. |
| 61 | **71.2** | 미검증(커리어홈) | Spark New Zealand Trading Limited | [Cloud and AI Platform Engineer](https://www.spark.co.nz/online/about/careers) | Auckland CBD / Hybrid, New Zealand | 🟡 가능 | NZD 140,000 – NZD 175,000+ (base) | 50 | 72 | 76 | 75 | 78 | 86 | 뉴질랜드 최대 통신사 Spark의 Azure 기반 클라우드·AI 플랫폼 포지션으로, 테디의 Voltbot AI 플랫폼 및 쿠버네티스/Observability 역량과 도메인 궁합은 우수하지만 주력 클라우드가 GCP가 아닌 Azure이고 주 4일 출근 기조가 예상됩니다. 비자 지원을 위해서는 계약상 주당 근로시간(37.5h vs 40h) 기준 시급 NZD 72.80 이상(NZD 141,960~NZD 151,424+) 및 ANZSCO 261313(Software Engineer) 직무 범위 충족 여부를 오퍼 단계에서 반드시 확인해야 합니다. |
| 62 | **71.1** | 미검증(커리어홈) | Crimson Education (Crimson Academies / Crimson Global Academy) | [Senior Product / Software Engineer (Crimson Academies)](https://www.crimsoneducation.org/nz/careers) | Auckland / Remote, New Zealand | 🟡 가능 | NZD 140,000 – NZD 170,000+ (공고 미기재, 오클랜드 시니어 프로덕트/SW 엔지니어 시장 기준 추정) | 84 | 65 | 70 | 74 | 82 | 66 | React/TypeScript 풀스택과 LLM·에이전틱 워크플로우 요구사항이 Voltbot 플랫폼 및 WhaTap Labs 프론트엔드 이력과 잘 부합하며, INZ 인증 고용주 및 뉴질랜드 내 리모트/하이브리드 유연성도 강점입니다. 다만 공고에 급여가 미기재되어 Green List Tier 1 기준(40시간 기준 연 NZD 151,424 이상) 충족 여부를 오퍼에서 확정해야 하며, 고속 성장 에듀테크 특성상 워라밸과 조직 안정성 평점(3.5~4.0/5.0)은 유의할 필요가 있습니다. |
| 63 | **70.9** | 미검증(커리어홈) | ASB Bank | [Senior Software Engineer - Test Engineering](https://www.asb.co.nz/) | Auckland City, New Zealand | 🟡 가능 | NZD 140,000 – NZD 170,000 (Auckland Senior Software Engineer / Test Engineering band) | 68 | 78 | 76 | 70 | 66 | 87 | NZ 4대 은행인 ASB Bank의 금융 도메인·INZ 인증 고용주 지위·하이브리드 근무 및 웰빙 휴가 복지는 안정적이나, 포지션이 코어 백엔드 개발이 아닌 테스트·요구사항 엔지니어링 중심인 점이 아쉽습니다. 9.5년 경력 기준 연봉 상단(NZD 152k 이상) 협상 시 Green List Tier 1(261313/261314) 요건 충족이 가능하나, 테스트 직군의 해외 스폰서십 경쟁력을 고려해 백엔드 포지션 대비 우선순위는 낮게 두는 것이 좋습니다. |
| 64 | **70.8** | SEEK검색 | Ahwoo Limited | [Senior Platform Engineer](https://www.seek.co.nz/jobs?keywords=Ahwoo+Limited+Senior+Platform+Engineer) | Auckland CBD, New Zealand | 🟡 가능 | NZD 145,000 - NZD 175,000 (미공개, 오클랜드 시니어 플랫폼 평균 추정) | 55 | 62 | 68 | 78 | 84 | 82 | 글로벌 게임 플랫폼의 99.99% 가용성·멀티리전 배포 파이프라인을 리딩하는 직무로 Teddy의 Go 고동시성 게이트웨이 및 K8s/ArgoCD/OpenTelemetry 플랫폼 운영 강점과 잘 맞습니다. 다만 급여 미공개로 시급 NZD 72.80(연 NZD 151,424) 충족 여부가 경계선이며, 신생 법인(Ahwoo Limited)의 INZ 인증 고용주 등록 및 비자 스폰서십 여부를 지원 전 반드시 확인해야 합니다. |
| 65 | **70.7** | 미검증(ATS) | Les Mills International | [Technical Lead](https://lesmills.csod.com/ux/ats/careersite/1/home?c=lesmills) | Auckland, New Zealand (Hybrid) | 🟡 가능 | NZD 155,000 - NZD 185,000+ (미기재, 오클랜드 Technical Lead 시장가 NZD 140k-NZD 180k+ 추정) | 68 | 66 | 80 | 77 | 73 | 76 | 오클랜드 글로벌 HQ에서 LES MILLS+ SaaS를 이끄는 매력적인 Technical Lead 포지션이나, 주력 스택이 AWS Serverless·Node.js·React 중심이고 하이브리드 출근(오클랜드 CBD)이 요구돼 테디의 JVM/Go·GCP 스택 및 원격 근무 선호와는 약간의 간극이 있습니다. 예상 연봉은 Green List Tier 1(NZD 72.80/hr)을 충족할 가능성이 높으나, 비자 심사를 위해 순수 관리직이 아닌 핸즈온 소프트웨어 엔지니어(ANZSCO 261313) 직무 요건과 해외 지원 스폰서십 여부를 초기 인터뷰에서 확인해야 합니다. |
| 66 | **70.4** | 미검증(커리어홈) | Pushpay | [Senior Software Engineer](https://pushpay.com/careers/) | Auckland, New Zealand | 🟡 가능 | NZD 145,000–NZD 175,000 (오클랜드 시니어 시장 밴드 NZD 120k–NZD 155k+ 및 Pushpay 상위 시니어 추정 범위) | 66 | 75 | 74 | 76 | 62 | 88 | 멀티 프로바이더 결제·정산 SaaS 도메인 일치도가 매우 높고 오클랜드 핵심 엔지니어링 허브로서 안정적인 하이브리드·육아/복지 제도를 갖춘 곳이지만, 백엔드 주력 스택이 .NET/C#이어서 Kotlin/Java/Go 강점을 직접 살리기 어렵습니다. 또한 시니어 연봉 하단(NZD 140k–NZD 145k)은 주 40시간 기준 Green List Tier 1 하한(NZD 151,424)에 다소 빠듯하므로 최소 NZD 152k 이상 협상과 최신 INZ 인증 및 AEWV 비자 스폰서십 여부 확인이 필수입니다. |
| 67 | **70.2** | 미검증(커리어홈) | Woolworths Group / WooliesX NZ | [Senior Software Engineer](https://www.woolworths.co.nz/info/careers) | Auckland, New Zealand (Hybrid) | 🟡 가능 | NZD 140,000 - NZD 170,000 (기본급, + 10~15% STI 보너스 별도) | 68 | 65 | 58 | 72 | 80 | 84 | GCP·마이크로서비스·이커머스 도메인 적합도와 기술 스택 중첩도가 높아 테디의 커머스·주문/결제 백엔드 역량을 강하게 어필할 수 있는 포지션입니다. 다만 조직 재편 이후 낮은 기술 조직 평점(3.3~3.7점대)과 경직된 급여 밴드 가능성이 있으므로, Green List Tier 1 기준(주 40시간 기준 NZD 151,424 이상) 충족 여부를 오퍼 단계에서 반드시 확인해야 합니다. |
| 68 | **70.1** | 🔵ATS포털 | Kiwibank | [Core Banking / Digital Technology Hub Engineer](https://kiwibankpeople.csod.com/ux/ats/careersite/1/home?c=kiwibankpeople) | Wellington Central / Auckland (Hybrid) | 🟡 가능 | NZD 110,000 – NZD 170,000+ (미드레벨 NZD 110k–NZD 135k / 시니어 NZD 140k–NZD 170k+) | 68 | 82 | 79 | 72 | 58 | 86 | Kiwibank의 코어 뱅킹 전환 및 플랫폼 통합 과제는 결제 원장·핵심 서비스 분리 경험과 도메인 궁합이 우수하고 복지·워라밸도 준수하지만, 주력 기술이 Python·ServiceNow 중심이라 JVM/Go 기반 강점과 직접 겹치지 않습니다. 또한 공고의 직급 밴드가 열려 있어 Green List Tier 1(NZD 72.80/hr) 충족을 위해 9.5년 경력을 바탕으로 시니어 연봉(NZD 145k+~151k+) 협상이 필수적입니다. |
| 69 | **70.0** | 미검증(커리어홈) | Re-Leased | [Senior Software Engineer (am:pm)](https://www.re-leased.com/careers) | New Zealand (Napier or Remote across NZ) | 🟡 가능 | NZD 120,000 - NZD 180,000 | 84 | 70 | 76 | 78 | 58 | 78 | 신규 에이전틱 AI 제품(am:pm)을 처음부터 구축하는 역할이라 Voltbot 멀티에이전트 및 B2B SaaS 경력을 살리기에 매력적이지만, 백엔드 주력 스택이 .NET 8(C#)/Azure로 테디님의 JVM·Go·GCP 스택과 괴리가 큽니다. 연봉 범위(NZD 120k–NZD 180k)가 Green List Tier 1 기준(NZD 141,960–NZD 151,424)을 걸치고 있어 시니어 상단 연봉 협상과 AEWV 비자 스폰서십 가능 여부를 초기 단계에서 반드시 확인해야 합니다. |
| 70 | **69.9** | SEEK검색 | EverWell | [Senior Software Engineer](https://www.seek.co.nz/jobs?keywords=EverWell+Senior+Software+Engineer) | Remote, New Zealand | 🟡 가능 | Undisclosed (NZ Senior SaaS market benchmark ~NZD 140,000–NZD 180,000) | 90 | 78 | 70 | 76 | 58 | 74 | 뉴질랜드 전역 풀리모트 근무와 추가 연차·웰니스 복지 등 근무 환경은 우수하지만, EverWell(EverCommerce/Timely) 주력 백엔드가 .NET(C#) 중심이라 Kotlin/Java·Go 기반 후보자와 기술 스택 갭이 있습니다. 또한 공고상 뉴질랜드 합법 취업 권한을 요구하고 연봉·INZ 인증 상태가 미공개이므로, 해외 스폰서십 및 Green List Tier 1(NZD 72.80/hr) 충족 여부는 지원 전 확인이 필요합니다. |
| 71 | **69.6** | 미검증(커리어홈) | The Warehouse Group | [Technology Team Lead - Digital Platforms](https://www.thewarehousegroup.co.nz/careers) | Auckland CBD, New Zealand (Hybrid) | 🟡 가능 | NZD 155,000–NZD 185,000+ | 68 | 78 | 79 | 72 | 58 | 86 | 뉴질랜드 최대 리테일 그룹의 디지털 플랫폼 팀 리드 포지션으로, 후보자의 지그재그 이커머스 가격·카탈로그 경험 및 결제 아키텍처 역량과 도메인 궁합이 매우 뛰어납니다. 다만 Azure·Salesforce Commerce Cloud·WSO2 중심의 엔터프라이즈 상용 스택 이질성과 Team Lead 직함의 Green List Tier 1 ANZSCO(261313 vs 1351xx) 적용 및 해외 스폰서십 여부는 지원 전 확인이 필요합니다. |
| 72 | **68.6** | ⏸현재공고0건 | Auror | [Edge AI Engineering Lead](https://apply.workable.com/auror/) | Auckland, New Zealand (Remote-in-NZ flexibility) | 🟡 가능 | NZD 143,000 – NZD 186,000/yr (공고 미기재, 추정치) | 85 | 95 | 80 | 82 | 50 | 58 | 뉴질랜드 내 손꼽히는 휴가·단축근무 복지와 NZ 내 원격 근무 유연성, 글로벌 스케일업 성장성을 갖춘 매력적인 회사입니다. 다만 주력 스택이 C#/.NET Core·Azure·Edge Computer Vision으로 후보자의 Kotlin/Go/GCP 백엔드 강점과 간극이 크므로, 리드급 포지션 적합성을 신중히 검토해야 합니다. |
| 73 | **68.3** | 미검증(ATS) | Orion Health | [Software Engineers (Full Stack, Backend, Frontend - Expression of Interest)](https://apply.workable.com/orion-health/) | Auckland & Christchurch, New Zealand | 🟡 가능 | NZD 120,000 - NZD 160,000+ (Senior); EOI 풀로 레벨별 차등 | 68 | 68 | 65 | 66 | 88 | 65 | Java/Spring Boot, Kafka 이벤트 기반 아키텍처, Kubernetes 및 React/TypeScript 풀스택 기술 스택이 테디의 핵심 역량과 매우 높게 부합합니다. 다만 상시 채용(EOI) 풀이고 사내 연봉 수준이 현지 상위 SaaS/핀테크 대비 보수적이라는 평가가 있어, Green List Tier 1 기준(NZD 72.80/hr, 연 약 NZD 142k~NZD 151.4k+)을 충족하는 시니어 상단 오퍼를 확보하는 것이 핵심입니다. |
| 74 | **68.2** | 미검증(커리어홈) | Datacom | [Technical Lead - Java/Spring Boot](https://datacom.com/nz/en/careers) | New Zealand | 🟡 가능 | NZD 130,000 - NZD 165,000+ (Permanent base); Contract rates higher if fixed-term/contract | 78 | 65 | 58 | 68 | 88 | 62 | Java/Spring Boot 기반 엔터프라이즈 MSA 역량과 9.5년 이상의 백엔드 리딩 경력이 직무 요구사항과 높게 부합하며, 뉴질랜드 내 인지도 있는 AEWV 스폰서 기업이라는 점이 강점입니다. 다만 IT 서비스·컨설팅 특성상 연봉 밴드(NZD 130k~NZD 165k+)가 Tier 1 기준선(NZD 151.4k @40h) 경계에 걸칠 수 있고, 계약직 여부 및 사내 평점(3.2~3.6/5.0)·관료주의·프로덕트 기업 대비 보상 수준을 면접 시 반드시 확인해야 합니다. |
| 75 | **68.0** | 미검증(커리어홈) | Serko | [Staff Database Engineer](https://www.serko.com/careers) | Auckland, New Zealand (Hybrid) | 🟡 가능 | NZD 155,000–NZD 185,000+ (오클랜드 Senior/Staff 엔지니어 시장 기준 NZD 140k–NZD 180k+) | 75 | 78 | 70 | 82 | 52 | 76 | Serko의 Staff Database Engineer 포지션은 AI/MCP 자동화와 DB 플랫폼 엔지니어링을 지향해 후보자의 backfill-service 및 Voltbot 경험과 맥락이 닿지만, 실무 핵심 요건이 T-SQL·MS SQL Server·Azure SQL 중심이라 MySQL/GCP 기반인 후보자와 기술 스택 간극이 큽니다. 또한 Green List Tier 1 인정을 위해서는 ANZSCO 코드가 262111(DBA)이 아닌 261313(Software Engineer)으로 분류되는지 사전 확인이 필요합니다. |
| 76 | **67.7** | 미검증(커리어홈) | Genesis Energy | [Software Engineer / Data Platform Engineer](https://www.genesisenergy.co.nz/about/careers) | Auckland / Wellington / Hamilton, New Zealand | 🟡 가능 | Mid NZD 105,000–NZD 135,000 / Senior·Lead NZD 140,000–NZD 175,000+ (KiwiSaver 최대 4% 별도) | 72 | 70 | 64 | 72 | 54 | 92 | 에너지·클린테크·리테일 과금 도메인 적합도는 매우 높지만(92점), 주력 기술 스택이 Azure·.NET/C#·Databricks/Python 중심이라 Kotlin/Go/GCP 기반의 후보자 강점과는 중간 수준(54점)의 괴리가 있습니다. 또한 Green List Tier 1(NZD 72.80/hr) 충족을 위해 반드시 Senior/Lead 상위 밴드(NZD 151,424+/yr @40h) 오퍼와 261313/261399 직무 코드 매핑이 전제되어야 합니다. |
| 77 | **66.8** | 미검증(커리어홈) | LawVu | [Senior Software Engineer - Full Stack](https://lawvu.com/careers/) | Tauranga / Auckland / Remote-first New Zealand | 🟡 가능 | NZD 145,000 - NZD 175,000+ (plus stock options) | 90 | 72 | 86 | 78 | 48 | 62 | LawVu는 뉴질랜드 전역 원격 근무와 Glassdoor 4.3의 우수한 문화, 글로벌 LegalTech AI 성장성(LawVu Lens)을 갖춘 매력적인 스케일업이며 시니어 연봉대 역시 Green List Tier 1 기준(NZD 151k+) 충족 가능성이 높습니다. 다만 백엔드가 C#/.NET Core·.NET Framework, 프론트엔드가 Angular 중심이라 후보자의 Kotlin/Go/React 주력 스택과 괴리가 커서, 폴리글랏 전환 허용 여부 확인 및 AI/TypeScript 풀스택 강점 어필이 필수적입니다. |
| 78 | **66.5** | 미검증(ATS) | Les Mills International | [Backend Software Engineer](https://lesmills.csod.com/ux/ats/careersite/1/home?c=lesmills) | Auckland, New Zealand (Hybrid) | 🟡 가능 | NZD 110,000 - NZD 135,000 (Mid) / NZD 140,000 - NZD 175,000+ (Senior) | 70 | 76 | 77 | 72 | 68 | 60 | INZ 인증 고용주(AEWV)로서 ANZSCO 261313 직군에 해당하나, 공고가 일반 Backend Software Engineer 레벨(추정 NZD 110k~NZD 135k)로 열려 있어 Green List Tier 1 기준(주 40시간 기준 NZD 151,424 / 37.5시간 기준 NZD 141,960) 충족을 위해서는 9.5년차 경력 기반 Senior 밴드(NZD 140k~NZD 175k+) 협상이 필수적입니다. TypeScript·GraphQL 경험은 이어지지만 주력 스택(Kotlin/Spring·Go·GCP/K8s) 및 도메인 일치도가 중간 수준이므로 비자 연봉 하한선 확인 후 차선책으로 접근하는 것이 적절합니다. |
| 79 | **65.9** | SEEK검색 | The Access Group (Unleashed Software) | [Senior Software Engineer / Senior Software Developer (Unleashed Product Team)](https://www.seek.co.nz/jobs?keywords=The+Access+Group+%28Unleashed+Software%29+Senior+Software+Engineer+%2F+Senior+Software+Developer+%28Unleashed+Product+Team%29) | Auckland, New Zealand (Hybrid) | 🟡 가능 | NZD 140,000 - NZD 170,000+ (Auckland Senior B2B SaaS band; Seek/Levels.fyi median ~NZD 140k+) | 68 | 72 | 64 | 70 | 58 | 82 | 오클랜드 기반 B2B 재고·카탈로그 SaaS 시니어 포지션으로 카카오스타일 상품·가격 파이프라인 및 React/마이크로서비스 역량과 도메인 궁합이 우수하지만, 백엔드 주력이 .NET/C# 스택이어서 JVM/Go 기반 경력에 대한 폴리글랏 수용 여부 확인이 필수적입니다. 연봉 밴드(NZD 140k~NZD 170k+)가 Green List Tier 1 기준(NZD 151,424/yr @ 40h) 경계선에 걸쳐 있어 시니어 경력(9.5년+)을 근거로 상단 오퍼 협상 및 해외 인력 스폰서십(Job Check) 가능 여부를 사전에 확인해야 합니다. |
| 80 | **65.6** | 미검증(커리어홈) | Heartland Bank | [Product Engineer - Customer Platforms](https://www.heartland.co.nz/about-us/careers) | Auckland CBD, Auckland | 🟡 가능 | NZD 120,000 - NZD 155,000 / year (미공개, 5년차 내외 Mid-to-Senior 추정) | 72 | 68 | 52 | 68 | 60 | 87 | Heartland Bank는 고객 금융 플랫폼 도메인과 React/TypeScript·관측성 경험이 잘 맞지만, 백엔드 주력이 .NET/C#이고 Indeed 평점이 2.8~3.3점으로 호불호가 갈립니다. 또한 5년 차 내외 Mid-to-Senior 포지션으로 Green List Tier 1 기준(시급 NZD 72.80) 충족이 경계선에 있어, 시니어 밴드 연봉 협상과 INZ 인증·비자 지원 여부 사전 확인이 필수적입니다. |
| 81 | **65.6** | 미검증(커리어홈) | Rocket Lab | [Senior Software Engineer - Data Platforming / Data Engineering](https://www.rocketlabusa.com/careers/) | Auckland, New Zealand | 🟡 가능 | NZD 130,000 - NZD 175,000 base (+ modest RSUs / KiwiSaver) | 42 | 62 | 52 | 84 | 76 | 78 | 글로벌 우주항공 브랜드 파워와 대용량 운영 데이터 파이프라인·Go/K8s 기반 인프라 역량이 테디님의 경력과 잘 맞물리는 매력적인 포지션입니다. 다만 온사이트 중심 근무, Glassdoor 3.2 수준의 높은 업무 강도, 그리고 기본급이 Green List Tier 1 기준(NZD 151,424 @40h) 경계선에 걸쳐 있어 오퍼 협상 시 RSU 제외 기본급 충족 여부를 반드시 확인해야 합니다. |
| 82 | **65.2** | 미검증(커리어홈) | Rocket Lab | [Software Build and Automation Engineer](https://www.rocketlabusa.com/careers/) | Auckland, New Zealand | 🟡 가능 | NZD 115,000 – NZD 155,000+ (오클랜드 중견~시니어 기준 NZD 85k~NZD 160k+ 분포, 시니어 협상 시 NZD 142k~NZD 152k 이상 가능) | 45 | 65 | 52 | 84 | 76 | 72 | 글로벌 우주항공 기업(RKLB)의 네임밸류와 Docker·Kubernetes·CI/CD 자동화 직무 적합성은 매력적이나, 항공우주 특유의 온사이트 중심 근무와 낮은 워라밸 평점(2.5/5.0)이 큰 단점입니다. 또한 로켓랩 NZ 연봉이 시장 대비 다소 낮은 편이므로 Green List Tier 1 기준(NZD 72.80/hr, 약 NZD 151.4k) 충족을 위한 시니어급 연봉 협상과 ITAR 보안 요건 확인이 필수입니다. |
| 83 | **64.9** | SEEK검색 | MAS (Medical Assurance Society) | [Engineering Practice Lead / Senior Systems Engineer](https://www.seek.co.nz/jobs?keywords=MAS+%28Medical+Assurance+Society%29+Engineering+Practice+Lead+%2F+Senior+Systems+Engineer) | Wellington / Auckland, New Zealand | 🟡 가능 | NZD 155,000 – NZD 185,000 (공고 미기재; NZ 웰링턴/오클랜드 금융·보험권 Engineering Practice Lead / Senior Systems Engineer 시장 추정치) | 70 | 82 | 74 | 66 | 54 | 72 | MAS는 AEWV 인증 고용주이자 복지(추가 휴가·건강보험·KiwiSaver 6%)와 하이브리드 근무 환경이 탄탄한 뉴질랜드 상호보험사이며, 리드급 연봉으로 Green List Tier 1 급여 기준(NZD 72.80/hr) 충족 가능성이 높습니다. 다만 핵심 백엔드·클라우드가 .NET Core와 Azure(온프레미스 하이브리드) 중심이고 직함 특성상 ANZSCO Tier 1 코드(261313) 매핑 및 해외 스폰서십 허들이 있어 우선순위는 중하위권입니다. |
| 84 | **64.9** | 🔵커리어목록확인 | EROAD | [Senior C# Software Engineer](https://www.eroad.com/careers) | Albany, Auckland (Hybrid), New Zealand | 🟡 가능 | NZD 145,000 - NZD 170,000 (공고 미기재, 오클랜드 시니어 시장 벤치마크 및 EROAD 수준 기준) | 68 | 65 | 56 | 75 | 52 | 88 | 커넥티드 IoT 텔레매틱스·이벤트 기반 분산 시스템·AI-native 개발 문화 측면에서 후보자의 CSMS 및 Voltbot 경험과 도메인·아키텍처 궁합이 우수합니다. 다만 주력 언어가 C#(.NET)이고 오클랜드 알바니 하이브리드 출근 및 연봉(NZD 72.80/hr 충족 여부) 확인이 필요하므로, 사내 Java/폴리글롯 팀 전환 가능성 또는 비자 스폰서 조건 확인 후 지원을 권장합니다. |
| 85 | **64.5** | SEEK검색 | Theta | [Lead Integration Consultant](https://www.seek.co.nz/jobs?keywords=Theta+Lead+Integration+Consultant) | Auckland / Wellington / Christchurch / Tauranga, New Zealand | 🟡 가능 | NZD 140,000 - NZD 180,000+ (base, estimated; SEEK listing states 'Competitive salary') | 70 | 68 | 74 | 72 | 58 | 68 | 다중 PG 결제 및 EV 로밍·PKI 연동 아키텍처를 설계한 경험이 엔터프라이즈 통합 리드의 문제 해결 역량과는 잘 맞지만, 실제 Theta 공고는 Microsoft Azure 통합 스택(APIM·Service Bus·Logic Apps·C#/.NET) 중심이라 주력 스택(Kotlin·Go·GCP)과의 직접 겹침이 낮습니다. 또한 컨설팅 직함 및 미공개 연봉 구조상 Green List Tier 1 요건(ANZSCO 261313/261311 실무 개발 명시 및 기본급 시급 NZD 72.80 이상) 충족 여부를 사전 검증해야 합니다. |
| 86 | **63.9** | 미검증(커리어홈) | Kernel Wealth | [Senior Software Engineer (.NET / Backend)](https://careers.kernelwealth.co.nz/) | Auckland, New Zealand (Hybrid) | 🟡 가능 | NZD 140,000 - NZD 210,000 (오클랜드 시니어 기준 통상 NZD 145,000 - NZD 175,000 + 연간 성과 보너스) | 65 | 76 | 75 | 70 | 38 | 88 | 핀테크·금융 원장·코어뱅킹 연동 도메인은 테디의 결제/원장/무중단 정합성 경력과 잘 맞으나, C#/.NET(함수형)·AWS Lambda·DynamoDB 중심 스택이라 Kotlin/Go/K8s 주력과는 괴리가 큽니다. 또한 INZ 인증 고용주 여부와 해외 비자 스폰서십이 확인되지 않았고 연봉 하단(NZD 140k)은 Green List 기준(NZD 151,424 @ 40h)에 미달하므로, 폴리글랏 전환 허용 여부와 NZD 152k+ 기본급 및 비자 지원을 선확인한 뒤 지원하는 것이 좋습니다. |
| 87 | **63.6** | 미검증(커리어홈) | Microsoft New Zealand | [AI Copilot Solution Engineer](https://careers.microsoft.com/) | Auckland, New Zealand | 🔴 낮음 | NZD 145,000–NZD 185,000 기본급 추정 (+ 20–30% OTI 인센티브 및 RSU 별도, 총보상 NZD 180,000–NZD 230,000+) | 72 | 80 | 85 | 88 | 68 | 82 | Microsoft NZ(INZ 인증 고용주)에서 AI 에이전트·Groundedness 경험을 살릴 수 있는 매력적인 포지션이나, 프리세일즈 중심의 Solution Engineer 직무 특성상 ANZSCO 225213/261112로 분류될 위험이 있어 Green List Tier 1(261313) 직행에는 불확실성이 큽니다. 또한 기본급 외 20~30% OTI 변동 상여 비중이 있어 NZD 72.80/hr(연 NZD 151,424 @ 40h) 순수 기본급 충족 여부와 AEWV 스폰서십 조건을 채용 단계에서 반드시 확인해야 합니다. |
| 88 | **63.6** | SEEK검색 | Robotron New Zealand Limited | [Software Developer / IoT (Cleantech & Energy Management)](https://www.seek.co.nz/jobs?keywords=Robotron+New+Zealand+Limited+Software+Developer+%2F+IoT+%28Cleantech+%26+Energy+Management%29) | Christchurch Central, Canterbury, New Zealand | 🔴 낮음 | NZD 75,000 – NZD 100,000 / year (SEEK 공고 명시) | 68 | 95 | 72 | 58 | 82 | 96 | EV 충전·OCPP·전력 모니터링 도메인 일치도(96점)와 연 6주 휴가(95점)는 매우 뛰어나지만, SEEK 공고 연봉이 NZD 75,000~NZD 100,000으로 주니어~미드급에 해당해 Green List Tier 1 기준(NZD 72.80/hr, 연 NZD 141,960~NZD 151,424)에 크게 미달합니다. 9.5년 차 시니어·스태프급 경력에는 보상·직급과 비자 요건 모두 맞지 않으므로, 사내 Senior 포지션 별도 협의가 없다면 우선순위를 낮추는 것이 합리적입니다. |
| 89 | **63.6** | SEEK검색 | Salt (Client Employer) | [Principal Platform Engineer](https://www.seek.co.nz/jobs?keywords=Salt+%28Client+Employer%29+Principal+Platform+Engineer) | Auckland CBD / Hybrid, New Zealand | 🟡 가능 | NZD 175,000 - NZD 185,000 p.a. (base) + 15% bonus + benefits | 65 | 64 | 65 | 78 | 54 | 74 | 연봉(NZD 175k~NZD 185k + 보너스 15%)은 Green List Tier 1 기준(NZD 72.80/hr)을 크게 상회하고 Principal IC 트랙 매력도도 높지만, 채용 에이전시(Salt) 경유 비공개 고객사라 INZ 공인 고용주 여부와 해외 비자 스폰서십 가능성을 먼저 확인해야 합니다. 특히 동일 연봉대 Salt 오클랜드 Principal 공고 기준 핵심 스택이 Azure·DevSecOps·C# .NET으로 확인되어, 테디의 주력인 Kotlin/Java·Go·GCP와의 스택 괴리를 메울 수 있는지(폴리글랏 허용 여부) 사전 검증이 필수입니다. |
| 90 | **63.4** | 미검증(커리어홈) | Rocket Lab | [Senior Software Engineer - Web Services](https://www.rocketlabusa.com/careers/) | Auckland (Mount Wellington), New Zealand | 🟡 가능 | NZD 110,000 - NZD 160,000+ (Senior Web/Backend 오퍼 밴드 약 NZD 135,000 - NZD 160,000+ base 예상, + RKLB RSU equity) | 35 | 60 | 55 | 85 | 72 | 75 | 하드웨어 연계 M2M 서비스, 풀스택 웹(TS/React) 및 대규모 분산 백엔드·관측성 경험이 잘 맞닿아 있으며 글로벌 딥테크 기업으로서 커리어 가치가 매우 높습니다. 다만 마운트 웰링턴 현장 상주 근무와 높은 업무 강도(Glassdoor 3.2~3.5점), 그리고 RSU 제외 기본급 기준 Tier 1 임금 요건(NZD 151.4k/40h) 충족 및 ITAR 수출통제 신원조회 가능 여부를 오퍼 단계에서 반드시 확인해야 합니다. |
| 91 | **62.7** | 미검증(커리어홈) | Southern Cross Health Insurance | [Senior Backend Engineer (Customer Growth / Digital Squad)](https://www.southerncross.co.nz/group/careers) | Auckland (Hybrid) | 🟡 가능 | NZD 120,000 - NZD 180,000 (오클랜드 시니어 중앙값 약 NZD 140k-NZD 165k+) | 68 | 90 | 60 | 68 | 56 | 62 | 법정 연차 20일에 웰빙 데이 5일과 건강보험 지원 등 휴가·복지 조건은 뉴질랜드 최고 수준이지만, Glassdoor/Indeed 평점이 3.1~3.6점대로 다소 낮고 연봉 밴드(NZD 120k~NZD 180k) 역시 Green List Tier 1(NZD 72.80/hr) 경계선에 걸쳐 있어 상단 협상이 필수적입니다. 또한 Azure 및 .NET/C# 비중이 높아 Kotlin/Go·GCP 중심인 Teddy의 핵심 스택과 간극이 있으므로, Node.js/TypeScript·Kubernetes·마이크로서비스 경험을 매개로 포지셔닝하는 전략이 필요합니다. |
| 92 | **60.5** | SEEK검색 | Beca | [Senior Software Engineer](https://www.seek.co.nz/jobs?keywords=Beca+Senior+Software+Engineer) | Auckland, New Zealand | 🟡 가능 | NZD 130,000 - NZD 160,000 (공고 미기재, 오클랜드 시니어 시장 및 컨설팅 업계 추정) | 68 | 78 | 74 | 65 | 48 | 62 | 뉴질랜드 공인 고용주(AEWV)이자 하이브리드·웰빙 휴가 등 근무 환경이 안정적이지만, 핵심 스택이 C#/.NET/Blazor/Azure 중심이라 Kotlin·Go·GCP 기반 경력과 기술적 간극이 큽니다. 또한 컨설팅 업계 특성상 기본급이 순수 테크 기업보다 다소 낮은 편이므로 Green List Tier 1 기준(NZD 141,960~NZD 151,424) 충족 여부를 오퍼 단계에서 반드시 확인해야 합니다. |
| 93 | **60.5** | SEEK검색 | Sandfield | [Senior Software Developer](https://www.seek.co.nz/jobs?keywords=Sandfield+Senior+Software+Developer) | Auckland / Hybrid, New Zealand | 🟡 가능 | NZD 140,000 - NZD 165,000+ (Auckland Senior Software Developer 기준; Sandfield 전반 개발자 평균 대비 시니어 상위 밴드 필요) | 68 | 65 | 72 | 65 | 52 | 66 | INZ 인증 고용주로서 Green List Tier 1 직군 요건은 갖추었으나, 주력 기술 스택이 Microsoft .NET(C#) 중심이어서 Kotlin/Java·Go·GCP 기반의 테디와 기술적 미스매치가 크고 연봉 역시 Tier 1 기준선(NZD 151,424) 경계에 있어 오퍼 검증이 필요합니다. 장기 근속과 안정적인 오클랜드 하이브리드 문화는 강점이지만, 기술 스택 전환 부담과 도메인 거리감 때문에 우선순위가 높은 포지션은 아닙니다. |
| 94 | **60.2** | 미검증(커리어홈) | Trimble | [Embedded Firmware / Software Engineer](https://careers.trimble.com/) | Christchurch, New Zealand | 🟡 가능 | NZD 115,000 – NZD 145,000/yr (크라이스트처치 일반/시니어 소프트웨어·펌웨어 평균 ~NZD 94k–NZD 140k, 최상위 시니어 최대 ~NZD 150k) | 58 | 72 | 74 | 76 | 38 | 72 | Trimble 크라이스트처치 R&D 허브는 INZ 공인고용주로서 비자 스폰서십·리로케이션 지원과 워라밸(9-day fortnight 등)이 강점이지만, C++/C# 기반 임베디드 펌웨어 역할로 후보자의 주력 스택(Kotlin/Spring·Go·TS·GCP)과 괴리가 큽니다. 또한 시니어/프린시펄 레벨로 상향 오퍼를 받지 못하면 크라이스트처치 펌웨어 연봉대 특성상 Green List Tier 1 기준(NZD 72.80/hr) 충족이 아슬아슬할 수 있습니다. |
| 95 | **56.2** | SEEK검색 | Smartrak | [Head of Technology](https://www.seek.co.nz/jobs?keywords=Smartrak+Head+of+Technology) | Auckland / Hamilton, New Zealand | 🔴 낮음 | NZD 180,000 - NZD 230,000+ (공고 미기재, NZ SLT 기술총괄 시장가 추정) | 68 | 66 | 65 | 72 | 62 | 90 | EV 플릿 관리·IoT 하드웨어 텔레메트리 SaaS 도메인과 클라우드 아키텍처·AI 도입 총괄 역할은 테디의 VoltUp CSMS 및 Voltbot 경험과 강하게 맞물립니다. 다만 약 20명 규모와 하드웨어/물류까지 관장하는 SLT 임원급(ANZSCO 1351xx ICT Manager 추정) 포지션이라 Green List Tier 1(261313 등 개발직) 직통 영주권 요건에서 제외될 위험이 크므로 지원 전 비자 분류 확인이 필수적입니다. |
| 96 | **50.4** | 미검증(커리어홈) | Gallagher Group | [Senior Network Engineer & Cloud Architect (Projects)](https://www.gallagher.com/en-NZ/Careers) | Hamilton, New Zealand | 🔴 낮음 | NZD 140,000 - NZD 165,000 | 68 | 66 | 80 | 72 | 48 | 68 | Gallagher Group은 INZ 인증 고용주로 AEWV 비자 스폰서십이 가능하지만, 본 포지션은 네트워크 엔지니어(263111) 성격이 강해 Green List Tier 1 직종 요건(2613xx/262112) 및 해밀턴 연봉 기준(NZD 72.80/hr) 충족 여부가 불확실합니다. 또한 Azure/AWS 하이브리드 네트워크 인프라 중심(80~90% 프로젝트)이라 후보자의 핵심 강점인 Kotlin/Go/TS 기반 백엔드·제품 소프트웨어 개발 및 AI 플랫폼 역량과는 기술적 괴리가 큽니다. |
| 97 | **50.1** | SEEK검색 | TSB | [Head of Core Banking Platforms](https://www.seek.co.nz/jobs?keywords=TSB+Head+of+Core+Banking+Platforms) | Auckland CBD / Wellington Central | 🔴 낮음 | NZD 180,000 - NZD 240,000+ (base, estimated for NZ bank Head-level IT leadership) | 65 | 90 | 52 | 60 | 45 | 86 | 결제·원장·무중단 마이그레이션 도메인 적합도와 연차+5일 Me Days 등 복지는 우수하지만, 실제 업무가 클라우드 네이티브 IC 개발이 아닌 은행 상용 벤더(Temenos·Dynamics 등) 및 예산·인력 관리 중심의 Head 직무입니다. 특히 관리직 ANZSCO(135199)로 분류될 경우 Green List Tier 1 직종 요건에서 벗어나고 NZ 은행권 경력을 요구하므로, 해외 비자 스폰서십 및 기술 스택 적합성 측면에서 우선순위가 낮습니다. |
| 98 | **48.2** | 미검증(커리어홈) | Amazon Web Services (AWS) | [Senior Manager, Solutions Architecture](https://www.amazon.jobs/) | Auckland / Wellington, New Zealand | 🔴 낮음 | NZD 180,000 – NZD 235,000+ (기본급 기준 추정, RSU·보너스 별도) | 30 | 65 | 65 | 88 | 62 | 62 | 연봉은 Green List Tier 1 기준(NZD 72.80/hr)을 충분히 상회하지만, 프리세일즈 아키텍처 조직 관리직이라 261313 등 Tier 1 적격 ANZSCO 코드로 인정받기 어렵습니다. 또한 AWS의 엄격한 주 5일 전면 출근(RTO) 정책과 낮은 워라밸 평점(3.4~3.6/5.0), 핸즈온 개발(Kotlin/Go/GCP)에서 벗어난 관리직 성격을 고려하면 이민·직무 적합도 모두 보수적으로 봐야 합니다. |
| 99 | **45.6** | 미검증(커리어홈) | Rocket Lab | [Software Engineer II - Data Engineering](https://www.rocketlabusa.com/careers/) | Auckland, New Zealand | 🔴 낮음 | NZD 110,000 - NZD 135,000 (mid-level SWE II band in Auckland; below Tier 1 threshold unless placed at top/senior band) | 38 | 62 | 50 | 74 | 58 | 72 | Rocket Lab은 글로벌 우주항공 브랜드 가치가 높지만 SWE II(미드레벨) 포지션은 9.5년 차 경력 대비 연봉·직급이 낮아 Green List Tier 1 임금 기준(NZD 72.80/hr) 미달 위험이 크고, 풀 온사이트·ITAR 보안 제약·낮은 Glassdoor 평점(3.2) 부담이 있습니다. Python 중심 스택과 미드레벨 밴드를 고려하면 이 포지션은 우선순위가 낮으며, 지원 시 Senior Data Platform 이상 직급과 ITAR 적용 여부를 우선 확인해야 합니다. |
| 100 | **32.8** | SEEK검색 | Tower Insurance | [Senior Power Platform Engineer](https://www.seek.co.nz/jobs?keywords=Tower+Insurance+Senior+Power+Platform+Engineer) | Auckland, New Zealand | 🔴 낮음 | NZD 120,000 - NZD 145,000+ / year (오클랜드 Senior Power Platform 시장 벤치마크, 공고 미기재) | 68 | 66 | 63 | 45 | 20 | 48 | Tower Insurance는 뉴질랜드의 유서 깊은 대기업 보험사로 AEWV 비자 스폰 가능성은 있으나, 본 포지션은 Microsoft Power Platform·M365 로우코드 중심이라 후보자의 JVM/Go/React/GCP 코어 스택과 거의 겹치지 않습니다. 예상 연봉 밴드(NZD 120k–NZD 145k+) 역시 Green List Tier 1 기준(NZD 151,424/년 @ 40h)에 아슬아슬하거나 미달할 가능성이 높아 해외 이주 타깃 포지션으로는 추천하기 어렵습니다. |

---

## 6. 오퍼 협상 및 영문 이력서(`teddy-resume`) 제출 체크리스트

1. **계약 주당 근로시간(`37.5h` vs `40h`) 확인**:
   - INZ 시급 산정식은 `연간 보장 기본급 ÷ 52주 ÷ 주당 계약시간`입니다.
   - 주 `37.5시간` 계약(은행·에너지사 다수): 연 기본급 **`NZD 141,960`** 이상이면 시급 `NZD 72.80` 충족
   - 주 `40시간` 계약(일반 테크 기업 다수): 연 기본급 **`NZD 151,424`** 이상이면 시급 `NZD 72.80` 충족
2. **KiwiSaver 포함 `Total Remuneration` 함정 주의**:
   - 일부 뉴질랜드 기업은 고용주 KiwiSaver(3%)를 연봉 총액에 포함해 표기합니다. Green List Tier 1 심사는 **순수 보장 기본급(Base Salary)** 만 인정하므로, 오퍼 레터의 Base Salary 항목 단독으로 `NZD 72.80/hr` 이상인지 반드시 확인해야 합니다.
3. **타겟 기업군별 `teddy-resume` 영문 하이라이트 배치 전략**:
   - **Xero (`AI Harness`) / Tracksuit (`Senior SRE`, `Senior Full Stack`) / Partly (`Principal`, `Senior SWE`)**: `Voltbot - Agent Routing and AI-Assisted Incident Diagnosis` (Groundedness `87.7% -> 100%`, 비용 46% 절감) + `External-to-Internal Product Matching` (카카오스타일 N:M 매칭) + `Multi-Provider Payments` 상단 배치
   - **Trade Me (`Snr Full Stack - Platforms`, `Principal SWE`)**: `External-to-Internal Product Matching & Search/Catalog Pipelines` + `Cross-Service Observability (OpenTelemetry)` 상단 배치
   - **Halter (`Lead/Senior SWE - Platform`, `Data Platforms`) / EROAD**: `Charger Connection Layer: Go WebSocket Gateway (csms-gw)` (1만 대 충전기, 초당 2,000건 재접속 실패 `3,414 -> 0`) + `OpenTelemetry` (로그 비용 85% 절감) 상단 배치
