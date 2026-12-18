import type { Lang, Localized } from '@/lib/resume-types';

const localized = (ko: string, en: string = ko): Localized => ({ ko, en });

const multiPgArchitectureDiagram = localized(`flowchart TD
  Req["pay / rePay<br/>order=ORD-240915-001<br/>user=421 method=17 point=2000"] --> Lock["distributed lock<br/>payment-user-process:421"]
  Lock --> Hold["PointUpdater.hold()<br/>wallet -> HOLD 2000P"]
  Hold --> Ready["createWithReady()<br/>payment READY"]
  Ready --> Sub["resolve subscription<br/>methodId=17 or primary"]
  Sub --> Vendor["Payment Provider Router<br/>Kakao Pay / Toss Payments / Kakao T<br/>selected: Kakao T"]
  subgraph PGV["Payment Provider Layer"]
    direction TD
    Vendor --> Keys["read vendor keys<br/>pgPayKey + token"]
    Keys --> Api["vendor client.pay(...)"]
    Api --> Tx["save pgTransactionId<br/>paymentId / tid / paymentKey"]
  end
  Tx --> Result{"approval result"}
  Result -->|success| Done["updateSuccess<br/>payment PAID<br/>point HOLD->CONFIRM"]
  Result -->|fail| Fail["updateFailed<br/>releaseHold(order)"]
  Fail --> Recovery["repair / retry / failover"]
  classDef vendor fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class Vendor,Keys,Api,Tx vendor;
  style PGV fill:#eef7fb,stroke:#0f4c81,stroke-width:2px,color:#0f172a;`);

const chargingOrderIsolationDiagram = localized(
  `flowchart TB
  subgraph before["기존 — 앱 기능과 충전 경로가 한 서비스"]
    direction TB
    A1["앱 트래픽<br/>대량 푸시 · 차량 조회"] --> FE["앱 서버(feapp) 한 파드<br/>같은 Tomcat · 같은 비동기 풀"]
    A2["CSMS 충전 인증·주문"] --> FE
    FE --> EXT["외부 연동 동기 호출<br/>(차량 인증서 조회)"]
    EXT -. "지연 → 스레드 고갈" .-> X["충전 인증 타임아웃<br/>충전 시작 실패"]
  end
  subgraph after["개선 — 충전 경로 물리 격리"]
    direction TB
    B1["앱 트래픽"] --> FE2["앱 서버(feapp)<br/>앱 부가 기능"]
    FE2 --> CG["CallGuard<br/>전용 풀 · 서킷 브레이커 · 총 대기 상한"] --> EXT2["외부 연동"]
    B2["CSMS 충전 인증·주문"] --> VO["voltup-order 별도 서비스<br/>앱 없이 성립하는 충전 주문 경로"]
    VO --> OK["앱 장애·외부 지연과 무관하게<br/>충전 시작"]
  end
  before ~~~ after
  classDef bad fill:#fdecec,stroke:#b42318,color:#0f172a;
  classDef good fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class X bad;
  class VO,CG,OK good;`,
  `flowchart TB
  subgraph before["Before — app features and the charging path share one service"]
    direction TB
    A1["App traffic<br/>mass push · vehicle lookups"] --> FE["App server (feapp) pod<br/>shared Tomcat · shared async pool"]
    A2["CSMS charging auth & orders"] --> FE
    FE --> EXT["Synchronous external calls<br/>(vehicle certificate lookup)"]
    EXT -. "latency → thread exhaustion" .-> X["Charging auth timeouts<br/>failed charging starts"]
  end
  subgraph after["After — charging path physically isolated"]
    direction TB
    B1["App traffic"] --> FE2["App server (feapp)<br/>non-essential features"]
    FE2 --> CG["CallGuard<br/>dedicated pool · circuit breaker · total wait cap"] --> EXT2["External integrations"]
    B2["CSMS charging auth & orders"] --> VO["voltup-order (separate service)<br/>order path that works without the app"]
    VO --> OK["Charging starts regardless of<br/>app outages or external latency"]
  end
  before ~~~ after
  classDef bad fill:#fdecec,stroke:#b42318,color:#0f172a;
  classDef good fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class X bad;
  class VO,CG,OK good;`,
);

const chargerGatewayLifecycleDiagram = localized(
  `sequenceDiagram
  autonumber
  participant C as 충전기
  participant G as csms-gw (Go)
  participant Q as Pub/Sub
  participant S as CSMS
  C->>G: WebSocket 접속 (OCPP 1.6·2.1)
  Note over G: 상한 초과 → 503 + Retry-After
  G->>Q: Boot · Authorize
  Q->>S: 처리
  S-->>Q: 응답
  Q-->>G: 응답
  G-->>C: 응답
  C->>G: Heartbeat
  G-->>C: 게이트웨이 직답 (옵션)
  C->>G: 충전 시작 · 종료
  G->>Q: 핵심 메시지 (실패 시 재전달·DLQ)
  Note over S: CSMS 배포·장애
  Note over C,G: 연결은 게이트웨이에 유지
  S->>Q: 원격 시작 등 명령
  Q->>G: 세션 가진 인스턴스로
  G-->>C: 명령 (끊겼으면 대기열 → 재접속 시)`,
  `sequenceDiagram
  autonumber
  participant C as Charger
  participant G as csms-gw (Go)
  participant Q as Pub/Sub
  participant S as CSMS
  C->>G: WebSocket connect (OCPP 1.6·2.1)
  Note over G: over cap → 503 + Retry-After
  G->>Q: Boot · Authorize
  Q->>S: Process
  S-->>Q: Response
  Q-->>G: Response
  G-->>C: Response
  C->>G: Heartbeat
  G-->>C: gateway reply (optional)
  C->>G: Start · Stop transaction
  G->>Q: core messages (redelivery · DLQ)
  Note over S: CSMS deploy / outage
  Note over C,G: connection stays on gateway
  S->>Q: remote start etc.
  Q->>G: to the session's instance
  G-->>C: command (offline → queue → on reconnect)`,
);

const chargerGatewayDiagram = localized(
  `flowchart TB
  subgraph before["기존 — 충전기가 CSMS에 직접 연결"]
    direction LR
    C0["충전기 약 1만 대"] -->|"WebSocket /ocpp"| S0["CSMS 파드 ×7<br/>연결 유지 + 메시지 처리를 함께<br/>Tomcat 한도 8,192"]
    S0 --> D0[("Cloud SQL")]
    S0 -. "배포 때마다 연결 전부 끊김<br/>→ 재접속 폭주" .-> C0
  end
  subgraph after["개선 — 연결과 처리를 분리 (파란색 = 새로 추가)"]
    direction TB
    C1["충전기"] -->|"① WebSocket /ocpp"| M["Istio 진입점<br/>역할: 게이트웨이 Ready 판정"]
    M -->|"② Ready"| G["csms-gw (Go)<br/>역할: 연결 유지 · 세션 한도 · 폭주 시 503"]
    M -. "② Not Ready → 자동 복귀" .-> S1["CSMS (기존)<br/>역할: 메시지 처리만"]
    G -->|"③-A 패스스루 (1단계 투입)"| S1
    G -->|"③-B 핵심 메시지"| Q[("Pub/Sub 경로<br/>역할: CSMS 배포 중 보관 · 재전달")]
    Q --> S1
    S1 -->|"④ 원격 명령"| Q
    G <--> R[("Redis<br/>역할: 충전기 → 인스턴스 세션 디렉터리")]
    G --> W["충전기별 대기열<br/>역할: 끊긴 동안 명령 보관 → 재접속 직후 전달"]
  end
  before ~~~ after
  classDef added fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef existing fill:#f1f5f9,stroke:#94a3b8,color:#334155;
  classDef pain fill:#fdecec,stroke:#b42318,color:#0f172a;
  class M,G,Q,R,W added;
  class C0,C1,S1,D0 existing;
  class S0 pain;`,
  `flowchart TB
  subgraph before["Before — chargers connect directly to CSMS"]
    direction LR
    C0["~10,000 chargers"] -->|"WebSocket /ocpp"| S0["CSMS pods ×7<br/>hold connections and process messages<br/>Tomcat limit 8,192"]
    S0 --> D0[("Cloud SQL")]
    S0 -. "every deploy drops all connections<br/>→ reconnect surge" .-> C0
  end
  subgraph after["After — connections separated from processing (blue = new)"]
    direction TB
    C1["Chargers"] -->|"① WebSocket /ocpp"| M["Istio entry<br/>role: checks gateway readiness"]
    M -->|"② ready"| G["csms-gw (Go)<br/>role: hold connections · session caps · 503 on surges"]
    M -. "② not ready → automatic fallback" .-> S1["CSMS (existing)<br/>role: message processing only"]
    G -->|"③-A pass-through (stage 1)"| S1
    G -->|"③-B core messages"| Q[("Pub/Sub path<br/>role: hold and redeliver during CSMS deploys")]
    Q --> S1
    S1 -->|"④ remote commands"| Q
    G <--> R[("Redis<br/>role: charger → instance session directory")]
    G --> W["Per-charger queue<br/>role: keep commands while offline → deliver on reconnect"]
  end
  before ~~~ after
  classDef added fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef existing fill:#f1f5f9,stroke:#94a3b8,color:#334155;
  classDef pain fill:#fdecec,stroke:#b42318,color:#0f172a;
  class M,G,Q,R,W added;
  class C0,C1,S1,D0 existing;
  class S0 pain;`,
);

const observabilityContractDiagram = localized(
  `flowchart LR
  Charger["충전기<br/>OCPP transactionId"] --> Csms["CSMS"]
  Csms -->|"Pub/Sub<br/>traceparent + baggage"| Feapp["앱 서버"]
  Feapp -->|"HTTP"| ChargerSvc["charger-service"]
  Feapp -->|"Pub/Sub"| Billing["billing"]
  ChargerSvc -->|"Pub/Sub"| Roaming["roaming"]
  Keys["조인 키 3개<br/>charging_id · order_number · trace_id"] -.-> Csms
  Keys -.-> Billing
  Csms --> Trace[("Cloud Trace<br/>충전 1건 = 트리 1개")]
  Feapp --> Trace
  Billing --> Trace
  classDef key fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class Keys,Trace key;`,
  `flowchart LR
  Charger["Charger<br/>OCPP transactionId"] --> Csms["CSMS"]
  Csms -->|"Pub/Sub<br/>traceparent + baggage"| Feapp["App server"]
  Feapp -->|"HTTP"| ChargerSvc["charger-service"]
  Feapp -->|"Pub/Sub"| Billing["billing"]
  ChargerSvc -->|"Pub/Sub"| Roaming["roaming"]
  Keys["Three join keys<br/>charging_id · order_number · trace_id"] -.-> Csms
  Keys -.-> Billing
  Csms --> Trace[("Cloud Trace<br/>one session = one trace tree")]
  Feapp --> Trace
  Billing --> Trace
  classDef key fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class Keys,Trace key;`,
);

const paymentFailureRoutingDiagram = localized(
  `flowchart TD
  Call["PG 승인 호출<br/>(승인권 AUTHORIZED 선점 후)"] --> Result{"PG 응답"}
  Result -->|"승인"| Paid["PAID 확정"]
  Result -->|"거절 확정<br/>카드사 거절·잔액 부족"| Denied["FAILED + 미수 생성<br/>승인권 반납 · 메시지 ACK<br/>(같은 거절 반복 호출 안 함)"]
  Result -->|"결과 모름<br/>응답 유실·타임아웃"| Held["AUTHORIZED 유지<br/>미수 만들지 않음<br/>→ 고객 충전 차단·미납 알림 없음"]
  Held --> Recheck{"재진입 시 PG 실승인 조회"}
  Recheck -->|"실승인"| Backfill["자동 PAID 백필"]
  Recheck -->|"미승인 확정"| Release["승인권 반납 후 정상 재승인"]
  Recheck -->|"판단 불가"| Manual["차단 + Slack 알림<br/>사유 필수 수동 반납 API"]
  classDef held fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class Held,Recheck held;`,
  `flowchart TD
  Call["Payment-gateway approval call<br/>(after claiming AUTHORIZED)"] --> Result{"Gateway response"}
  Result -->|"approved"| Paid["PAID"]
  Result -->|"definitive decline<br/>card declined, insufficient funds"| Denied["FAILED + unpaid balance<br/>release ownership, ACK message<br/>(no repeated calls for the same decline)"]
  Result -->|"unknown outcome<br/>lost response, timeout"| Held["Keep AUTHORIZED<br/>no unpaid balance<br/>→ no charging block or overdue notice"]
  Held --> Recheck{"On re-entry: query gateway first"}
  Recheck -->|"approved there"| Backfill["Backfill to PAID"]
  Recheck -->|"confirmed not approved"| Release["Release ownership, approve normally"]
  Recheck -->|"undetermined"| Manual["Block + Slack alert<br/>manual release API with reason"]
  classDef held fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class Held,Recheck held;`,
);

const multiVendorContractDiagram = localized(`flowchart TD
  Vendors["VendorType<br/>Kakao Pay / Toss Payments / Kakao T"] --> Select["VendorChecker.select(vendorType)"]
  Select --> Required["Required on all vendors<br/>VendorPaymentProcessor<br/>VendorMethodProcessor"]
  Select --> Partial["Required on some vendors<br/>VendorPaymentOnceProcessor<br/>(KakaoPay only)"]
  Select --> Optional["Optional extensions<br/>RepairService / vendor hooks"]
  Required --> Validate["@RequiredVendor<br/>+ VendorRequirementsValidator"]
  Partial --> Validate
  Validate --> Boot{"startup validation"}
  Boot -->|missing| Error["application start fail"]
  Boot -->|ok| Route["route to concrete impl"]
  classDef core fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef optional fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  classDef error fill:#fff1f2,stroke:#be123c,stroke-width:2px,color:#0f172a;
  class Vendors,Select,Required,Partial,Validate,Route core;
  class Optional optional;
  class Error error;`);

const kakaoTLinkAndCardDiagram = localized(
  `flowchart TD
  User["VoltUp member<br/>encrypted CI"] --> OAuth["Kakao T OAuth<br/>external account + encrypted CI"]
  OAuth --> Link["identity-service<br/>linked auth method"]
  Link --> Session["mobile-gateway link session<br/>ACCOUNT + PAYMENT"]
  Session --> Ready["payment-service init<br/>READY 상태 전환"]
  Ready --> Active["confirm success<br/>ACTIVE 상태 전환"]`,
  `flowchart TD
  User["VoltUp member<br/>encrypted CI"] --> OAuth["Kakao T OAuth<br/>external account + encrypted CI"]
  OAuth --> Link["identity-service<br/>linked auth method"]
  Link --> Session["mobile-gateway link session<br/>ACCOUNT + PAYMENT"]
  Session --> Ready["payment-service init<br/>READY transition"]
  Ready --> Active["confirm success<br/>ACTIVE transition"]`,
);

const vehiclePncDiagram = localized(
  `flowchart TD
  VehicleInfoReg["차량 정보 등록<br/>차량번호=12가3456"] --> CheckA["차량 정보 기준<br/>자동 매핑 시도"]
  PncReg["PnC 등록<br/>차량식별자=VID-7K3Q9M"] --> CheckB["차량식별자 기준<br/>자동 매핑 시도"]
  CheckA --> Match{"매핑 안 된 상대가<br/>정확히 1개?"}
  CheckB --> Match
  Match -->|yes| Link["차량 정보와 식별자 연결<br/>중복 연결 방지"]
  Match -->|no| Manual["사용자 선택으로 전환"]
  Manual --> Confirm["사용자 확인 후 연결"]
  Link --> Auth["충전 인증<br/>사용자 / 인증 태그"]
  Confirm --> Auth
  Auth --> Context["앱/운영 화면<br/>차량 컨텍스트"]
  Auth --> Charge["충전 시작"]`,
  `flowchart TD
  VehicleInfoReg["vehicle info registration<br/>plate=12GA3456"] --> CheckA["try auto-link<br/>from vehicle info"]
  PncReg["PnC registration<br/>vehicle identifier=VID-7K3Q9M"] --> CheckB["try auto-link<br/>from vehicle identifier"]
  CheckA --> Match{"exactly one<br/>unlinked counterpart?"}
  CheckB --> Match
  Match -->|yes| Link["link vehicle info<br/>and identifier"]
  Match -->|no| Manual["switch to user selection"]
  Manual --> Confirm["user-confirmed link"]
  Link --> Auth["charging authorization<br/>user / auth tag"]
  Confirm --> Auth
  Auth --> Context["vehicle context<br/>for app and operations"]
  Auth --> Charge["start charging"]`,
);

const vehicleDataTreeDiagram = localized(
  `flowchart TD
  Lookup["차량정보 조회<br/>차량번호=12가3456 소유자=강**"] --> LookupResult["브랜드명=현대<br/>차량군=전기 SUV<br/>모델명=아이오닉 5"]
  LookupResult --> Normalize["차량 기준 트리<br/>조회 또는 생성"]
  Normalize --> Brand["브랜드 노드<br/>현대"]
  Brand --> Category["차량군 노드<br/>전기 SUV"]
  Category --> ModelNode["모델 노드<br/>아이오닉 5"]
  ModelNode --> Model["차량 모델 기준 데이터<br/>이미지 / 등록 수"]
  Model --> VehicleInfo["사용자 차량 정보<br/>차량번호 + 차량 모델 연결"]
  Brand --> Selection["차량 선택 UI<br/>공통 기준"]
  Category --> Selection
  ModelNode --> Selection
  Notice["운영 공지<br/>선택 노출"] -.-> Brand
  Notice -.-> Category
  Notice -.-> ModelNode
  Warning["차량 경고<br/>주의 노출"] -.-> Brand
  Warning -.-> Category
  Warning -.-> ModelNode
  Brand -.-> Display["앱 차량 상세<br/>조건에 따라 노출"]
  Category -.-> Display
  ModelNode -.-> Display
  Brand -.-> Notify["대상자 알림 발송<br/>조건 충족 시 전개"]
  Category -.-> Notify
  ModelNode -.-> Notify
  classDef notice fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
  classDef warning fill:#fee2e2,stroke:#dc2626,stroke-width:2px,color:#7f1d1d;
  class Notice notice;
  class Warning warning;`,
  `flowchart TD
  Lookup["vehicle information lookup<br/>plate=12GA3456 owner=K**"] --> LookupResult["brand name=Hyundai<br/>category=electric SUV<br/>model name=Ioniq 5"]
  LookupResult --> Normalize["look up or create<br/>vehicle reference tree"]
  Normalize --> Brand["brand node<br/>Hyundai"]
  Brand --> Category["category node<br/>electric SUV"]
  Category --> ModelNode["model node<br/>Ioniq 5"]
  ModelNode --> Model["vehicle-model reference<br/>image / registration count"]
  Model --> VehicleInfo["user vehicle info<br/>plate + model link"]
  Brand --> Selection["vehicle selection UI<br/>shared reference"]
  Category --> Selection
  ModelNode --> Selection
  Notice["operational notice<br/>optional exposure"] -.-> Brand
  Notice -.-> Category
  Notice -.-> ModelNode
  Warning["vehicle warning<br/>attention exposure"] -.-> Brand
  Warning -.-> Category
  Warning -.-> ModelNode
  Brand -.-> Display["vehicle detail screen<br/>conditionally shown"]
  Category -.-> Display
  ModelNode -.-> Display
  Brand -.-> Notify["targeted notifications<br/>expand when matched"]
  Category -.-> Notify
  ModelNode -.-> Notify
  classDef notice fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f;
  classDef warning fill:#fee2e2,stroke:#dc2626,stroke-width:2px,color:#7f1d1d;
  class Notice notice;
  class Warning warning;`,
);

const voltupHybridAppDiagram = localized(
  `flowchart TD
  Web["VoltUp WebView 화면"] --> Bridge["JSBridge 계약<br/>frontend -> native"]
  Bridge --> Window["새창 / 외부 URL 처리"]
  Bridge --> QR["QR 스캔<br/>ML Kit custom scanner"]
  Bridge --> Camera["카메라 권한 / lifecycle"]
  Bridge --> Push["FCM push token"]
  Bridge --> Version["강제 업데이트 / version branch"]
  QR --> Native["Android / iOS native layer"]
  Camera --> Native
  Push --> Native
  Version --> Native
  Native --> Observe["Crashlytics<br/>Dart + native error tracking"]
  Observe --> Fix["camera / FCM 안정화"]
  classDef web fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef native fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef ops fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Web,Bridge web;
  class Window,QR,Camera,Push,Version,Native native;
  class Observe,Fix ops;`,
  `flowchart TD
  Web["VoltUp WebView surface"] --> Bridge["JSBridge contract<br/>frontend -> native"]
  Bridge --> Window["new-window / external URL handling"]
  Bridge --> QR["QR scanning<br/>ML Kit custom scanner"]
  Bridge --> Camera["camera permission / lifecycle"]
  Bridge --> Push["FCM push token"]
  Bridge --> Version["forced update / version branch"]
  QR --> Native["Android / iOS native layer"]
  Camera --> Native
  Push --> Native
  Version --> Native
  Native --> Observe["Crashlytics<br/>Dart + native error tracking"]
  Observe --> Fix["camera / FCM stabilization"]
  classDef web fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef native fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef ops fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Web,Bridge web;
  class Window,QR,Camera,Push,Version,Native native;
  class Observe,Fix ops;`,
);

const voltupAppExtensionDiagram = localized(
  `flowchart TD
  Pain["앱 연결 검증 병목<br/>새창 / QR / 카메라 / 버전"] --> Extension["Chrome Extension<br/>app-like controls"]
  Extension --> Sim["브라우저에서 앱 의존 흐름 재현"]
  Extension --> Capture["API request capture"]
  Capture --> Template["row parser<br/>variable template"]
  Template --> Replay["Bulk Replay executor"]
  Replay --> QA["개발 QA 반복 시간 단축"]
  Replay --> Ops["Admin 미지원 단일 API<br/>운영 보정"]
  Ops --> Share["일회성 JS fetch -> 팀 도구"]
  classDef pain fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef tool fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Pain pain;
  class Extension,Sim,Capture,Template,Replay tool;
  class QA,Ops,Share result;`,
  `flowchart TD
  Pain["full app setup for every check<br/>new window / QR / camera / version"] --> Extension["Chrome Extension<br/>app-like controls"]
  Extension --> Sim["reproduce app-dependent flows in browser"]
  Extension --> Capture["API request capture"]
  Capture --> Template["row parser<br/>variable template"]
  Template --> Replay["Bulk Replay executor"]
  Replay --> QA["faster repeatable QA"]
  Replay --> Ops["targeted API corrections<br/>outside the operations console"]
  Ops --> Share["one-off JS fetch -> reusable team tool"]
  classDef pain fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef tool fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Pain pain;
  class Extension,Sim,Capture,Template,Replay tool;
  class QA,Ops,Share result;`,
);

const voltbotAgentPlatformDiagram = localized(
  `flowchart TD
  User["사내 사용자<br/>CS / 운영 / 개발"] --> Chat["Voltbot Web Chat<br/>세션 / 파일첨부 / 공유"]
  Chat --> Auth["Google OAuth + 권한<br/>role/user 기반 agent access"]
  Auth --> Router["Intent-based AgentRouter<br/>요청 의도 분류 / agent 결정"]
  Router --> Select["AgentSelector<br/>수동 선택 / 라우팅 결과 표시"]
  Select --> Runner["AgentRunner<br/>context / quota / interruption"]
  Runner --> Tools["ToolHandler<br/>tool_call / approval / answer"]
  Tools --> Log["GCP 운영 로그 조회"]
  Tools --> Guide["로그 분석 가이드"]
  Tools --> Code["GitHub 코드 근거"]
  Runner --> Stream["WebSocket streaming<br/>tool trail + 최종 답변"]
  Stream --> Ops["진단 / 근거 / 권장 조치"]
  classDef user fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef core fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef tool fill:#eef7fb,stroke:#3b556b,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class User user;
  class Chat,Auth,Router,Select,Runner,Stream core;
  class Tools,Log,Guide,Code tool;
  class Ops result;`,
  `flowchart TD
  User["Internal users<br/>CS / operations / engineers"] --> Chat["Voltbot Web Chat<br/>sessions / attachments / sharing"]
  Chat --> Auth["Google OAuth + permissions<br/>role/user based agent access"]
  Auth --> Router["Intent-based AgentRouter<br/>classify request / choose agent"]
  Router --> Select["AgentSelector<br/>manual choice / routing result"]
  Select --> Runner["AgentRunner<br/>context / quota / interruption"]
  Runner --> Tools["ToolHandler<br/>tool_call / approval / answer"]
  Tools --> Log["GCP production-log search"]
  Tools --> Guide["log-diagnosis guides"]
  Tools --> Code["GitHub code evidence"]
  Runner --> Stream["WebSocket streaming<br/>tool trail + final answer"]
  Stream --> Ops["diagnosis / evidence / actions"]
  classDef user fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef core fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef tool fill:#eef7fb,stroke:#3b556b,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class User user;
  class Chat,Auth,Router,Select,Runner,Stream core;
  class Tools,Log,Guide,Code tool;
  class Ops result;`,
);

const voltbotAgentLoopDiagram = localized(
  `flowchart TD
  Input["사용자 메시지<br/>질문 / 파일 / 세션 컨텍스트"] --> Guard["세션·권한·쿼터 확인"]
  Guard --> Route{"AgentRouter<br/>자동 라우팅 필요?"}
  Route -->|자동| Pick["의도 분류<br/>권한 있는 agent 후보 선택"]
  Route -->|수동| Selected["선택된 전문 에이전트"]
  Pick --> Selected
  Selected --> Runner["AgentRunner<br/>system prompt + history + context"]
  Runner --> Turn{"LLM turn<br/>다음 행동 판단"}
  Turn -->|tool_call| ToolHandler["ToolHandler<br/>schema 검증 / 승인 필요 여부"]
  ToolHandler --> Approval{"사용자 승인 필요?"}
  Approval -->|yes| Wait["승인 대기<br/>WebSocket 상태 전송"]
  Wait -->|approved| Execute["도구 실행<br/>logs / guides / code / files"]
  Approval -->|no| Execute
  Execute --> Append["tool result를<br/>대화 컨텍스트에 추가"]
  Append --> Budget{"컨텍스트 / 토큰 한계?"}
  Budget -->|compress| Summary["요약 컨텍스트 생성"]
  Summary --> Runner
  Budget -->|continue| Runner
  Turn -->|ask_user| Clarify["추가 질문<br/>필요 정보 요청"]
  Clarify --> Input
  Turn -->|final_answer| Answer["최종 답변<br/>진단 / 근거 / 조치"]
  Answer --> Stream["WebSocket streaming<br/>tool trail + 비용 + 답변"]
  Guard --> Block["중단 / 권한 없음 / 쿼터 초과"]
  classDef input fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef core fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef loop fill:#eef7fb,stroke:#3b556b,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  classDef stop fill:#fff1f2,stroke:#be123c,stroke-width:2px,color:#0f172a;
  class Input input;
  class Guard,Route,Pick,Selected,Runner core;
  class Turn,ToolHandler,Approval,Wait,Execute,Append,Budget,Summary,Clarify loop;
  class Answer,Stream result;
  class Block stop;`,
  `flowchart TD
  Input["User message<br/>question / file / session context"] --> Guard["session, permission,<br/>and quota checks"]
  Guard --> Route{"AgentRouter<br/>auto routing needed?"}
  Route -->|auto| Pick["classify intent<br/>choose authorized agent candidate"]
  Route -->|manual| Selected["selected specialist agent"]
  Pick --> Selected
  Selected --> Runner["AgentRunner<br/>system prompt + history + context"]
  Runner --> Turn{"LLM turn<br/>decide next action"}
  Turn -->|tool_call| ToolHandler["ToolHandler<br/>schema validation / approval check"]
  ToolHandler --> Approval{"user approval needed?"}
  Approval -->|yes| Wait["wait for approval<br/>stream status over WebSocket"]
  Wait -->|approved| Execute["execute tool<br/>logs / guides / code / files"]
  Approval -->|no| Execute
  Execute --> Append["append tool result<br/>to conversation context"]
  Append --> Budget{"context / token limit?"}
  Budget -->|compress| Summary["create compressed context"]
  Summary --> Runner
  Budget -->|continue| Runner
  Turn -->|ask_user| Clarify["ask follow-up<br/>request missing info"]
  Clarify --> Input
  Turn -->|final_answer| Answer["final answer<br/>diagnosis / evidence / action"]
  Answer --> Stream["WebSocket streaming<br/>tool trail + cost + answer"]
  Guard --> Block["interrupted / unauthorized / quota exceeded"]
  classDef input fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef core fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef loop fill:#eef7fb,stroke:#3b556b,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  classDef stop fill:#fff1f2,stroke:#be123c,stroke-width:2px,color:#0f172a;
  class Input input;
  class Guard,Route,Pick,Selected,Runner core;
  class Turn,ToolHandler,Approval,Wait,Execute,Append,Budget,Summary,Clarify loop;
  class Answer,Stream result;
  class Block stop;`,
);

const voltbotLogDiagnosisDiagram = localized(
  `flowchart TD
  Ask["운영 질문<br/>결제 실패 / 서비스 에러"] --> Mode{"고객 모드<br/>or 운영 모드"}
  Mode -->|userId 있음| Timeline["user_id 타임라인 조회"]
  Mode -->|패턴 조사| Pattern["서비스·에러 패턴 조회"]
  Timeline --> Signal["에러코드·예외·상관키 추출"]
  Pattern --> Signal
  Signal --> Pivot["다관점 pivot<br/>traceId / user_id / order_number"]
  Pivot --> Flow["서비스 간 연계 플로우<br/>Mermaid sequenceDiagram"]
  Signal --> Guide["로그 분석 가이드 대조"]
  Signal --> Github["GitHub 코드 근거 확인"]
  Flow --> Answer["최종 답변<br/>진단 / 근거 로그 / 권장 조치"]
  Guide --> Answer
  Github --> Answer
  Answer --> Mask["개인정보 마스킹<br/>시스템 식별자는 유지"]
  classDef ask fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef search fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef evidence fill:#eef7fb,stroke:#3b556b,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Ask,Mode ask;
  class Timeline,Pattern,Signal,Pivot search;
  class Flow,Guide,Github evidence;
  class Answer,Mask result;`,
  `flowchart TD
  Ask["Operations question<br/>payment failure / service error"] --> Mode{"customer mode<br/>or operations mode"}
  Mode -->|userId exists| Timeline["user_id timeline search"]
  Mode -->|pattern search| Pattern["service/error-pattern search"]
  Timeline --> Signal["extract error codes, exceptions, correlation keys"]
  Pattern --> Signal
  Signal --> Pivot["multi-angle pivot<br/>traceId / user_id / order_number"]
  Pivot --> Flow["cross-service flow<br/>Mermaid sequenceDiagram"]
  Signal --> Guide["compare diagnosis guides"]
  Signal --> Github["check GitHub code evidence"]
  Flow --> Answer["final answer<br/>diagnosis / evidence logs / actions"]
  Guide --> Answer
  Github --> Answer
  Answer --> Mask["PII masking<br/>keep system identifiers"]
  classDef ask fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef search fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef evidence fill:#eef7fb,stroke:#3b556b,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Ask,Mode ask;
  class Timeline,Pattern,Signal,Pivot search;
  class Flow,Guide,Github evidence;
  class Answer,Mask result;`,
);

const roamingReliabilityDiagram = localized(
  `flowchart TD
  Source["환경부 로밍 API<br/>회원카드 / 충전기 상태"] --> Online["온라인 이벤트 처리<br/>card state update"]
  Online --> Arrears["결제 미수 이벤트 기준<br/>필요 건만 상태 갱신"]
  Source --> Retry["공공 API 오류 재처리<br/>중요도별 우선순위"]
  Retry --> Member["회원카드 우선 재처리<br/>기준 데이터 회복"]
  Retry --> Charger["충전기 상태 후순위<br/>누락 허용 항목 분리"]
  Source --> Monthly["월 1회 전체 재동기화<br/>dynamic scheduler + seed"]
  Monthly --> Baseline["외부 시스템과 장기 drift 방지"]
  Arrears --> Stable["운영 데이터 정확성"]
  Member --> Stable
  Baseline --> Stable
  classDef external fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef process fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Source external;
  class Online,Arrears,Retry,Member,Charger,Monthly process;
  class Baseline,Stable result;`,
  `flowchart TD
  Source["public roaming API<br/>member cards / charger status"] --> Online["online event handling<br/>card state update"]
  Online --> Arrears["failed-payment events<br/>update only required cases"]
  Source --> Retry["public API error retry<br/>priority by importance"]
  Retry --> Member["member-card retry first<br/>recover baseline data"]
  Retry --> Charger["charger status later<br/>separate tolerable loss"]
  Source --> Monthly["monthly full resync<br/>dynamic scheduler + seed"]
  Monthly --> Baseline["prevent long-term external drift"]
  Arrears --> Stable["operational data accuracy"]
  Member --> Stable
  Baseline --> Stable
  classDef external fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef process fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Source external;
  class Online,Arrears,Retry,Member,Charger,Monthly process;
  class Baseline,Stable result;`,
);

const voltupPointWalletDiagram = localized(
  `flowchart TD
  Grant["addBulk / partner accrual<br/>BASE 1200P exp 10-18<br/>TOYOTA 3000P exp 10-20<br/>BLUEMEMBERS 800P exp 10-22<br/>NEXEN 5000P exp 10-31<br/>EVENT 700P exp 11-15<br/>BASE 900P exp null"] --> Rule["wallet rule<br/>expiredAt 있으면 new wallet<br/>null이면 same type+chargeType merge"]
  Rule --> Wallets["wallet #11 BASE/FREE 1200 exp 10-18<br/>wallet #12 TOYOTA/FREE 3000 exp 10-20<br/>wallet #13 BLUEMEMBERS/FREE 800 exp 10-22<br/>wallet #14 NEXEN/CHARGE 5000 exp 10-31<br/>wallet #15 EVENT/FREE 700 exp 11-15<br/>wallet #16 BASE/FREE 900 exp null"]
  Wallets --> Active["active wallet scan<br/>expiredAt > now only<br/>createdAt asc page 조회"]
  Active --> Order["deduction order<br/>FREE first<br/>then expiredAt asc"]
  Order --> Hold["hold 4500P<br/>#11 -1200<br/>#12 -3000<br/>#13 -300"]
  Hold --> Usage["point_usage rows<br/>order=ORD-240915-001<br/>walletId=11,12,13<br/>status=HOLD"]
  Usage --> Result{"payment result"}
  Result -->|success| Confirm["confirm<br/>HOLD -> CONFIRM<br/>wallet amount final"]
  Result -->|fail| Release["releaseHold(order)<br/>wallet 11 +1200<br/>wallet 12 +3000<br/>wallet 13 +300<br/>usage -> FAILED"]
  Wallets --> Expire["expiry handling<br/>expired wallet = active 제외<br/>expiringSoon 별도 조회"]
  classDef wallet fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef state fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Wallets,Active,Order,Hold,Usage wallet;
  class Confirm,Release,Expire state;`,
  `flowchart TD
  Grant["addBulk / partner accrual<br/>BASE 1200P exp 10-18<br/>TOYOTA 3000P exp 10-20<br/>BLUEMEMBERS 800P exp 10-22<br/>NEXEN 5000P exp 10-31<br/>EVENT 700P exp 11-15<br/>BASE 900P exp null"] --> Rule["wallet rule<br/>new wallet if expiredAt exists<br/>merge by same type+chargeType if null"]
  Rule --> Wallets["wallet #11 BASE/FREE 1200 exp 10-18<br/>wallet #12 TOYOTA/FREE 3000 exp 10-20<br/>wallet #13 BLUEMEMBERS/FREE 800 exp 10-22<br/>wallet #14 NEXEN/CHARGE 5000 exp 10-31<br/>wallet #15 EVENT/FREE 700 exp 11-15<br/>wallet #16 BASE/FREE 900 exp null"]
  Wallets --> Active["active wallet scan<br/>expiredAt > now only<br/>page query by createdAt asc"]
  Active --> Order["deduction order<br/>FREE first<br/>then expiredAt asc"]
  Order --> Hold["hold 4500P<br/>#11 -1200<br/>#12 -3000<br/>#13 -300"]
  Hold --> Usage["point_usage rows<br/>order=ORD-240915-001<br/>walletId=11,12,13<br/>status=HOLD"]
  Usage --> Result{"payment result"}
  Result -->|success| Confirm["confirm<br/>HOLD -> CONFIRM<br/>wallet amount final"]
  Result -->|fail| Release["releaseHold(order)<br/>wallet 11 +1200<br/>wallet 12 +3000<br/>wallet 13 +300<br/>usage -> FAILED"]
  Wallets --> Expire["expiry handling<br/>expired wallet excluded from active<br/>expiringSoon queried separately"]
  classDef wallet fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef state fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Wallets,Active,Order,Hold,Usage wallet;
  class Confirm,Release,Expire state;`,
);

const voltupCouponServiceDiagram = localized(`flowchart TD
  Pack["couponPack 71<br/>register 10/01~10/31<br/>usable 10/01~11/30"] --> Code["batchIssue(size=1000)<br/>Snowflake -> SHA-256/base36<br/>code=37PRPT85WA"]
  Pack --> Direct["mapping(code=null) / batchMapping<br/>user=421 or [421,422]"]
  Pack --> VendorPolicy["allowed payment methods<br/>partner / card / wallet"]
  Code --> Claim["mapping(user=421, code=37PRPT85WA)<br/>lock coupon-mapping:37PRPT85WA"]
  Claim --> Guard["DB unique guard<br/>code / (userId,couponPackId)"]
  Direct --> Guard
  Guard --> Ready["coupon row<br/>userId=421 status=READY"]
  Ready --> Process["process(price=32000, user=421)<br/>lock coupon-process:421<br/>READY -> PROCESSING"]
  VendorPolicy --> Process
  Process --> Finish["complete -> COMPLETE<br/>rollback -> READY"]
  Pack --> Expire["expiry reminder batch<br/>usableEndAt D+3 window"]
  Expire --> Scan["getAllByCouponPackId<br/>completeAt is null"]
  Scan --> Event["publish promotion event<br/>eventType=EXPIRED"]`);

const uplusVipCouponOpsDiagram = localized(
  `flowchart TD
  Pack["Admin 쿠폰팩 사전 등록<br/>U+ VIP 혜택 월 + 사용 기간"] --> Policy["promotion-service 정책<br/>결제수단 제한<br/>동일 월 활성 기간 중복 차단"]
  Policy --> UserFlow["고객 발급 플로우<br/>휴대폰번호 + 생년월일<br/>카드 조회"]
  Policy --> AdminFlow["Admin 보조 발급<br/>회원 상세 패널<br/>휴대폰번호 카드조회"]
  UserFlow --> Guard["사전 검증<br/>회원 생일 일치<br/>유저 월 1회<br/>카드 월 1회"]
  AdminFlow --> Guard
  Guard --> Approve["외부 멤버십 게이트웨이<br/>승인 요청"]
  Approve --> Issue["promotion-service 발급<br/>U+ VIP coupon"]
  Issue --> History["발급/쿠폰 매핑 이력<br/>Admin 목록 조회"]
  Issue --> Fail{"쿠폰 발급 실패?"}
  Fail -->|yes| Cancel["LGU+ 승인 취소 보상<br/>응답코드 진단 로그"]
  Fail -->|no| Complete["고객 혜택 지급 완료"]
  History --> Ops["고객 문의 확인<br/>개발자 수동 조회 의존 감소"]
  classDef policy fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef flow fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Pack,Policy policy;
  class UserFlow,AdminFlow,Guard,Approve,Issue,History flow;
  class Cancel,Complete,Ops result;`,
  `flowchart TD
  Pack["Operations console<br/>pre-register coupon pack<br/>benefit month + usable window"] --> Policy["promotion-service policy<br/>payment-method restriction<br/>no overlapping active pack in same month"]
  Policy --> UserFlow["Customer issue flow<br/>phone + birthday<br/>card lookup"]
  Policy --> AdminFlow["Assisted issuance<br/>member detail panel<br/>phone-based card lookup"]
  UserFlow --> Guard["Pre-checks<br/>member birthday match<br/>once per user per month<br/>once per card per month"]
  AdminFlow --> Guard
  Guard --> Approve["external membership gateway<br/>approval request"]
  Approve --> Issue["promotion-service issue<br/>U+ VIP coupon"]
  Issue --> History["Issuance/coupon mapping history<br/>operations-console search"]
  Issue --> Fail{"Coupon issue failed?"}
  Fail -->|yes| Cancel["Compensating LGU+ cancel<br/>response-code diagnostics"]
  Fail -->|no| Complete["Customer benefit granted"]
  History --> Ops["Customer inquiry check<br/>less developer manual lookup"]
  classDef policy fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef flow fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Pack,Policy policy;
  class UserFlow,AdminFlow,Guard,Approve,Issue,History flow;
  class Cancel,Complete,Ops result;`,
);

const customerMessageOpsDiagram = localized(
  `flowchart TD
  Admin["Admin 메시지 발송<br/>문자 / 푸시 / 알림톡"] --> Template["커스텀 템플릿<br/>대상자 + 변수"]
  Template --> Source["발송 원장<br/>즉시 / 예약 동일 기록"]
  Source --> Immediate["즉시 발송<br/>send orchestrator"]
  Source --> Reserved["예약 발송<br/>customerMessageDispatchJob"]
  Reserved --> Dispatch["Dispatch tasklet<br/>발송 가능 시각 조회"]
  Immediate --> Provider["메시지 provider 호출"]
  Dispatch --> Provider
  Provider --> History["발송 이력 / 실패 상태<br/>Admin 조회"]
  History --> Ops["운영 캠페인 대응<br/>반복 개발 요청 감소"]
  classDef admin fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef process fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Admin,Template admin;
  class Source,Immediate,Reserved,Dispatch,Provider process;
  class History,Ops result;`,
  `flowchart TD
  Admin["Operations console<br/>SMS / push / AlimTalk"] --> Template["Custom template<br/>targets + variables"]
  Template --> Source["Send ledger<br/>same record for immediate/scheduled"]
  Source --> Immediate["Immediate send<br/>send orchestrator"]
  Source --> Reserved["Scheduled send<br/>customerMessageDispatchJob"]
  Reserved --> Dispatch["Dispatch tasklet<br/>queries sendable time"]
  Immediate --> Provider["Message provider call"]
  Dispatch --> Provider
  Provider --> History["Send history / failure status<br/>operations-console search"]
  History --> Ops["Operations campaign response<br/>fewer repeated dev requests"]
  classDef admin fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef process fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Admin,Template admin;
  class Source,Immediate,Reserved,Dispatch,Provider process;
  class History,Ops result;`,
);

const pricingPlatformDiagram = localized(
  `flowchart TD
  Req["request<br/>product=421 user=3001 site=KR"] --> Match
  Req --> Member
  subgraph PIMSYS["상품 관리 시스템 (PIM)"]
    direction TD
    Match["외·내부 상품 매칭<br/>matchingId / same-shop / winner score"]
    Optimize["다이나믹 프라이싱<br/>price score / compare set"]
    Catalog["쇼핑 카탈로그 Engine Page<br/>Naver / YouTube feed sync"]
    External["외부 상품 값<br/>lowest price / sync dataset"]
    Match --> Optimize --> Catalog --> External
  end
  subgraph PROMO["프로모션 서비스 (Promotion)"]
    direction TD
    Member["Membership<br/>grade / eligibility"]
    Final["Final Pricing API<br/>coupon / promotion / shipping"]
    Member --> Final
  end
  External --> Expose
  Final --> Expose
  Expose["PIM 고객 노출 가격<br/>promotion final + external price"] --> Resp["response<br/>합리적 최적가 노출"]
  classDef pim fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef promo fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef expose fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Match,Optimize,Catalog,External pim;
  class Member,Final promo;
  class Expose,Resp expose;`,
  `flowchart TD
  Req["request<br/>product=421 user=3001 site=KR"] --> Match
  Req --> Member
  subgraph PIMSYS["Product Management System (PIM)"]
    direction TD
    Match["External-to-internal product matching<br/>matchingId / same-shop / winner score"]
    Optimize["Dynamic pricing<br/>price score / compare set"]
    Catalog["Catalog Engine Page pipelines<br/>Naver / YouTube feed sync"]
    External["External product values<br/>lowest price / sync dataset"]
    Match --> Optimize --> Catalog --> External
  end
  subgraph PROMO["Promotion Service"]
    direction TD
    Member["Membership<br/>grade / eligibility"]
    Final["Final Pricing API<br/>coupon / promotion / shipping"]
    Member --> Final
  end
  External --> Expose
  Final --> Expose
  Expose["Customer-facing price selection<br/>promotion-adjusted + external price"] --> Resp["response<br/>best available price"]
  classDef pim fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef promo fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef expose fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Match,Optimize,Catalog,External pim;
  class Member,Final promo;
  class Expose,Resp expose;`,
);

const devopsAutomationDiagram = localized(
  `flowchart TD
  Pain["반복 운영 작업<br/>PR 리뷰 / PR 본문 / 로컬 ENV / 배포"] --> Review["voltup-workflow<br/>/voltup-review + /voltup-pr<br/>조직 공통 PR 자동화"]
  Review --> Context["project-context + prompts + skills<br/>repo별 운영 문맥 주입"]
  Pain --> Local["Gradle local-config task<br/>local config yaml"]
  Local --> Vault["Vault CLI login<br/>service path + shared path<br/>secret commit 없음"]
  Local --> IAM["cloud account -><br/>DB 사용자명 자동 치환"]
  Pain --> Internal["internal API client<br/>호출 주체 식별 규약"]
  Pain --> Deploy["Jenkins shared library<br/>job name -> target 분기"]
  Deploy --> Build["docker/app build<br/>cache / track / notifications"]
  Deploy --> Android["Android release<br/>키 관리 부담 축소"]
  Deploy --> IOS["iOS release<br/>불필요한 실패 방지"]
  Build --> Argo["ArgoCD deploy"]
  Android --> Argo
  IOS --> Argo
  classDef ai fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef sec fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  classDef ops fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class Review,Context ai;
  class Local,Vault,IAM,Internal sec;
  class Deploy,Build,Android,IOS,Argo ops;`,
  `flowchart TD
  Pain["Repeated operational work<br/>PR review / PR docs / local env / deploy"] --> Review["voltup-workflow<br/>/voltup-review + /voltup-pr<br/>org-wide PR automation"]
  Review --> Context["project-context + prompts + skills<br/>repo-specific ops context injected"]
  Pain --> Local["Gradle local-config task<br/>local config yaml"]
  Local --> Vault["Vault CLI login<br/>service path + shared path<br/>no secret commits"]
  Local --> IAM["cloud account -><br/>DB user auto-fill"]
  Pain --> Internal["internal API client<br/>caller identity convention"]
  Pain --> Deploy["Jenkins shared library<br/>job name -> target routing"]
  Deploy --> Build["docker/app build<br/>cache / track / notifications"]
  Deploy --> Android["Android release<br/>less key burden"]
  Deploy --> IOS["iOS release<br/>fewer avoidable failures"]
  Build --> Argo["ArgoCD deploy"]
  Android --> Argo
  IOS --> Argo
  classDef ai fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef sec fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  classDef ops fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  class Review,Context ai;
  class Local,Vault,IAM,Internal sec;
  class Deploy,Build,Android,IOS,Argo ops;`,
);

const voltupWorkflowReviewLoopDiagram = localized(
  `flowchart TD
  ReviewComment["PR 댓글<br/>/voltup-review"] --> ReviewWorkflow["AI 코드/보안 리뷰<br/>voltup-review workflow"]
  PrComment["PR 댓글<br/>/voltup-pr"] --> PrWorkflow["PR 본문 자동 생성/갱신<br/>voltup-pr.yml"]
  AutoDetect["PR open/push<br/>pr-changes-detector"] --> Summary["변경사항 요약 댓글<br/>Flyway / controller / entity / auth"]
  ReviewWorkflow --> LLM["LLM 연계 리뷰 엔진<br/>코드/보안 리뷰 자동화"]
  ReviewWorkflow --> RepoCtx["저장소별 context<br/>project-context / review-template / docs"]
  PrWorkflow --> RepoCtx
  ReviewWorkflow --> Diff["PR diff + 변경 파일"]
  PrWorkflow --> Diff
  PrWorkflow --> Marker["voltup-pr marker block<br/>수기 본문 보존"]
  LLM --> ReviewEngine["변경 클러스터 기반 분석<br/>위험 / 누락 / 개선 후보 추출"]
  RepoCtx --> ReviewEngine
  Diff --> ReviewEngine
  ReviewEngine --> ReviewBack["인라인 리뷰 + 전체 요약<br/>위험 / 누락 / 개선 제안"]
  Diff --> PrDoc["PR 설명 문서<br/>요약 / 변경 내용 / 검증 / 리뷰 포인트"]
  Marker --> PrDoc
  ReviewBack --> Human["개발자 검토<br/>최종 판단은 사람"]
  PrDoc --> Human
  Summary --> Human
  Human --> Update["수정 커밋 또는 논의"]
  Update --> ReviewComment
  Update --> PrComment
  classDef trigger fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef workflow fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef context fill:#eef7fb,stroke:#3b556b,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class ReviewComment,PrComment,AutoDetect trigger;
  class ReviewWorkflow,PrWorkflow,LLM,ReviewEngine workflow;
  class RepoCtx,Diff,Marker context;
  class ReviewBack,PrDoc,Summary,Human,Update result;`,
  `flowchart TD
  ReviewComment["PR comment<br/>/voltup-review"] --> ReviewWorkflow["AI code/security review<br/>voltup-review workflow"]
  PrComment["PR comment<br/>/voltup-pr"] --> PrWorkflow["PR body generation/update<br/>voltup-pr.yml"]
  AutoDetect["PR open/push<br/>pr-changes-detector"] --> Summary["change summary comment<br/>Flyway / controller / entity / auth"]
  ReviewWorkflow --> LLM["LLM-backed review engine<br/>automated code/security review"]
  ReviewWorkflow --> RepoCtx["repo-local context<br/>project-context / review-template / docs"]
  PrWorkflow --> RepoCtx
  ReviewWorkflow --> Diff["PR diff + changed files"]
  PrWorkflow --> Diff
  PrWorkflow --> Marker["voltup-pr marker block<br/>manual body preserved"]
  LLM --> ReviewEngine["change-cluster analysis<br/>risk / gap / improvement candidates"]
  RepoCtx --> ReviewEngine
  Diff --> ReviewEngine
  ReviewEngine --> ReviewBack["inline review + summary<br/>risks / gaps / suggestions"]
  Diff --> PrDoc["PR description<br/>summary / changes / validation / review points"]
  Marker --> PrDoc
  ReviewBack --> Human["developer review<br/>human owns final judgment"]
  PrDoc --> Human
  Summary --> Human
  Human --> Update["follow-up commit or discussion"]
  Update --> ReviewComment
  Update --> PrComment
  classDef trigger fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef workflow fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef context fill:#eef7fb,stroke:#3b556b,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class ReviewComment,PrComment,AutoDetect trigger;
  class ReviewWorkflow,PrWorkflow,LLM,ReviewEngine workflow;
  class RepoCtx,Diff,Marker context;
  class ReviewBack,PrDoc,Summary,Human,Update result;`,
);

const voltbotCrewDiagram = localized(
  `flowchart TD
  Voc["운영팀 VoC<br/>고객 상황 / 시간대 / 식별값"] --> Crew["개별 에이전트 자동 라우팅<br/>요청 의도 기반 연결"]
  Crew --> Auth["권한 있는 에이전트만 후보화"]
  Auth --> Policy["코드 정책 에이전트<br/>정상 조건 / 예외 규칙"]
  Auth --> Log["로그 조회 에이전트<br/>trace / order / user 검색"]
  Auth --> Data["BigQuery 조회 에이전트<br/>집계 / 이력 / 패턴 확인"]
  Policy --> Shared["공유 컨텍스트<br/>정책 / 로그 / 데이터 조회 결과"]
  Log --> Shared
  Data --> Shared
  Shared --> Next["다음 필요 에이전트 판단<br/>컨텍스트 이어받기"]
  Next --> Policy
  Next --> Log
  Next --> Data
  Shared --> Triage{"1차 원인 분류"}
  Triage --> Expected["정상 정책에 의한 차단"]
  Triage --> External["외부 API / PG 오류"]
  Triage --> Internal["내부 상태 불일치"]
  Triage --> Reply["운영팀 답변 초안<br/>개발자 확인 대기 단축"]
  classDef ops fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef ai fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Voc,Crew,Auth ops;
  class Policy,Log,Data,Shared,Next ai;
  class Triage,Expected,External,Internal,Reply result;`,
  `flowchart TD
  Voc["Customer issue<br/>context / time range / identifiers"] --> Crew["automatic specialist-agent routing<br/>intent-based handoff"]
  Crew --> Auth["candidate agents<br/>limited by user permission"]
  Auth --> Policy["Code-policy agent<br/>expected behavior / exception rules"]
  Auth --> Log["Log agent<br/>trace / order / user search"]
  Auth --> Data["BigQuery agent<br/>aggregation / history / pattern checks"]
  Policy --> Shared["shared context<br/>policy / logs / data results"]
  Log --> Shared
  Data --> Shared
  Shared --> Next["decide next needed agent<br/>carry context forward"]
  Next --> Policy
  Next --> Log
  Next --> Data
  Shared --> Triage{"first-pass triage"}
  Triage --> Expected["expected policy block"]
  Triage --> External["external API / payment-gateway failure"]
  Triage --> Internal["internal state mismatch"]
  Triage --> Reply["operations response draft<br/>shorter developer wait"]
  classDef ops fill:#fff4db,stroke:#9a6700,stroke-width:2px,color:#0f172a;
  classDef ai fill:#dff2ff,stroke:#0f4c81,stroke-width:2px,color:#0f172a;
  classDef result fill:#edf9f3,stroke:#2f6f57,stroke-width:2px,color:#0f172a;
  class Voc,Crew,Auth ops;
  class Policy,Log,Data,Shared,Next ai;
  class Triage,Expected,External,Internal,Reply result;`,
);

const membershipBatchPartitionDiagram = localized(
  `flowchart TD
  Source["Athena source<br/>monthly paid partition<br/>target date=2023-10-08"] --> Reader["paged query<br/>continuation token"]
  Reader --> Paid["monthly payment snapshot<br/>user=421 confirmed=330000<br/>predicted=350000"]
  Paid --> Calc["level calc<br/>최근 6개월 누적합 기준"]
  Calc --> Upsert["membership upsert<br/>dateAppliedYm=202310"]
  Upsert --> Current["current membership data<br/>batch insert / update"]
  Upsert --> Archive["monthly history partition<br/>RANGE(applied month)"]
  Current --> Query["recent Ym lookup<br/>202310, 202309, 202308"]
  Archive --> Query`,
  `flowchart TD
  Source["Athena source<br/>monthly paid partition<br/>target date=2023-10-08"] --> Reader["paged query<br/>continuation token"]
  Reader --> Paid["monthly payment snapshot<br/>user=421 confirmed=330000<br/>predicted=350000"]
  Paid --> Calc["level calc<br/>latest 6-month cumulative sum"]
  Calc --> Upsert["membership upsert<br/>dateAppliedYm=202310"]
  Upsert --> Current["current membership data<br/>batch insert / update"]
  Upsert --> Archive["monthly history partition<br/>RANGE(applied month)"]
  Current --> Query["recent Ym lookup<br/>202310, 202309, 202308"]
  Archive --> Query`,
);

const membershipParityMigrationDiagram = localized(
  `flowchart TD
  Legacy["기존 멤버십 API<br/>request / response set 수집"] --> Cases["테스트 케이스화<br/>query / body / edge case"]
  Cases --> Replay["Spring Boot 로직에<br/>동일 입력 재주입"]
  Replay --> Compare{"legacy 응답과 동일?"}
  Compare -->|yes| Ready["배포 후보 확정"]
  Compare -->|no| Fix["로직 / serializer diff 수정"]
  Fix --> Replay
  Ready --> Switch["게이트웨이 점진 전환"]
  Switch --> Open["무중단 오픈"]`,
  `flowchart TD
  Legacy["legacy membership API<br/>request / response set capture"] --> Cases["test case conversion<br/>query / body / edge case"]
  Cases --> Replay["replay the same input<br/>into Spring Boot logic"]
  Replay --> Compare{"same as legacy response?"}
  Compare -->|yes| Ready["ready for rollout"]
  Compare -->|no| Fix["fix logic / serializer diff"]
  Fix --> Replay
  Ready --> Switch["gradual gateway switch"]
  Switch --> Open["zero-downtime release"]`,
);

export interface PortfolioDiagramExample {
  title: Localized;
  steps: Localized[];
}

export interface PortfolioDiagram {
  title: Localized;
  description: Localized;
  code: Localized;
  example?: PortfolioDiagramExample;
}

export interface PortfolioComparison {
  title: Localized;
  description?: Localized;
  columns: Localized[];
  rows: Array<{ label: Localized; values: Localized[] }>;
  note?: Localized;
}

export interface PortfolioReferenceImage {
  src: string;
  href?: string;
  title: Localized;
  caption?: Localized;
  alt: Localized;
}

export interface PortfolioProject {
  slug: string;
  legacyAnchor?: string;
  externalUrl?: string;
  githubUrl?: string;
  title: Localized;
  indexLabel?: Localized;
  referenceLayout?: 'stacked' | 'split-with-context';
  fullWidthImplementationAfterContext?: boolean;
  visual?: 'voltbot-agent-platform' | 'voltup-workflow-preview';
  period: Localized;
  company: Localized;
  roleLabel: Localized;
  summary: Localized;
  challenge: Localized;
  actions: Localized[];
  engineeringViews: Localized[];
  outcomes: Localized[];
  note: Localized;
  tech: string[];
  subsections?: Array<{
    id: string;
    title: Localized;
    description: Localized;
  }>;
  diagrams?: PortfolioDiagram[];
  comparisons?: PortfolioComparison[];
  referenceImages?: PortfolioReferenceImage[];
}

export interface PortfolioContent {
  slug: string;
  title: Localized;
  eyebrow: Localized;
  intro: Localized;
  roleFocus: Localized[];
  projects: PortfolioProject[];
}

export const kakaoPiccomaPortfolio: PortfolioContent = {
  slug: 'portfolio',
  title: {
    ko: '프로젝트 포트폴리오',
    en: 'Project Portfolio',
  },
  eyebrow: {
    ko: '결제, 전기차 충전, 앱, 로밍, 사내 AI, 커머스, 개발 도구 사례',
    en: 'Projects in payments, EV charging, mobile apps, internal AI, commerce, and developer tooling',
  },
  intro: localized(
    "커머스·마케팅·결제 시스템을 개발해 왔고, 현재는 전기차 충전 서비스를 개발하고 운영합니다. 웹·앱·서버를 직접 개발하며, 사용자 흐름 전체를 살펴 과제로 잡히지 않은 문제도 찾아 해결합니다. 배포와 서비스 연동에서 장애로 이어질 수 있는 경로는 미리 찾아 보강합니다.",
    "I’ve built software for commerce, marketing, and payments. Today, I build and operate EV charging services. I work across web, mobile, and backend systems, identifying problems early, defining what needs to change, and carrying fixes through to production. I look for ways deployments and integrations can fail and build safeguards before they cause outages.",
  ),
  roleFocus: [
    localized("스쿼드의 백엔드 설계와 운영 개선을 주도하고, 공통 도구·문서·코드리뷰로 동료의 문제 해결을 지원했습니다. 패스트캠퍼스·대학교·해커톤 멘토링에서는 설계 검토와 기술 피드백을 제공했습니다.", "Drove backend design and operational improvements within my squad, supporting peers through shared tools, documentation, and code review. Mentored developers through Fast Campus programs, universities, and hackathons, providing design reviews and technical feedback."),
    {
      ko: 'Kotlin/Spring Boot 중심의 백엔드 개발 경험',
      en: 'Backend development experience centered on Kotlin and Spring Boot',
    },
    {
      ko: 'Go 웹소켓 게이트웨이와 OCPP 1.6·2.1 기반 충전기 1만 대 규모 접속 계층 설계·부하 시험 경험',
      en: 'Designed and load-tested a Go WebSocket gateway for a 10,000-charger OCPP 1.6/2.1 connection layer',
    },
    {
      ko: 'OpenTelemetry로 HTTP·Pub/Sub·비동기 경계를 넘는 종단 추적 표준을 세우고 운영 회귀를 테스트로 고정한 경험',
      en: 'Set up end-to-end tracing with OpenTelemetry across HTTP, Pub/Sub, and asynchronous tasks. Added regression tests for tracing failures found in production.',
    },
    {
      ko: '혼자 알고 끝내지 않고 문서·런북·사내 우수 사례·운영팀용 가이드로 팀이 쓸 수 있게 공유해 온 경험',
      en: 'A habit of turning what I learn into team assets: documents, runbooks, internal best-practice write-ups, and guides for operations teams',
    },
    {
      ko: 'OAuth2, PG, 게이트웨이, 외부 인증서 서비스가 포함된 MSA 연동 경험',
      en: 'Experience integrating microservices with OAuth2, payment gateways, API gateways, and external certificate services',
    },
    {
      ko: 'U+ VIP콕 제휴 쿠폰, 외부 멤버십 G/W, 운영 어드민 연동 경험',
      en: 'Experience connecting U+ VIP partnership coupons, external membership gateways, and operations-console tooling',
    },
    {
      ko: 'Flutter/WebView 기반 하이브리드 앱과 앱 검증 도구 개발 경험',
      en: 'Hybrid app and app-validation tooling experience with Flutter/WebView',
    },
    {
      ko: '공공 연계 로밍 데이터의 이벤트 처리, 재처리, 월간 재동기화 기반 운영 안정화 경험',
      en: 'Kept public EV roaming data in sync with event retries and monthly reconciliation',
    },
    {
      ko: '홈페이지 누적 충전량 통계 API — 지난 기간 합계는 캐시·DB에 쌓아 두고 당일분만 실시간 합산해, 누구나 보는 공개 페이지 트래픽에도 원본 DB 부하 없이 숫자를 계속 갱신한 경험',
      en: 'Homepage cumulative charging-volume statistics API — kept past totals in cache and the database and summed only the current day live, so a public page stays up to date without loading the source database',
    },
    {
      ko: 'Pub/Sub DLQ, Athena 배치, 월간 파티션, 서킷브레이커 기반 운영 안정화 경험',
      en: 'Operational stabilization with Pub/Sub DLQ, Athena batches, monthly partitions, and circuit-breaker patterns',
    },
    {
      ko: '채팅 기반 AI 에이전트, LLM 라우팅, Tool Calling, WebSocket 스트리밍, 운영 로그 진단 자동화 경험',
      en: 'Chat-based AI agents, LLM routing, tool calling, WebSocket streaming, and production-log diagnosis automation',
    },
    {
      ko: 'LLM 리뷰 workflow, Docusaurus, Firebase App Distribution, capture/replay 익스텐션, Jenkins/TestFlight 기반 DX 개선 경험',
      en: 'Automated code review, technical documentation, and app delivery with shared tools',
    },
  ],
  projects: [
    {
      slug: 'multi-pg-payment',
      title: {
        ko: '결제사 3곳 연동과 결제 누락·중복 방지',
        en: 'Payment Processing and Recovery Across Providers',
      },
      period: {
        ko: '2024.10 - 현재',
        en: 'Oct 2024 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: '서비스 초기 설계부터 구현까지 전담',
        en: 'Owned the service from initial design to implementation',
      },
      summary: localized(
        '카카오페이, 토스페이먼츠, 카카오T를 연동하는 결제 서비스를 설계하고 운영했습니다. 충전 종료부터 결제 승인까지 각 단계에서 재시도해도 되는 조건을 정하고, 주문 기록과 결제 요청을 대조했습니다.',
        'I designed and operated a payment service for Kakao Pay, Toss Payments and Kakao T, a Korean mobility platform. I defined when each step from session completion to payment authorization could safely retry and reconciled orders against payment requests.',
      ),
      challenge: localized(
        '충전이 끝나도 주문과 결제 기록이 어긋나는 경우가 있었습니다. 주문을 완료로 저장한 뒤 충전기 조회에 실패하면 결제 요청이 빠졌습니다. 종료 메시지를 다시 보내도 이미 완료된 주문이라 건너뛰었습니다. 반대로 Redis 잠금이 만료돼 두 요청이 동시에 진행되면 완료 이벤트가 두 번 발행됐습니다.',
        'A failed charger lookup could leave a completed order without a payment request. Replaying the stop event skipped the order because it was already complete. I also reproduced the opposite failure. Two requests continued after a Redis lock expired and both published a completion event.',
      ),
      actions: [
        localized(
          '충전기 조회에 성공한 뒤에만 주문을 완료하고, DB에서 주문 행을 잠근 뒤 상태를 실제로 바꾼 요청만 완료 이벤트를 발행하도록 했습니다.',
          'I moved the charger lookup ahead of order completion. Under a database row lock, only the request that changed the order state could publish the completion event.',
        ),
        localized(
          '결제사별 승인·취소 처리를 공통 인터페이스로 통합했습니다. 재결제 전에 요청자와 결제수단 소유자가 일치하는지 검증하고, 동일 주문의 중복 요청에는 처리 중인지 이미 결제됐는지 즉시 응답합니다.',
          'I integrated authorization and cancellation through one provider interface. Retries check payment method ownership, and duplicate requests immediately report whether payment is in progress or complete.',
        ),
        localized(
          '결제 요청을 처리할 때 DB 연결을 얻지 못하면 Pub/Sub에 재전달을 요청합니다. 반복해서 실패한 요청은 별도 큐에 격리해 원인을 조사할 수 있도록 했습니다.',
          'When the payment worker could not acquire a database connection, it requested redelivery from Pub/Sub. A dead-letter queue isolated repeated failures for investigation.',
        ),
        localized(
          'MySQL에서 결제 상태를 조건부로 갱신하고, 갱신에 성공한 요청만 결제사에 승인을 요청하도록 했습니다. 결제 확정과 미수 기록을 별도 트랜잭션으로 분리해 미수 처리 중 잠금 경합이 승인 결과를 되돌리지 않도록 했습니다.',
          'A conditional MySQL update allowed one worker per order to submit a charge. I separated payment confirmation from unpaid-balance updates so contention on the latter could not roll back the former.',
        ),
        localized(
          '결제사가 거절을 확정한 경우에만 미수로 기록합니다. 응답이 끊기면 재승인을 보류하고 기존 승인 내역을 조회합니다. 승인 여부를 확인할 수 없는 건은 운영자가 근거를 검토하도록 남겼습니다.',
          'Only a confirmed decline creates an unpaid balance. After a lost response, the service checks the original authorization before retrying and flags unresolved cases for manual review.',
        ),
        {
          ko: 'VoC 대응을 위해 운영자가 미수는 그대로 둔 채 충전 차단만 해제할 수 있는 제외 플래그를 billing·앱 서버·운영 콘솔에 추가하고, 카드사 거절 같은 일상적 실패가 ERROR로 잡히던 로그 레벨을 벤더별로 재분류해 진짜 시스템 오류만 경보에 남겼습니다.',
          en: 'For customer-support cases, added an exclusion flag across billing, the app server, and the operations console that lifts the charging block while keeping the unpaid balance, and reclassified per-provider log levels so everyday declines no longer raise ERROR alerts and only real system errors do.',
        },
        localized("요금 오적용 신고를 로그·감사 기록·운영 DB 대조로 추적해 원인을 코드가 아닌 구역 편성 데이터로 확정하고, 대상 기간 전수를 분류해 오적용 220건·893,812원을 산정했습니다.", "Traced a reported pricing error through logs, audit records, and production data, confirmed the cause was zone-assignment master data rather than code, and classified every order in the affected period to quantify 220 mischarged sessions totaling KRW 893,812."),
      ],
      engineeringViews: [
        localized(
          '주문 완료와 결제 승인은 각각 중복을 막아야 합니다. 주문 상태를 한 번만 바꿔도 이미 발행한 결제 요청은 다시 전달될 수 있기 때문입니다.',
          'Order completion and payment authorization each need a duplicate check. A message can be delivered twice even if the order changed state only once.',
        ),
        localized(
          '완료 이벤트 발행 여부는 주문과 별도로 대조했습니다. DB 커밋 직후 프로세스가 종료되면 주문 상태만으로는 메시지가 전달됐는지 알 수 없습니다.',
          'I reconciled event delivery independently of order status. If a process stops just after a database commit, a completed order alone cannot prove its message reached billing.',
        ),
        localized(
          '재결제 시에는 원래 주문의 포인트 사용 조건을 유지했습니다. 포인트가 두 번 차감되거나 변경된 정책이 과거 주문에 적용되는 경로를 수정했습니다.',
          'I preserved the original points policy on retries, preventing repeat deductions or retroactive changes to an existing order.',
        ),
        localized(
          '승인 응답이 오지 않았을 때 고객에게 미납 알림을 보내거나 다음 충전을 차단하지 않도록 배치에서 결제사 기록을 다시 조회했습니다.',
          'A reconciliation job checked provider records after lost responses so uncertain payments would not trigger overdue notices or block a driver’s next session.',
        ),
      ],
      outcomes: [
        localized(
          '배포 후 30분 동안 완료된 주문 554건 중 별도 정산하는 로밍 주문 131건을 제외했습니다. 대상 423건 모두에서 주문 서비스가 결제 요청을 한 번 발행하고 결제 서비스가 한 번 수신했음을 확인했습니다.',
          'In the first 30 minutes after rollout, 554 orders completed. I excluded 131 roaming orders settled separately and verified exactly one payment request sent and received for each of the remaining 423 orders.',
        ),
        localized(
          '결제수단이 연결된 운영 결제 이력 1,030만 건을 대조해 결제자와 결제수단 소유자가 다른 사례가 없음을 확인했습니다.',
          'I audited 10.3 million production payments with a linked payment method and found no mismatches between the payer and the method owner.',
        ),
      ],
      note: localized(
        '검수 환경에서 정상 종료, 충전기 조회 오류 후 복구, 종료 메시지가 먼저 도착한 경우를 각각 재현했습니다. 세 경우 모두 주문과 완료 이벤트, 결제 요청이 하나씩 생성됐습니다.',
        'I tested normal completion, recovery from a failed charger lookup and a stop event arriving before the start event in staging. Each case produced one order, one completion event and one payment request.',
      ),
      tech: ['Kotlin', 'Spring Boot', 'Spring Batch', 'GCP Pub/Sub', 'MySQL', 'Redis', 'Cloud SQL'],
      comparisons: [
        {
          title: localized('결제 단계별 재시도 기준', 'When is a retry safe?'),
          columns: [localized('관측한 상황', 'Observed failure'), localized('처리 기준', 'Decision')],
          rows: [
            {
              label: localized('주문 생성', 'Order creation'),
              values: [
                localized('종료 메시지가 먼저 도착해 주문이 없거나 초기 상태입니다.', 'The stop event arrives while the order is missing or still initializing.'),
                localized('최초 발행 시점부터 최대 30분간 종료 메시지의 재전달을 요청합니다.', 'Request redelivery for up to 30 minutes from the original publication time.'),
              ],
            },
            {
              label: localized('주문 완료', 'Order completion'),
              values: [
                localized('잠금이 만료돼 두 요청이 동시에 진행됩니다.', 'Two requests proceed after a lock expires.'),
                localized('주문 행을 잠그고 상태를 다시 확인합니다. 이미 완료된 주문은 이벤트를 추가로 발행하지 않습니다.', 'Lock the order row and recheck its state. Skip publication if the order has already completed.'),
              ],
            },
            {
              label: localized('결제 승인', 'Authorization'),
              values: [
                localized('결제사에 요청을 보냈지만 응답을 받지 못했습니다.', 'A payment request was sent but no response arrived.'),
                localized('기존 승인 내역을 조회합니다. 미승인이 확인될 때만 새 승인 요청을 허용합니다.', 'Check the original authorization. Allow a new attempt only after confirming the first did not go through.'),
              ],
            },
          ],
          note: localized('동일 주문에 8개 스레드가 동시에 접근한 MySQL 시험에서 한 건만 결제 승인 권한을 얻었습니다.', 'In a MySQL concurrency test, only one of eight threads could submit a charge for the same order.'),
        },
      ],
      diagrams: [
        {
          title: {
            ko: '멀티 벤더 결제 오케스트레이션: 락, hold, 상태 전이',
            en: 'Multi-vendor orchestration: lock, hold, and state transitions',
          },
          description: {
            ko:
              'PaymentProcessor 기준으로, 요청 데이터와 락 키, 포인트 hold, payment READY, `PG Vendor` 내부 승인 단계, 성공/실패 상태 전이가 한 장 안에서 자연스럽게 이어지도록 정리했습니다.',
            en:
          'Shows request data, lock keys, point holds, READY-state creation, provider approval, and success or failure transitions in one integrated diagram.',
          },
          code: multiPgArchitectureDiagram,
        },
        {
          title: {
            ko: '멀티 Vendor 시스템: 필수 계약과 선택 확장',
            en: 'Multi-vendor system: mandatory contracts and optional extensions',
          },
          description: {
            ko:
              '`VendorType` 확장 지점 위에 `VendorChecker.select()`를 두고, 모든 벤더에 필요한 계약과 특정 벤더에만 필요한 기능을 분리했습니다. `@RequiredVendor`와 `VendorRequirementsValidator`가 앱 시작 시 필수 구현 누락을 막고, `VendorPaymentOnceProcessor(KakaoPay)`나 repair 서비스는 필요한 벤더에만 붙도록 구성했습니다.',
            en:
              'Places `VendorChecker.select()` on top of the `VendorType` extension point, separates contracts required for every vendor from features needed by only some vendors, and uses `@RequiredVendor` plus `VendorRequirementsValidator` to catch missing mandatory implementations at startup.',
          },
          code: multiVendorContractDiagram,
        },
        {
          title: {
            ko: '결제 실패 분기: 고객 사유는 미수, 시스템 사유는 AUTHORIZED',
            en: 'Failure routing: customer-side declines become unpaid, system-side unknowns stay AUTHORIZED',
          },
          description: {
            ko: 'PG가 거절을 확정한 건만 미수로 넘기고, 결과를 모르는 건은 승인권을 유지한 채 다음 진입에서 PG 실승인 조회로 확정합니다.',
            en: 'Only definitive gateway declines become unpaid balances; unknown outcomes keep approval ownership and are settled by a gateway lookup on the next entry.',
          },
          code: paymentFailureRoutingDiagram,
        },
      ],
    },
    {
      slug: 'charging-platform-reliability',
      title: {
        ko: '충전 플랫폼 안정화와 DB 점검 중 충전 종료 처리',
        en: 'EV Charging Reliability During Database Maintenance',
      },
      period: {
        ko: '2026.08 - 현재',
        en: 'Aug 2026 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: localized('충전기 통신 서버와 충전 주문 처리 담당', 'Charger communications and order processing'),
      summary: localized(
        '운영 DB 업그레이드 중에도 고객이 충전을 끝낼 수 있도록 종료 요청을 보관하는 공통 모듈을 설계했습니다. 점검 중 받은 280건을 복구 후 모두 자동으로 처리했습니다.',
        'I built a shared module so drivers could end charging sessions during a production database upgrade. It buffered 280 stop requests and replayed all of them after recovery.',
      ),
      challenge: localized(
        '충전이 끝나고 차량이 떠난 뒤에는 충전기에서 보낸 종료 요청을 다시 받기 어렵습니다. 점검 중 받은 종료 요청을 보관하되, 같은 커넥터에서 다음 충전이 시작된 뒤에 이전 요청이 처리되는 경우까지 고려해야 했습니다.',
        'Once a driver leaves, recovering a lost stop request from the charger is difficult. We needed to preserve the original request without letting a delayed replay clear the next session on the same connector.',
      ),
      actions: [
        localized(
          '점검 중에는 새 충전을 제한하고 충전기 조회에 읽기 복제본을 사용했습니다. 공통 모듈이 종료 요청을 수신 시각과 함께 보관한 뒤 DB가 복구되면 담당 서비스가 원래 처리 로직을 다시 실행하도록 했습니다.',
          'During maintenance I restricted new starts and routed charger lookups to a read replica. The module stored stop requests with their original timestamps. After recovery, each service replayed its own requests through its existing processing code.',
        ),
        localized(
          '충전기 통신 서버(CSMS)에서 충전 건이 일치할 때만 커넥터 상태를 변경하고, 자동 종료 조건을 지우기 전에 등록 시각과 요청 식별자를 확인했습니다.',
          'The charging station management system (CSMS) updated a connector only if its session matched. Before clearing a stop rule, it checked when the rule was created and which request set it.',
        ),
        localized(
          '충전 주문 처리를 별도 서비스로 분리해 앱의 차량 조회 같은 부가 기능이 지연돼도 충전을 시작할 수 있게 했습니다.',
          'I isolated charging orders in a dedicated service so slow vehicle lookups and other app features could not delay a charging start.',
        ),
        {
          ko: '원격 충전 시작 실패를 4가지 유형으로 분류하고, 규격에 맞지 않는 충전기 메시지 격리, 동시 요청 간 충돌 해소, 오프라인 충전기의 재전송 폭주 차단으로 하나씩 해결했습니다.',
          en: 'Classified remote-start failures into four types and fixed each by isolating non-compliant charger messages, resolving conflicts between simultaneous requests, and blocking retransmission floods from chargers coming back online.',
        },
        {
          ko: '원격 시작 응답 지연 하루 5,861건이 실패가 아닌 평소 흐름임을 데이터로 확인하고, CSMS와 앱 서버 사이의 오류 기준을 다시 정해 고객에게 잘못 가던 "충전 시작 실패" 알림 2종을 없앴습니다.',
          en: 'Confirmed with data that 5,861 delayed remote-start responses per day were normal flow, then redefined the error contract between CSMS and the app server to remove two kinds of false "charging failed" alerts.',
        },
        localized("같은 충전기 메시지가 동시에 들어와 같은 행 UPDATE가 최대 1.48초 대기하던 락 경합을, 원자적 TTL 캐시로 선점한 요청만 DB를 갱신하게 바꿔 해소했습니다.", "Removed row-lock contention where simultaneous messages from one charger made updates to the same row wait up to 1.48 seconds, using an atomic TTL cache so only the first request writes to the database."),
        localized("충전기 연결·해제를 즉시 반영하고 5분마다 다시 맞춰 앱에 통신 불가 충전기를 표시했습니다. 주기당 1만 건 상한으로 배포 직후 갱신 15만 건이 몰리는 것을 막았습니다(4개 서비스).", "Reflected charger connect and disconnect events immediately, with a reconciliation every five minutes, so the app shows chargers that are offline; capped each cycle at 10,000 updates to avoid a burst of 150,000 right after deployments (four services)."),
        localized(
          '플랫폼 문서 38편과 런북 12종을 작성하고 실제 충전 메시지로 인수인계 실습을 진행했습니다. 온콜 가이드에는 증상 11가지에 맞춰 BigQuery, MySQL, OpenSearch 조회식 33종과 결과별 다음 조치를 정리했습니다.',
          'I wrote 38 guides and 12 runbooks and used real charging messages in hands-on training. The on-call guide maps 11 symptoms to 33 queries across BigQuery, MySQL and OpenSearch, with next steps for each result.',
        ),
      ],
      engineeringViews: [
        localized(
          '예를 들어 첫 번째 차량의 종료 요청을 재처리할 때 두 번째 차량이 이미 연결돼 있을 수 있습니다. 첫 번째 충전의 종료 내역은 기록하되 두 번째 차량의 연결 상태와 자동 종료 조건은 유지합니다.',
          'A second vehicle may be connected by the time the first vehicle’s stop request is replayed. The system records the first session’s end while preserving the second vehicle’s connection and stop rules.',
        ),
        localized(
          'DB 복구와 결제 완료를 따로 확인했습니다. 충전 종료 요청을 재처리한 뒤 충전·주문·결제 기록을 대조해야 결제 요청이 빠진 주문도 찾을 수 있습니다.',
          'I checked session recovery and payment delivery separately. Reconciling session, order and payment records exposed gaps that a successful replay alone would miss.',
        ),
        localized(
          '설정 서버가 느려지자 캐시가 만료된 요청마다 원격 조회가 발생해 초당 호출이 17회에서 130회로 늘었습니다. 두 서비스가 기동할 때 설정을 한 번 읽고 전용 스레드가 2초 간격으로 갱신하도록 바꿨습니다.',
          'As the configuration service slowed down, concurrent cache misses drove traffic from 17 to 130 calls per second. I changed both services to read once at startup and refresh on a background thread every two seconds.',
        ),
        localized(
          '배터리 정보를 외부로 보내는 동안 다른 메시지가 대기하던 문제는 잠금 범위를 좁혀 해결했습니다. 충전 건과 동의 여부를 조회할 때만 수신 잠금을 유지하고, 배터리 전송은 별도 잠금으로 순서를 지켰습니다.',
          'I narrowed the inbound lock to session and consent checks. A separate lock kept battery reports in order while allowing the charger to receive status acknowledgments during slow outbound calls.',
        ),
      ],
      outcomes: [
        localized(
          '점검 중 받은 충전 종료 요청 280건을 모두 처리했습니다. 별도로 주문을 대조해 결제 요청이 누락된 한 건을 찾았고, 당일 수동으로 결제가 처리된 것까지 확인했습니다.',
          'All 280 stop requests were processed. I found one missing payment request during a separate reconciliation and verified that the team corrected it manually that day.',
        ),
        localized(
          '업그레이드가 끝난 뒤 임시 보관 기능은 제거했습니다. 이전 충전의 종료가 다음 충전에 영향을 주지 않도록 하는 검증 로직은 계속 사용합니다.',
          'I removed the temporary buffering integration after the upgrade and kept the session checks that protect the next driver from a delayed stop.',
        ),
      ],
      note: localized(
        '운영 전 부하 시험에서 종료 요청 267건을 보관하고 다시 처리했습니다. 이 과정에서 발생한 이벤트 1,056건은 중복 발행되지 않았습니다.',
        'In a staging load test, I buffered and replayed 267 stop requests and verified that none of the 1,056 resulting events were published twice.',
      ),
      tech: ['Kotlin', 'Spring Boot', 'OCPP', 'GCP Pub/Sub', 'MySQL', 'Redis', 'Kubernetes'],
      comparisons: [
        {
          title: localized('설정 서버의 응답이 1.5초 늦어질 때', 'When the configuration service slows down'),
          description: localized('같은 로컬 부하 시험에서 설정 서버 응답을 1.5초 지연시키고 갱신 방식만 바꿔 비교했습니다.', 'I injected a 1.5-second configuration service delay and compared both refresh strategies under the same local load.'),
          columns: [localized('요청마다 만료 여부 확인', 'Refresh on cache miss'), localized('전용 스레드로 갱신', 'Background refresh')],
          rows: [
            {
              label: localized('요청 처리', 'Request path'),
              values: [
                localized('캐시가 만료되면 각 요청이 원격 응답을 기다립니다.', 'Each request waits for a remote response on expiry.'),
                localized('메모리에서 마지막으로 확인한 값을 읽습니다.', 'Requests read the last known value from memory.'),
              ],
            },
            {
              label: localized('초당 평균 조회', 'Mean remote calls/s'),
              values: [localized('22.8회', '22.8'), localized('0.7회', '0.7')],
            },
            {
              label: localized('호출 측 p99 지연', 'Caller p99 latency'),
              values: [localized('1,004ms', '1,004 ms'), localized('15ms', '15 ms')],
            },
          ],
          note: localized('갱신 실패 시 마지막 값을 유지합니다. 갱신 중 설정이 바뀐 경우 새 값을 덮어쓰지 않는지도 회귀 테스트로 확인했습니다.', 'A failed refresh preserves the last known value. A regression test also verifies that a refresh cannot overwrite a more recent change.'),
        },
      ],
      diagrams: [
        {
          title: {
            ko: '충전 주문 경로 분리: 기존 → 개선',
            en: 'Charging-order path isolation: before → after',
          },
          description: {
            ko: '기존에는 앱 부가 기능과 충전 인증·주문이 같은 서비스의 스레드 풀을 나눠 써서, 외부 연동이 느려지면 충전 시작까지 막혔습니다. 충전 주문 경로는 voltup-order로 분리하고, 앱에 남은 외부 호출은 CallGuard로 격리했습니다.',
            en: 'Previously, non-essential app features and charging auth/orders shared one service\'s thread pools, so slow external integrations could block charging starts. The charging-order path now runs in voltup-order, and external calls left in the app are isolated with CallGuard.',
          },
          code: chargingOrderIsolationDiagram,
        },
      ],
    },
    {
      slug: 'charger-gateway-scale',
      title: {
        ko: '충전기 접속 계층: 재접속 폭주 차단과 Go 웹소켓 게이트웨이(csms-gw)',
        en: 'Charger Connection Layer: Reconnect Storm Control and a Go WebSocket Gateway (csms-gw)',
      },
      period: {
        ko: '2026.09 - 현재',
        en: 'Sep 2026 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: '설계·구현 전담 — 운영 대응부터 신규 게이트웨이까지',
        en: 'Sole designer and implementer, from production fixes to the new gateway',
      },
      summary: {
        ko:
          '충전기 약 1만 대가 CSMS에 직접 붙어 있어 배포 때마다 재접속이 몰리던 문제를, 기존 서버의 재접속 분산으로 먼저 줄이고 충전기 접속 계층을 Go 게이트웨이로 분리해 근본적으로 해결하고 있습니다. 게이트웨이는 2026.10 stg에 배포했고 운영 투입을 준비 중입니다.',
        en:
          'About 10,000 chargers connected directly to CSMS, so every deployment triggered a reconnect surge. I first reduced it by spreading reconnects on the existing servers, then began separating the charger connection layer into a Go gateway. The gateway reached staging in Oct 2026 and is being prepared for production.',
      },
      challenge: {
        ko:
          '충전기는 OCPP 웹소켓으로 CSMS 파드에 직접 연결되어, 배포나 장애로 파드가 바뀔 때마다 수천 대가 한꺼번에 끊기고 다시 붙었습니다. 2026.09.30 롤아웃에서는 공용 DB QPS가 5.8배(3.3k → 19.3k/s)로 뛰고 커넥션 풀이 128/128로 포화되어 charger-service p99가 50ms에서 3.9s로 늘었습니다.',
        en:
          'Chargers held OCPP WebSocket connections directly to CSMS pods, so any pod replacement during deployments or incidents disconnected thousands of chargers at once. During the Sep 30, 2026 rollout, shared-database QPS rose 5.8x (3.3k to 19.3k/s), connection pools hit 128/128, and charger-service p99 latency went from 50ms to 3.9s.',
      },
      actions: [
        {
          ko: '(운영 반영) 파드마다 따로 비어 있던 헬스체크 스로틀 창을 Redis로 파드 간에 공유하고, 롤아웃 속도를 늦춰(maxSurge 1, minReadySeconds 90) 재접속이 한 파드에 몰리지 않게 했습니다.',
          en: '(In production) Shared the health-check throttle window across pods through Redis instead of keeping an empty per-pod window, and paced rollouts (maxSurge 1, minReadySeconds 90) so reconnects no longer pile onto one pod.',
        },
        {
          ko: '(운영 반영) 종료 시 연결을 10초에 걸쳐 나눠 끊고, Istio 사이드카 종료(75초)·파드 종료 유예(80초)를 앱 타임아웃에 맞췄으며, 파드당 세션 상한(7,000)으로 구 파드 과밀을 막았습니다.',
          en: '(In production) Drained connections over 10 seconds on shutdown, aligned Istio sidecar drain (75s) and pod grace period (80s) with the application timeout, and capped sessions per pod at 7,000 to prevent overloaded old pods.',
        },
        {
          ko: 'Go로 충전기 웹소켓 게이트웨이를 새로 만들었습니다. 패스스루(A)와 Pub/Sub(B) 두 경로, OCPP 1.6·2.1 서브프로토콜 협상, 교체 가능한 메시지 브로커(Pub/Sub·Redis Streams·memory), Redis 세션 디렉터리와 공용 제어 채널 기반 다중 인스턴스를 갖췄습니다.',
          en: 'Built a new charger WebSocket gateway in Go with two paths (pass-through A and Pub/Sub B), OCPP 1.6/2.1 subprotocol negotiation, swappable brokers (Pub/Sub, Redis Streams, in-memory), and multi-instance operation through a Redis session directory and a shared control channel.',
        },
        {
          ko: 'CSMS가 배포 중이거나 장애일 때도 충전기 연결을 유지하도록, 핵심 메시지(부팅·인증·충전 시작·종료)는 Pub/Sub으로 넘기고 전달하지 못한 명령은 충전기별 대기열에 두었다가 재접속 직후 보내며, 처리 실패는 재전달·데드레터로 보냈습니다.',
          en: 'Kept chargers connected while CSMS is deploying or down: core messages (boot, authorization, start, stop) move over Pub/Sub, undelivered commands wait in a per-charger queue until reconnect, and processing failures go to redelivery or a dead-letter topic.',
        },
        {
          ko: '파드 메모리 한도에서 메모리·세션·핸드셰이크 상한을 자동으로 계산하고, 접속이 폭주하면 즉시 503과 Retry-After로 거절하도록 했습니다.',
          en: 'Derived memory, session, and handshake limits automatically from pod resource limits, and rejected connection surges immediately with 503 and Retry-After.',
        },
        {
          ko: 'OCPP 충전기 에뮬레이터를 MCP 서버(도구 22개)로 만들어 실물 충전기 없이 E2E를 검증하고, 충전기 100·1,000·10,000대 부하 시험 보고서를 작성했습니다.',
          en: 'Turned an OCPP charger emulator into an MCP server with 22 tools for end-to-end testing without physical chargers, and wrote load-test reports for 100, 1,000, and 10,000 chargers.',
        },
      ],
      engineeringViews: [
        {
          ko: '근본 해법을 기다리지 않고 기존 서버에서 증상부터 줄였습니다. 재접속 분산과 드레인은 바로 운영에 넣고, 접속 계층 분리는 따로 진행했습니다.',
          en: 'I did not wait for the structural fix: reconnect spreading and draining went to production first, while separating the connection layer proceeded in parallel.',
        },
        {
          ko: '게이트웨이 투입은 A 경로 먼저 → B 경로 일부 → 전면 B의 3단계로 나누고, 단계별 메시지 유실 시나리오를 문서로 남겼습니다. 게이트웨이가 Ready가 아니면 Istio가 CSMS로 자동으로 돌려 보내 언제든 되돌릴 수 있게 했습니다.',
          en: 'Rollout is split into three stages (path A first, then partial B, then full B), with message-loss scenarios documented per stage. If the gateway is not ready, Istio routes chargers back to CSMS, so the change can be reversed at any time.',
        },
        {
          ko: '상한값을 사람이 환경 변수로 맞추지 않고 자원 한도에서 계산하게 해, 파드 크기를 바꿔도 한도가 같이 따라오게 했습니다.',
          en: 'Limits are computed from resource limits rather than hand-tuned environment variables, so they follow pod sizing automatically.',
        },
      ],
      outcomes: [
        {
          ko: '운영 배포 중 재접속 폭주로 DB가 포화되던 문제를 해소했습니다. 2026.10.13 배포에서 신규 오류 0건, DB 커넥션 대기 0건을 확인했습니다.',
          en: 'Eliminated database saturation from reconnect storms during production deployments; the Oct 13, 2026 deployment showed zero new errors and zero connection-pool waits.',
        },
        {
          ko: '(부하 시험) 게이트웨이 세션당 메모리를 절반으로 줄였고(1만 대 682MB → 351MB), 초당 2,000대 재접속 폭주에서 접속 실패를 3,414건에서 0건으로 없앴습니다.',
          en: '(Load test) Halved gateway memory per session (682MB to 351MB for 10,000 chargers) and cut connection failures in a 2,000-per-second reconnect surge from 3,414 to 0.',
        },
      ],
      note: {
        ko: '운영 장애 대응과 신규 Go 게이트웨이 설계를 함께 보여 주는 프로젝트입니다. 게이트웨이는 stg 배포 단계이며, 운영 수치는 기존 서버 개선분만 적었습니다.',
        en: 'A project covering both production incident response and a new Go gateway design. The gateway is at the staging stage; production figures above come only from the existing-server improvements.',
      },
      tech: ['Go', 'Kotlin', 'Spring Boot', 'OCPP 1.6/2.1', 'WebSocket', 'GCP Pub/Sub', 'Redis', 'Istio', 'Kubernetes'],
      diagrams: [
        {
          title: {
            ko: '충전기 접속 계층: 기존 → 개선 (새로 추가한 구성과 역할)',
            en: 'Charger connection layer: before → after (new components and their roles)',
          },
          description: {
            ko: '기존에는 CSMS 파드가 연결 유지와 메시지 처리를 함께 맡아, 배포 때마다 연결이 끊기고 재접속이 몰렸습니다. 개선 구조는 ① 접속 → ② Istio가 게이트웨이 준비 여부로 갈라 보내고(아니면 기존 CSMS로 자동 복귀) → ③ 게이트웨이가 패스스루(A) 또는 Pub/Sub(B)로 CSMS에 전달 → ④ CSMS 명령은 Pub/Sub으로 돌아오는 순서입니다. 파란색이 새로 추가한 구성입니다.',
            en: 'Before, CSMS pods both held connections and processed messages, so every deploy dropped connections and caused a reconnect surge. The new flow: ① connect → ② Istio routes by gateway readiness (falling back to CSMS automatically) → ③ the gateway forwards to CSMS by pass-through (A) or Pub/Sub (B) → ④ CSMS commands return over Pub/Sub. Blue marks new components.',
          },
          code: chargerGatewayDiagram,
        },
        {
          title: {
            ko: '충전기 연결 수명: 접속부터 CSMS 배포 중 명령 전달까지',
            en: 'Charger connection lifecycle: from connect to command delivery during a CSMS deploy',
          },
          description: {
            ko: '연결은 게이트웨이가 쥐고, CSMS는 메시지만 처리합니다. CSMS 파드가 바뀌는 동안에도 충전기는 끊기지 않고, 그 사이 명령은 대기열에서 기다렸다가 전달됩니다.',
            en: 'The gateway owns connections and CSMS only processes messages. Chargers stay connected while CSMS pods change, and commands issued meanwhile wait in a queue until delivery.',
          },
          code: chargerGatewayLifecycleDiagram,
        },
      ],
      comparisons: [
        {
          title: {
            ko: '기존 CSMS 직결 vs Go 게이트웨이',
            en: 'Direct-to-CSMS connections vs. the Go gateway',
          },
          description: {
            ko: '같은 충전기 연결을 누가 쥐고, 한도를 어떻게 정하며, 배포 때 무슨 일이 일어나는지 비교했습니다.',
            en: 'Who holds the charger connection, how limits are set, and what happens during deployments.',
          },
          columns: [
            { ko: '기존 — CSMS 직결 (Spring · Tomcat)', en: 'Before — direct to CSMS (Spring · Tomcat)' },
            { ko: '개선 — csms-gw (Go)', en: 'After — csms-gw (Go)' },
          ],
          rows: [
            {
              label: { ko: '연결을 쥐는 곳', en: 'Connection owner' },
              values: [
                { ko: 'CSMS 파드가 웹소켓과 비즈니스 로직을 함께 처리', en: 'CSMS pods handle both WebSockets and business logic' },
                { ko: '게이트웨이가 연결만 유지, CSMS는 Pub/Sub로 메시지만 처리', en: 'The gateway only holds connections; CSMS processes messages over Pub/Sub' },
              ],
            },
            {
              label: { ko: '배포·장애 때 연결', en: 'Connections during deploys or outages' },
              values: [
                { ko: '파드가 바뀔 때마다 수천 대가 끊기고 재접속이 몰림', en: 'Every pod replacement drops thousands of chargers and triggers a reconnect surge' },
                { ko: 'CSMS 배포와 무관하게 유지, 못 보낸 명령은 충전기별 대기열 → 재접속 직후 전달', en: 'Stay connected regardless of CSMS deploys; undelivered commands queue per charger until reconnect' },
              ],
            },
            {
              label: { ko: '동시 접속 한도', en: 'Concurrent connection limit' },
              values: [
                { ko: 'Tomcat max-connections 기본 8,192 — 2026.10.13 롤아웃에서 남은 구 파드가 8,190 세션에 걸려 2분간 503 약 515건 → 앱 단 파드당 상한 7,000 추가', en: 'Tomcat max-connections defaults to 8,192 — in the Oct 13, 2026 rollout, a remaining old pod hit 8,190 sessions and returned ~515 503s over 2 minutes → added an app-level cap of 7,000 per pod' },
                { ko: '파드 메모리 한도에서 세션·핸드셰이크 상한을 자동 계산, 넘치면 즉시 503 + Retry-After', en: 'Session and handshake caps derived from pod memory limits; overflow is rejected at once with 503 + Retry-After' },
              ],
            },
            {
              label: { ko: '파드당 수용량', en: 'Capacity per pod' },
              values: [
                { ko: '7,000 세션 × 운영 7파드 = 약 4.9만 (여유 약 16%)', en: '7,000 sessions × 7 production pods ≈ 49k (about 16% headroom)' },
                { ko: '1Gi 파드 1.7만 대 실측(RSS 587MB), 2Gi 파드 자동 한도 약 3만 세션 — 적은 파드로 같은 연결 수 수용', en: '17k chargers measured on a 1Gi pod (587MB RSS); ~30k sessions auto-limit on a 2Gi pod — the same connections on fewer pods' },
              ],
            },
            {
              label: { ko: '재접속 폭주', en: 'Reconnect surges' },
              values: [
                { ko: '롤아웃 때 DB QPS 5.8배, 커넥션 풀 128/128 포화, p99 50ms → 3.9s', en: 'During rollouts: DB QPS 5.8x, connection pools 128/128, p99 50ms → 3.9s' },
                { ko: '초당 2,000대 재접속 시험에서 접속 실패 3,414 → 0, 세션당 메모리 절반(1만 대 682 → 351MB)', en: '2,000-per-second reconnect test: failures 3,414 → 0; memory per session halved (682 → 351MB for 10k chargers)' },
              ],
            },
            {
              label: { ko: 'Heartbeat', en: 'Heartbeats' },
              values: [
                { ko: '전부 CSMS로 — 하루 약 803만 건, 충전기 메시지의 24%', en: 'All sent to CSMS — about 8.03M per day, 24% of charger messages' },
                { ko: '게이트웨이 직답 옵션 — 5천 대 벤치에서 CSMS 수신 39% 감소', en: 'Optional gateway replies — 39% fewer messages reaching CSMS in a 5,000-charger benchmark' },
              ],
            },
          ],
          note: {
            ko: '기존 열은 운영 실측, 게이트웨이 열은 dev·stg와 로컬 부하 시험 수치입니다(2026.10 stg 배포, 운영 투입 준비 중).',
            en: 'The "before" column is production data; the gateway column comes from dev, staging, and local load tests (in staging since Oct 2026, preparing for production).',
          },
        },
      ],
    },
    {
      slug: 'observability-contract',
      title: {
        ko: '서비스 간 관측 표준(OpenTelemetry): 충전 1건·회원 1명 종단 추적',
        en: 'Cross-Service Observability Standard (OpenTelemetry): End-to-End Tracing per Session and per Member',
      },
      period: {
        ko: '2026.09 - 2026.10',
        en: 'Sep 2026 - Oct 2026',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: '관측 계약 설계와 공통 라이브러리·서비스 적용 주도',
        en: 'Led the observability contract design and its rollout through the shared library and services',
      },
      summary: {
        ko:
          '충전 1건이 CSMS·앱 서버·충전기 서비스·결제·로밍을 지나는 동안 끊기던 추적 정보를 OpenTelemetry 표준으로 이어, Cloud Trace에서 충전 1건이 하나의 트리로 보이게 했습니다. 이어서 회원 단위 키를 6개 서비스로 넓히고, 그 과정에서 발견한 운영 회귀를 근본 수정했습니다.',
        en:
          'Connected tracing context that was lost as a charging session crossed CSMS, the app server, charger service, billing, and roaming, using OpenTelemetry so each session appears as one tree in Cloud Trace. I then extended member-level keys to six services and fixed a production regression found along the way.',
      },
      challenge: {
        ko:
          'Pub/Sub 3홉, @Async, 코루틴을 지날 때마다 추적 ID가 끊겼고, 서비스 간 baggage 헤더는 0건이었습니다. 공용 스레드에 남은 로그 문맥 때문에 다른 메시지의 로그와 잘못 엮이기도 해서, 장애가 나면 서비스마다 로그를 따로 검색해야 했습니다.',
        en:
          'Trace IDs broke at every Pub/Sub hop, @Async boundary, and coroutine, and zero baggage headers crossed service boundaries. Log context left on shared threads also joined logs to the wrong messages, so incidents required searching each service separately.',
      },
      actions: [
        {
          ko: 'W3C traceparent를 Pub/Sub 메시지로 전파하는 기능을 공통 라이브러리에 넣고, 7개 서비스의 메시지 소비 쪽이 발행 쪽 트레이스를 부모로 잇게 했습니다.',
          en: 'Added W3C traceparent propagation over Pub/Sub to the shared library so consumers in seven services attach to the publisher trace.',
        },
        {
          ko: 'OCPP transactionId를 charging_id로 삼아 charging_id·order_number·trace_id 세 키로 전 서비스를 조인하게 하고, baggage 계약 키 4개를 공통 설정으로 올려 서비스별 중복 정의를 없앴습니다.',
          en: 'Promoted the OCPP transactionId to charging_id so every service joins on three keys (charging_id, order_number, trace_id), and moved the four baggage contract keys into shared configuration to remove per-service duplicates.',
        },
        {
          ko: 'dev·stg에서 실제 충전 4건을 끝까지 따라가며 남은 단절(코루틴 헬퍼의 스팬 미전달, 필터 순서, 잘못된 OTLP 설정 키, 헤더 누락)을 하나씩 메웠습니다.',
          en: 'Followed four real charging sessions end to end in dev and staging and closed every remaining break: coroutine helpers dropping spans, filter ordering, an invalid OTLP setting key, and dropped headers.',
        },
        {
          ko: '2차로 회원 단위 키(user_id·admin_id)를 6개 서비스에 전파하고, 어드민 요청은 대상 회원과 운영자를 분리했습니다.',
          en: 'In phase two, propagated member-level keys (user_id, admin_id) across six services, separating the target member from the operator on admin requests.',
        },
        {
          ko: '그 과정에서 user-service 운영 로그의 user_id 비율이 217/300에서 0/300으로 떨어진 회귀를 발견해 원인을 공통 라이브러리로 특정하고 근본 수정했으며, 실제 OTel 브리지를 쓰는 회귀 테스트를 CI에 넣었습니다.',
          en: 'Along the way, found a regression where user_id appeared in 0/300 user-service production logs instead of 217/300, traced it to the shared library, fixed the root cause, and added CI regression tests that run against the real OTel bridge.',
        },
      ],
      engineeringViews: [
        {
          ko: '회원 ID 같은 피벗 키는 값이 끝없이 늘어나므로 지표 라벨로 쓰지 않고 로그와 baggage에만 두어, 지표 카디널리티 폭발을 막았습니다.',
          en: 'Pivot keys such as member IDs grow without bound, so they live only in logs and baggage, never as metric labels, to avoid cardinality explosions.',
        },
        {
          ko: '표준을 문서로만 두지 않고 실제 충전 건으로 끊기는 지점을 확인했고, 소스 가드 테스트로 광역 로그 문맥 삭제 같은 재발 패턴을 막았습니다.',
          en: 'Rather than leaving the standard as documentation, I verified it against real sessions and used source-guard tests to block recurring patterns such as clearing all log context.',
        },
      ],
      outcomes: [
        {
          ko: '서비스 간 피벗 키 전파율이 0%에서 전 구간 연결로 바뀌었고, Cloud Trace에서 충전 1건이 하나의 트리로 보입니다.',
          en: 'Cross-service pivot-key propagation went from 0% to end to end, and each charging session now appears as one tree in Cloud Trace.',
        },
        {
          ko: '장애 분석이 서비스별 사후 로그 검색에서 키 기반 추적으로 바뀌었습니다.',
          en: 'Incident analysis shifted from per-service log searches to key-based tracing.',
        },
      ],
      note: {
        ko: '분산 추적을 실제 운영 경로에 끝까지 적용하고, 회귀를 찾아 테스트로 고정한 관측 표준화 프로젝트입니다.',
        en: 'An observability project that applied distributed tracing to real production paths end to end and locked regressions down with tests.',
      },
      tech: ['OpenTelemetry', 'W3C Trace Context', 'Kotlin', 'Spring Boot', 'GCP Pub/Sub', 'Cloud Trace'],
      diagrams: [
        {
          title: {
            ko: '충전 1건 종단 추적: 전파 경로와 조인 키',
            en: 'End-to-end session tracing: propagation path and join keys',
          },
          description: {
            ko: 'HTTP와 Pub/Sub 홉 모두 traceparent와 baggage를 전달하고, 세 키로 서비스 로그를 조인합니다.',
            en: 'Both HTTP and Pub/Sub hops carry traceparent and baggage, and three keys join logs across services.',
          },
          code: observabilityContractDiagram,
        },
      ],
    },
    {
      slug: 'fota-staged-rollout',
      title: localized("충전기 펌웨어 단계적 배포와 복구 자동화", "EV Charger Firmware Rollouts and Automated Recovery"),
      period: localized("2026.10 ~ 현재", "Oct 2026 — Present"),
      roleLabel: localized("펌웨어 배포 상태 전이와 복구 흐름 설계·구현", "Firmware rollout state transitions and recovery"),
      summary: localized("충전기 펌웨어의 단계적 배포와 이상 감지, 승인, 롤백을 연결한 운영 흐름을 구축했습니다.", "Built an operations workflow for staged charger firmware updates, health monitoring, approvals, and rollback."),
      challenge: localized("현장 충전기의 연결·충전 상태에 따라 설치가 지연되며, 설치 보고와 목표 버전 부팅의 도착 순서도 달라질 수 있었습니다.", "Updates can be deferred while chargers are offline or in use, and installation reports and target-version boot events can arrive in either order."),
      company: localized('LG유플러스 볼트업', 'LG Uplus VoltUp'),
      actions: [
        localized('소수의 충전기로 시작해 상태를 확인한 뒤 대상 범위를 넓히는 배포 엔진과 관리 화면을 개발했습니다. 충전 중이거나 연결이 끊긴 기기는 대기시키고, 설치 전 실패한 요청은 횟수를 제한해 재시도합니다.', 'I built a rollout engine and console that expand an update from a small group of chargers after health checks. Busy or offline chargers wait, and failures before installation get a limited number of retries.'),
        localized('현재 단계가 끝나도 앞서 업데이트한 충전기를 계속 관찰합니다. 반복 부팅이나 연결 장애가 기준을 넘으면 배포를 멈추고 운영자가 재개 또는 롤백을 결정합니다.', 'Monitoring continues across earlier groups after each stage ends. Repeated boots or connectivity problems can pause the rollout for an operator to resume or roll back.'),
        localized("실제 설치(약 20분)가 요청 만료(15분)보다 길어 '만료'로 남던 충전기를, 설치 완료 보고와 목표 버전 부팅 기준으로 판정하도록 바꿔 운영자의 수기 확인을 없앴습니다.", "Fixed chargers left as 'expired' because installation (about 20 minutes) outlasted the 15-minute request timeout: completion is now judged by the install report plus a boot on the target version, removing manual checks by operators."),
      ],
      engineeringViews: [
        localized("설치 보고와 목표 버전 부팅을 함께 확인해 완료를 판정하고, 두 신호의 도착 순서가 바뀌는 경우를 처리했습니다.", "Marked an update complete only after the charger reported installation and booted into the target firmware, regardless of which signal arrived first."),
      ],
      outcomes: [
        localized('2단계에서 업데이트한 충전기 한 대가 설치 후 추가 부팅을 다섯 번째로 보고하자, 진행 중이던 4단계 배포가 자동으로 멈추고 대기 중인 업데이트 요청 20건이 취소됐습니다.', 'When a charger updated in stage two reported its fifth additional boot after installation, the rollout automatically paused at stage four and cancelled 20 pending updates.'),
        localized('같은 버전으로 부팅한 충전기 558대의 기록을 대조했습니다. 설치 후 53분 사이에 부팅을 7회 추가로 보고한 기기는 한 대였습니다.', 'I compared boot records from 558 chargers running the same version. One unit reported seven additional boots in 53 minutes after installation.'),
      ],
      note: localized('배포를 멈춘 시점과 이상 징후가 발생한 기기의 설치 단계가 다를 수 있어 두 단계를 함께 기록했습니다.', 'I recorded both the active rollout stage and the affected charger’s installation stage so operators could trace a delayed fault.'),
      tech: ["Kotlin", "Spring Boot", "GCP Pub/Sub", "React", "TypeScript"],
    },
    {
      slug: 'kakao-t-integration',
      title: {
        ko: '카카오T 계정 링크 및 결제수단 등록',
        en: 'Kakao T Account Linking and Payment Method Registration',
      },
      period: {
        ko: '2025.07 - 현재',
        en: 'Jul 2025 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: '회원 식별 통합, AuthMethod 연결, 카드 등록 상태와 제휴사 고객 토큰 기준 설계',
        en: 'Unified member identity, linked AuthMethod records, and designed card-registration state around the partner customer token',
      },
      summary: {
        ko:
          'VoltUp 회원가입 이후 카카오T 외부 계정을 암호화된 CI 기준으로 연결하고, mobile-gateway의 한 스텝 API에서 결제수단 등록 세션 생성부터 payment-service의 READY 상태 전환, ACTIVE 상태 전환까지 이어지는 흐름을 설계했습니다. 이후 제휴사 고객 토큰을 외부 결제수단과 내부 사용자 컨텍스트를 잇는 기준 키로 정리해 검색, 해지 검증, 앱 콜백 activate 흐름을 안정화했습니다.',
        en:
          'Designed account linking and payment-method integration between VoltUp and Kakao T, a South Korean ride-hailing and mobility platform. Unified member identities through encrypted identity data and built an end-to-end flow from session creation through payment-method authorization and activation.',
      },
      challenge: {
        ko:
          '기존 VoltUp 회원과 KakaoT 유저를 중복 계정 없이 합쳐야 했고, 그 위에서 카드 등록 세션과 최종 결제수단 상태가 같은 사용자 컨텍스트를 공유해야 했습니다.',
        en:
          'The system had to link existing VoltUp members with Kakao T accounts without creating duplicate identities, then keep registration sessions and final payment-method state under the same user context.',
      },
      subsections: [
        {
          id: 'user-side-backend-overview',
          title: {
            ko: '유저 사이드 백엔드',
            en: 'Customer-Facing Backend and Kakao T Integration',
          },
          description: {
            ko: '이력서의 유저 사이드 백엔드 항목은 카카오T 연동을 중심으로 차량/PnC(Plug & Charge), 인증서 안정화, 외부 멤버십·포인트 호출 격리 등 사용자 경험 핵심 흐름을 함께 다룬 이 영역으로 연결됩니다.',
            en: 'This section expands on the resume entry covering Kakao T integration, vehicle and Plug & Charge flows, certificate reliability, and isolation of external membership and points services.',
          },
        },
      ],
      actions: [
        localized("인증 로그 생성 전 민감 정보를 가리는 공용 라이브러리와 검증 도구를 제공해, 운영 로그 표본 300건 중 141건에서 발견된 토큰 노출이 수정 후 0건임을 확인", "Built shared tools to redact sensitive data before authentication logs are formatted. Token exposures fell from 141 of 300 sampled records to zero in follow-up checks."),
        {
          ko: 'KakaoT OAuth 결과의 `externalId`, `ci`를 기준으로 기존 VoltUp 회원을 찾고 연결된 인증 수단을 추가하는 흐름을 설계했습니다.',
          en: 'Designed the linking flow that identifies an existing VoltUp member from Kakao T OAuth data and encrypted identity information, then adds the linked authentication method.',
        },
        {
          ko: 'mobile-gateway에서 현재 사용자의 암호화된 CI를 기준으로 카카오T 결제수단 연동 세션을 생성하는 한 스텝 API 흐름을 정리했습니다.',
          en: 'Built a single mobile-gateway endpoint that uses the current member’s encrypted identity data to create a Kakao T payment-linking session.',
        },
        {
          ko: 'payment-service에서는 payment payload에 `session_key`를 저장하고, confirm 시 `pgPayKey`와 제휴사 고객 토큰을 확정하는 상태 전이를 구현했습니다.',
          en: 'In payment-service, implemented the state transition that stores the `session_key` in the payment payload and finalizes `pgPayKey` plus the partner customer token during confirm.',
        },
        {
          ko: '제휴사 고객 토큰 검색 필터와 복합 인덱스를 추가하고, 카카오T 해지 시 현재 사용자의 결제수단인지 검증하는 경로를 보강했습니다.',
          en: 'Added partner-customer-token filters and a composite index, and hardened unlink validation so Kakao T disconnection verifies that the payment method belongs to the current member.',
        },
        {
          ko: '앱 콜백 전용 activate API를 분리하고 DTO alias, `@JsonProperty`, 검색 로그를 보강해 외부 스키마 차이와 운영 추적성을 흡수했습니다.',
          en: 'Separated the activation endpoint used by app callbacks and added DTO aliases, `@JsonProperty`, and search logs to absorb external schema differences and improve operational traceability.',
        },
        {
          ko: '외부 인증서·U+ 멤버십·블루멤버스 포인트 호출을 전용 풀과 타임아웃, 서킷 브레이커/CallGuard로 감싸 지연이 전체 요청 스레드로 번지지 않게 하고, 승인·포인트 결과가 불확실하면 조용한 fallback 대신 명시적으로 실패하도록 설계했습니다.',
          en: 'Wrapped external certificate, U+ Membership, and Bluemembers point calls with dedicated pools, timeouts, circuit breakers, and CallGuard so latency cannot consume all request threads, explicitly failing uncertain approval/point outcomes instead of using silent fallbacks.',
        },
      ],
      engineeringViews: [
        {
          ko: 'auth-domain은 외부 계정 정보 수집, identity-service는 동일인 판단과 AuthMethod 소유권, payment-service는 결제수단 상태를 맡도록 경계를 분리했습니다.',
          en: 'Split responsibilities so auth-domain owns external account acquisition, identity-service owns identity resolution and AuthMethod ownership, and payment-service owns payment-method state.',
        },
        {
          ko: '회원 연결이 끝나기 전에는 카드 등록을 진행하지 않고, 연결 완료 후에만 session 생성과 activate를 진행해 사용자 식별 불일치를 막았습니다.',
          en: 'Prevented identity mismatches by not starting card registration until account linking is complete, then creating sessions and activate calls only afterward.',
        },
        {
          ko: '`READY -> ACTIVE` 전이에서 필요한 `session_key`, 제휴사 고객 토큰, `pgPayKey`를 같은 subscription 행에 모아 이후 승인/취소 호출도 재사용 가능하게 했습니다.',
          en: 'Grouped the `session_key`, partner customer token, and `pgPayKey` around the same subscription row during the `READY -> ACTIVE` transition so later approve/cancel calls can reuse them.',
        },
        {
          ko: '제휴사 고객 토큰을 단순 응답 필드가 아니라 사용자-외부 결제수단 정합성을 확인하는 운영 키로 보고, 조회와 해지 검증이 같은 기준을 공유하도록 정리했습니다.',
          en: 'Treated the partner customer token not as a response field but as an operational key for user-to-external-payment consistency, so lookup and unlink validation share the same basis.',
        },
        {
          ko: '외부 의존성 격리는 fallback으로 성공처럼 보이게 만드는 대신 호출별 동시성·대기 상한을 제한하고, 불확실한 결과는 상위 도메인이 보상·재처리 여부를 판단하도록 경계를 명확히 했습니다.',
          en: 'External-dependency isolation limits concurrency and wait time per integration rather than making failures look successful, leaving compensation or retry decisions to the owning domain when outcomes are uncertain.',
        },
      ],
      outcomes: [
        {
          ko: '기존 VoltUp 회원과 KakaoT 계정을 동일인 기준으로 연결한 뒤 카드 등록을 이어가는 사용자 흐름을 정리했습니다.',
          en: 'Established a flow that links an existing VoltUp member to a Kakao T account before card registration begins.',
        },
        {
          ko: '결제수단 등록 완료 후 subscription이 ACTIVE 상태를 유지하며 승인, 취소, 조회가 같은 식별 컨텍스트를 재사용하도록 만들었습니다.',
          en: 'Made subscriptions stay in the ACTIVE state after registration so approve, cancel, and lookup operations can reuse the same identity context.',
        },
        {
          ko: '앱 콜백, 웹 로그인, 해지 검증이 섞이는 상황에서도 현재 사용자와 결제수단의 매칭 기준이 흔들리지 않도록 만들었습니다.',
          en: 'Kept member and payment-method matching consistent across app callbacks, web sign-in, and unlink validation.',
        },
        {
          ko: '외부 멤버십·포인트 API 지연이 유저사이드 전체 장애로 확산되는 경로를 격리하고, 결과 미확정 상태를 호출부가 명시적으로 처리할 수 있게 했습니다.',
          en: 'Contained external membership/point API latency so it cannot cascade into a user-side outage, while making indeterminate outcomes explicit to callers.',
        },
      ],
        note: {
          ko: '기존 VoltUp 계정에 카카오T 계정을 연결하고, 카드 등록부터 활성화까지 같은 회원 기준으로 처리했습니다.',
          en: 'Linked Kakao T accounts to existing VoltUp accounts and kept card registration and activation tied to the same member.',
        },
        tech: ['Kotlin', 'Spring Boot', 'OAuth2', 'Flyway', 'T Partner API'],
        referenceImages: [
          {
            src: '/images/portfolio/voltup-multi-auth.png',
            title: {
              ko: '로그인 수단 연결: 동일 회원 아래 카카오T 계정 연결',
              en: 'Linked sign-in methods: connecting Kakao T to the same member',
            },
            caption: {
              ko: '동일 사용자 기준으로 여러 로그인 수단을 묶고, 카카오T 계정 연결 이후 결제수단 등록 흐름으로 이어지도록 설계한 화면입니다.',
              en: 'A screen showing multiple sign-in methods unified under one member before entering the Kakao T payment-registration flow.',
            },
            alt: {
              ko: 'VoltUp 로그인 수단 연결 화면',
              en: 'VoltUp linked auth-method screen',
            },
          },
          {
            src: '/images/portfolio/voltup-add-payments.png',
            title: {
              ko: '결제수단 등록: 카카오T / 카카오페이 / 일반 카드 분기',
              en: 'Payment registration: Kakao T, Kakao Pay, and card options',
            },
            caption: {
              ko: '추가하기 한 번으로 카카오T, 카카오페이, 일반 카드 등록 경로를 한 바텀시트에서 노출해 사용자 선택 흐름을 단순화한 화면입니다.',
              en: 'A bottom sheet that presents Kakao T, Kakao Pay, and standard card registration in one place.',
            },
            alt: {
              ko: 'VoltUp 결제수단 등록 바텀시트 화면',
              en: 'VoltUp payment-method registration bottom sheet',
            },
          },
        ],
        diagrams: [
          {
            title: {
              ko: 'VoltUp 회원과 카카오T 계정 연결 후 카드 등록',
              en: 'Card registration after linking VoltUp and Kakao T accounts',
          },
          description: {
            ko:
              '회원 식별, 암호화된 CI 기준 계정 연결, link session 생성, READY 상태 전환과 ACTIVE 상태 전환 흐름을 한 번에 따라갈 수 있게 정리했습니다.',
            en:
              'Summarizes identity linking, encrypted-CI based account matching, link-session creation, and the READY-state to ACTIVE-state transition in one pass.',
          },
          code: kakaoTLinkAndCardDiagram,
        },
      ],
    },
    {
      slug: 'vehicle-pnc-auth',
      title: {
        ko: '차량 등록 / 차량식별자 안전 매핑 / Plug & Charge 인증',
        en: 'Vehicle Registration, Vehicle Identifier Safe Mapping, and Plug & Charge Authorization',
      },
      referenceLayout: 'split-with-context',
      fullWidthImplementationAfterContext: true,
      period: {
        ko: '2025.07 - 현재',
        en: 'Jul 2025 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: '차량정보 조회 안정화, 차량 기준 트리 설계, 차량식별자 안전 매핑',
        en: 'Designed vehicle information lookup hardening, vehicle reference tree, and safe vehicle identifier mapping',
      },
      summary: {
        ko:
          '차량정보 조회 결과를 `브랜드 > 차량군 > 모델` 기준 트리로 정규화해 차량 등록, 선택 UI, 경고 표시, 대상자 알림의 공통 기준으로 쓰고, 차량 정보와 차량식별자가 서로 다른 시점에 들어와도 안전하게 같은 사용자 차량 컨텍스트로 이어지도록 구성했습니다.',
        en:
          'Normalized vehicle information lookup results into a `brand > category > model` reference tree used across registration, selection UI, warning display, and targeted notifications, then safely connected vehicle info and vehicle identifiers into the same user-vehicle context even when they arrive independently.',
      },
      challenge: {
        ko:
          '차량번호/소유자명 기반 외부 조회 결과, 사용자가 직접 선택하는 차량 모델, 차량식별자, 브랜드/차량군/모델 대상 경고 공지가 서로 다른 경로로 들어오기 때문에, 차량 기준 데이터를 일관되게 만들면서 중복과 잘못된 자동 연결을 막는 기준이 필요했습니다.',
        en:
          'Because external plate-number/owner-name lookup results, user-selected vehicle models, vehicle identifiers, and brand/category/model-level warning notices arrive through different paths, the system needed a consistent vehicle reference model plus conservative deduplication and auto-linking rules.',
      },
      actions: [
        {
          ko: '차량정보 조회 응답의 브랜드명, 차량군, 모델명, 연식, 연료, 대표 이미지를 내부 차량 등록 정보로 변환하고, 소유자명 등 필요한 민감 필드를 마스킹한 원본 응답은 추적용 부가 데이터로 보관했습니다.',
          en: 'Mapped vehicle information lookup values such as brand name, vehicle category, model name, release year, fuel type, and representative image into internal vehicle-registration data, while storing the original response with sensitive owner-name values masked as trace metadata.',
        },
        {
          ko: '차량정보 조회 호출에는 토큰 만료 시 강제 갱신, 활성 인증서 순회, fallback 대상 오류 코드 분리를 적용해 외부 조회 실패가 차량 등록 흐름 전체를 쉽게 막지 않도록 보강했습니다.',
          en: 'Hardened vehicle information lookup calls with forced token refresh on token expiry, active-certificate iteration, and fallback-result-code filtering so external lookup failures do not easily block the full vehicle-registration flow.',
        },
        {
          ko: '차량정보 조회 결과를 `브랜드 > 차량군 > 모델` 기준 트리로 승격하고, 등록 시점에 없는 노드는 조회·생성 흐름에서 자동 보강해 차량 선택, 사용자 차량 등록, 브랜드/차량군/모델 단위 경고·알림이 같은 기준을 공유하도록 구성했습니다.',
          en: 'Promoted vehicle information lookup results into a `brand > category > model` reference tree, automatically filling missing nodes at registration time so vehicle selection, user-vehicle registration, and brand/category/model warning notifications share the same reference.',
        },
        {
          ko: '차량 정보 등록과 PnC(Plug & Charge) 등록 양쪽에서 모두 “매핑 안 된 대상이 정확히 1개인지”를 검사하는 양방향 자동 매핑 규칙을 적용했습니다.',
          en: 'Applied a bidirectional auto-mapping rule that checks whether exactly one unmatched counterpart exists from both the vehicle-info and PnC (Plug & Charge) registration sides.',
        },
        {
          ko: '차량 정보는 차량번호, PnC 차량은 차량식별자를 중심으로 따로 저장하고, 충전 인증은 사용자와 인증 태그 확인에 집중하도록 두어 차량번호 컨텍스트는 앱/운영 화면의 매핑 정보에서 이어보게 했습니다.',
          en: 'Stored vehicle info around the plate number and PnC vehicles around the vehicle identifier, keeping charging authorization focused on the user and auth tag while plate-number context is preserved through the mapped app/admin vehicle info.',
        },
      ],
      engineeringViews: [
        {
          ko: '차량 트리를 단순 선택값이 아니라 운영 기준 데이터로 두어, `현대 > 전기 SUV > 아이오닉 5` 구조 하나가 사용자 차량 등록, UI 선택, 상위 공지 수집, 하위 대상자 전개를 함께 담당하게 했습니다.',
          en: 'Treated the vehicle tree as operational reference data rather than a simple selection list, so one `Hyundai > electric SUV > Ioniq 5` structure supports user-vehicle registration, UI selection, ancestor-notice collection, and descendant-user expansion.',
        },
        {
          ko: '브랜드/차량군/모델 노드는 parent 기준 unique 제약과 분산 락을 함께 사용해, 동시에 같은 차량이 등록되어도 기준 데이터가 중복 생성되지 않도록 설계했습니다.',
          en: 'Combined parent-scoped uniqueness with a distributed lock so concurrent registrations do not create duplicate reference nodes for the same vehicle.',
        },
        {
          ko: '자동 매핑은 편의 기능이지만 잘못 연결되면 위험하므로, 차량 정보와 PnC 엔티티를 분리 저장하고 “정확히 1개일 때만 연결”하는 보수적 규칙으로 설계했습니다.',
          en: 'Auto-linking is convenient but risky when wrong, so vehicle info and PnC entities were stored separately and linked only under the conservative exactly-one-unmatched-counterpart rule.',
        },
      ],
      outcomes: [
        {
          ko: '차량정보 조회로 얻은 제조사, 차량군, 상세 모델, 연식, 연료, 이미지를 차량 기준 트리에 연결하고, 같은 트리에서 특정 브랜드·차량군·모델 경고 표시와 대상 사용자 알림 발송까지 처리했습니다.',
          en: 'Connected manufacturer, vehicle category, detailed model, release year, fuel type, and image data from vehicle information lookup into the vehicle reference tree, then used the same tree for brand/category/model warning display and targeted notification delivery.',
        },
        {
          ko: '차량 정보 등록과 PnC 등록 어느 쪽을 먼저 하더라도 조건이 맞으면 자동 매핑하고, 충전 인증은 차량식별자와 사용자 인증 정보를 기준으로 안정적으로 이어지게 했습니다.',
          en: 'Enabled auto-mapping from either vehicle-info or PnC registration when conditions match, while keeping charging authorization stable around the vehicle identifier and user auth context.',
        },
      ],
      note: {
        ko: '외부 차량정보 조회 결과를 내부 기준 데이터로 정규화한 뒤, 차량 정보와 차량식별자가 언제 자동 연결되고 언제 수동 선택으로 넘어가야 하는지 설명하기 좋은 프로젝트입니다.',
        en: 'A good project for explaining how external vehicle information lookup results become internal reference data, then when vehicle info and vehicle identifiers should auto-link or fall back to manual choice.',
      },
      tech: ['Kotlin', 'Spring Boot', 'JPA', 'Redis', '차량정보 조회 API'],
      referenceImages: [
        {
          src: '/images/portfolio/voltup-plug-and-charge.png',
          title: {
            ko: '차량 관리: 등록 차량과 바로충전 진입 화면',
            en: 'Vehicle management: registered car and Plug & Charge entry',
          },
          caption: {
            ko: '차량 등록 이후 바로충전(PnC) 기능으로 이어지는 사용자 화면 예시로, 차량 컨텍스트와 충전 인증 흐름이 서비스 안에서 어떻게 만나는지 보여줍니다.',
            en: 'A user-facing screen that leads from vehicle registration into Plug & Charge, showing how vehicle context and charging authorization meet in the product flow.',
          },
          alt: {
            ko: 'VoltUp 차량 등록 및 바로충전 화면',
            en: 'VoltUp vehicle registration and Plug & Charge screen',
          },
        },
      ],
      diagrams: [
        {
          title: {
            ko: '차량 기준 트리로 등록·선택·경고·알림을 연결한 구조',
            en: 'Vehicle reference tree connecting registration, selection, warnings, and notifications',
          },
          description: {
            ko:
              '차량번호와 소유자명으로 조회한 차량정보 결과를 브랜드, 차량군, 모델 노드로 승격하고, 같은 트리를 사용자 차량 등록과 선택 UI, 특정 브랜드·차량군·모델 공지/경고의 선택 노출 및 대상 사용자 알림 발송 기준으로 재사용하는 흐름입니다. 점선은 조건이 맞을 때만 노출되거나 발송되는 선택 연결을 의미합니다.',
            en:
              'Shows how vehicle information lookup results from plate number and owner name become brand, category, and model nodes, then the same tree is reused as the shared reference for user-vehicle registration, selection UI, optional brand/category/model notice-warning exposure, and targeted notifications. Dotted edges indicate conditional exposure or delivery.',
          },
          code: vehicleDataTreeDiagram,
        },
        {
          title: {
            ko: '차량 정보와 차량식별자를 안전하게 자동/수동 매핑하는 흐름',
            en: 'Safe auto/manual mapping flow between vehicle info and vehicle identifiers',
          },
          description: {
            ko:
              '차량 정보 등록과 PnC 등록 어느 쪽이 먼저 들어와도 매핑 안 된 상대가 정확히 1개일 때만 자동 연결하고, 그 외에는 사용자 확인으로 넘기는 흐름입니다.',
            en:
              'Shows how either vehicle-info or PnC registration can trigger auto-linking only when exactly one unmatched counterpart exists, with all other cases falling back to user confirmation.',
          },
          code: vehiclePncDiagram,
        },
      ],
    },
    {
      slug: 'promotion-platform',
      title: {
        ko: '통합 프로모션(쿠폰/포인트) 플랫폼 구축 및 고도화',
        en: 'Unified Promotion Platform for Coupons and Points Buildout and Enhancement',
      },
      period: {
        ko: '2025.07 - 현재',
        en: 'Jul 2025 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: 'promotion-service 정책 확장, 결제수단 제한, 포인트 지갑 구조 설계',
        en: 'Extended promotion-service policy, payment-vendor restrictions, and point-wallet structure',
      },
      summary: {
        ko:
          'VoltUp `promotion-service`에서는 쿠폰팩의 등록 기간과 사용 기간을 기준으로 코드 발급, 코드 등록, 코드 없이 유저 직접 할당, 만료 알림 배치를 처리했고, 제휴 쿠폰별 허용 결제수단 정책까지 발급/조회/사용/Admin 생성 흐름에 반영했습니다. 별도로 포인트는 accrual 단위 만료를 다루기 위해 지갑 구조와 차감 순서를 설계했습니다.',
        en:
          'In VoltUp `promotion-service`, implemented code issuance, code registration, direct coupon assignment, and expiry reminders based on coupon-pack registration and usage windows. Applied partner-specific payment-method restrictions consistently across issuance, lookup, redemption, and operations-console creation, and designed point wallets with per-accrual expiration and deterministic redemption order.',
      },
      challenge: {
        ko:
          '넥센, 도요타, 블루멤버스 등 제휴사별 요구사항을 수용하면서도, 쿠폰은 코드형 발급과 무코드 직접 할당을 같이 지원해야 했고, 일부 쿠폰팩은 카카오T/일반 카드/카카오페이처럼 허용 결제수단이 달라야 했습니다. 포인트는 적립 건마다 다른 만료일을 가진 구조를 안정적으로 처리해야 했습니다.',
        en:
          'The project had to support partner-specific promotion rules, both code-based issuance and direct coupon assignment, and payment-method restrictions such as Kakao T, standard cards, or Kakao Pay. The points model also had to apply expiration dates to each accrual reliably.',
      },
      actions: [
        {
          ko: '쿠폰은 `couponPack`에 `registerStartAt/registerEndAt`, `usableStartAt/usableEndAt`를 두고, 등록 가능 기간과 사용 가능 기간을 분리해 관리했습니다.',
          en: 'Managed coupons with separate `registerStartAt/registerEndAt` and `usableStartAt/usableEndAt` windows on `couponPack`, separating registration timing from usage timing.',
        },
        {
          ko: '코드형 쿠폰은 `batchIssue`에서 Snowflake 기반 ID를 SHA-256 후 base36 10자리 코드로 변환해 bulk 저장하고, 충돌 시 개별 저장 fallback으로 마무리했습니다.',
          en: 'Issued code-based coupons through `batchIssue`, converting Snowflake IDs into 10-character base36 codes after SHA-256 hashing, bulk-saving them first and falling back to individual saves on conflicts.',
        },
        {
          ko: '코드 없이 유저에게 바로 주는 경우에는 `mapping(code=null)` 또는 `batchMapping(userIds)`로 쿠폰 행을 직접 만들고, 코드 등록은 `coupon-mapping:{code}` 락 안에서 사용자와 연결했습니다.',
          en: 'For direct assignment without coupon codes, created coupon rows through `mapping(code=null)` or `batchMapping(userIds)`, while code registration linked the user inside a `coupon-mapping:{code}` lock.',
        },
        {
          ko: '허용 결제수단을 쿠폰팩 정책으로 추가하고, 빈 값은 전체 허용으로 해석해 기존 쿠폰과의 호환성을 유지하면서 발급/조회/사용 단계에 같은 제한을 적용했습니다.',
          en: 'Added allowed payment methods as a coupon-pack policy, treating an empty value as allowing all methods to preserve compatibility while applying the same restriction across issuance, lookup, and usage.',
        },
        {
          ko: 'Admin 쿠폰팩 생성 폼에는 허용 결제수단 멀티셀렉과 Encoded ID 노출을 추가해 운영자가 정책을 생성 시점부터 확인할 수 있게 했습니다.',
          en: 'Added allowed-payment-method selection and encoded ID visibility to the operations-console coupon-pack form so operators can verify policy settings at creation time.',
        },
        {
          ko: '포인트는 `addBulk`에서 `expiredAt`이 있으면 새 `PointWallet`을 만들고, 없으면 같은 `type + chargeType` 지갑에 합산해 적립 단위와 만료 단위를 함께 관리했습니다.',
          en: 'In `addBulk`, created a new `PointWallet` whenever `expiredAt` exists, while merging into the same `type + chargeType` wallet when it does not, so accrual and expiration units stay aligned.',
        },
        {
          ko: '포인트 사용 시에는 활성 지갑을 페이지 조회한 뒤 `FREE -> expiredAt 빠른 순`으로 정렬해 여러 wallet을 순차 hold하고, 실패 시에는 hold에 참여한 지갑만 정확히 복원했습니다.',
          en: 'When points are used, paged through active wallets and sorted them by `FREE -> earliest expiredAt`, holding across multiple wallets sequentially and restoring only the wallets that participated in the hold on failure.',
        },
        {
          ko: '쿠폰 만료는 만료 알림 배치에서 `usableEndAt` 기준 윈도우를 읽어 `EXPIRED` 이벤트를 발행하도록 했고, 포인트는 당월 만료분을 다음 달 히스토리 배치에 반영했습니다.',
          en: 'Handled coupon expiry through an expiry reminder batch that reads a `usableEndAt` window and publishes `EXPIRED` events, while point expiration is reflected by the next-month history batch.',
        },
      ],
      engineeringViews: [
        {
          ko: '쿠폰은 `couponPack`이 기간과 할인 정책을 소유하고 개별 `coupon`이 유저 매핑과 사용 상태를 가지도록 나눠, 코드형/무코드형 발급을 같은 모델 안에서 처리했습니다.',
          en: 'Split coupon responsibilities so `couponPack` owns timing and discount policy while each `coupon` owns user mapping and usage state, allowing both code-based and code-less issuance within the same model.',
        },
        {
          ko: '코드 등록은 `coupon-mapping:{code}` 락, 사용 처리는 `coupon-process:{userId}` 락, DB는 `unique(code)`와 `unique(userId,couponPackId)`로 보강해 중복 등록과 중복 발급을 동시에 막았습니다.',
          en: 'Protected code registration with `coupon-mapping:{code}` locks, usage with `coupon-process:{userId}` locks, and reinforced both with `unique(code)` plus `unique(userId,couponPackId)` constraints to prevent duplicate registration and duplicate issuance.',
        },
        {
          ko: '만료는 별도 상태를 추가하기보다 `usableEndAt` 기준으로 만료 대상 쿠폰팩을 읽고, 미사용 쿠폰 사용자에게 `EXPIRED` 이벤트를 발행하는 배치 경로로 분리했습니다.',
          en: 'Handled expiry without adding another online coupon state: the batch reads coupon packs by `usableEndAt` and emits `EXPIRED` events only for unused assigned coupons.',
        },
        {
          ko: '결제수단 제한은 화면 조건으로만 두지 않고 쿠폰팩 도메인 정책으로 끌어올려, Admin에서 만든 정책이 사용자 발급/조회/사용 단계까지 같은 의미로 흐르도록 했습니다.',
          en: 'Moved payment-method restrictions from UI-only conditions into coupon-pack domain policy, keeping rules created in the operations console consistent across issuance, lookup, and redemption.',
        },
        {
          ko: '포인트를 단일 잔액이 아닌 `PointWallets` 엔티티로 분리하고, `expiredAt`이 있는 적립은 새 wallet, 없는 적립은 동일 `type + chargeType` 지갑에 합산해 만료 규칙이 데이터 구조에 직접 드러나게 했습니다.',
          en: 'Split points into `PointWallets` entities instead of one balance, creating new wallets for expiring accruals and merging non-expiring ones into the same `type + chargeType` wallet so expiration rules are visible in the data model.',
        },
        {
          ko: '사용 시에는 활성 wallet을 읽어 `FREE -> expiredAt asc` 순으로 hold를 배분하고, `releaseHold(order)`는 실제 hold된 `pointWalletId`만 다시 찾아 복원하게 해서 순차 차감과 복구 기준을 일치시켰습니다.',
          en: 'During usage, distributed holds across active wallets in `FREE -> expiredAt asc` order, and made `releaseHold(order)` restore only the actually held `pointWalletId`s so deduction and recovery follow the same sequence.',
        },
      ],
      outcomes: [
        {
          ko: '코드형 쿠폰 발급, 코드 등록, 무코드 직접 할당, 만료 알림 배치를 `promotion-service` 안에서 같은 모델로 운영할 수 있게 정리했습니다.',
          en: 'Organized code issuance, code registration, direct assignment without codes, and expiry reminder batches under the same `promotion-service` model.',
        },
        {
          ko: '제휴 프로모션의 결제수단 제한 요구를 쿠폰팩 정책으로 흡수해 할인 정책과 실제 결제/정산 조건이 어긋날 가능성을 줄였습니다.',
          en: 'Absorbed partner-promotion payment-vendor requirements into coupon-pack policy, reducing the chance that discount policy drifts from payment and settlement conditions.',
        },
        {
          ko: '포인트 지갑, 만료 순서 차감, 다음 달 히스토리 배치 반영도 함께 운영해 쿠폰과 포인트를 하나의 프로모션 백엔드에서 설명할 수 있게 했습니다.',
          en: 'Kept point wallets, expiration-order redemption, and next-month history batching in the same backend so coupons and points can be explained together as one promotion platform.',
        },
      ],
      note: {
        ko: '쿠폰 서비스의 코드 발급/무코드 할당/만료 알림과 포인트 지갑 차감 구조를 함께 설명하기 좋은 프로젝트입니다.',
        en: 'A good project for explaining promotion-service issuance, direct assignment, expiry reminders, and point-wallet redemption structure together.',
      },
      tech: ['Kotlin', 'Spring Boot', 'Spring Batch', 'MySQL', 'JPA', 'QueryDSL', 'JDBC', 'Distributed Lock'],
      diagrams: [
        {
          title: {
            ko: 'promotion-service: 코드 발급, 무코드 할당, 만료 알림',
            en: 'promotion-service: code issuance, direct assignment, and expiry reminders',
          },
          description: {
            ko:
              '쿠폰팩 기준으로 코드 발급, 유저 코드 등록, 코드 없이 직접 할당, `usableEndAt` 기반 만료 알림 배치까지 실제 `promotion-service` 흐름을 한 장으로 정리했습니다.',
            en:
              'Shows the actual `promotion-service` flow from coupon-pack based code issuance and code registration to direct assignment without codes and `usableEndAt`-based expiry reminder batches.',
          },
          code: voltupCouponServiceDiagram,
        },
        {
          title: {
            ko: '포인트 지갑: 제휴별 적립과 만료일 순차 차감',
            en: 'Point wallets: partner accrual and expiration-ordered deduction',
          },
          description: {
            ko:
              '쿠폰 흐름과 분리해서, 여러 제휴 포인트가 wallet으로 쪼개지고 활성 지갑 조회 -> 정렬 -> hold -> confirm/release로 어떻게 관리되는지 예시 데이터와 함께 보여줍니다.',
            en:
              'Separates point handling from coupon flow and shows, with concrete example data, how partner points split into wallets and move through active-wallet scan, ordering, hold, and confirm/release.',
          },
          code: voltupPointWalletDiagram,
        },
      ],
    },
    {
      slug: 'uplus-vip-coupon-ops',
      title: {
        ko: 'U+ VIP콕 제휴 쿠폰',
        en: 'U+ VIP Partnership Coupon',
      },
      period: {
        ko: '2026.06 - 현재',
        en: 'Jun 2026 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: 'U+ VIP콕 쿠폰팩 정책, 외부 멤버십 승인, 발급/보상 흐름 설계',
        en: 'Designed U+ VIP coupon-pack policy, external membership approval, issuance, and failure recovery',
      },
      summary: {
        ko:
          'LGU+ 멤버십 VIP/VVIP 고객에게 월 1회 U+ VIP콕 쿠폰을 지급하기 위해 월별 쿠폰팩 정책, 외부 멤버십 승인 연동, 발급/취소 보상, 발급 이력 조회까지 end-to-end로 연결했습니다. 고객 문의 대응을 위한 Admin 보조 발급과 상태 확인 화면은 이 쿠폰 발급 흐름을 운영에서 안전하게 다루기 위한 부가 기능으로 정리했습니다.',
        en:
          'Connected monthly coupon-pack policy, external membership approval, coupon issuance, compensating cancellation, and issuance history so LG U+ VIP and VVIP members can receive one benefit coupon per month. Added assisted-issuance and status-check screens so operations teams can handle customer inquiries safely.',
      },
      challenge: {
        ko:
          '외부 멤버십 승인과 내부 쿠폰 발급이 하나의 사용자 경험으로 보여야 했지만, 혜택 월 기준 쿠폰팩 사전 등록, 사용자/카드 단위 월 1회 제한, 생년월일 본인확인, 쿠폰 발급 실패 시 외부 승인 취소 보상 기준을 동시에 맞춰야 했습니다. 여기에 결제수단 제한 쿠폰 정책, Admin 보조 발급, 고객 메시지 예약 발송처럼 운영 안정성을 높이는 도구도 함께 정리해야 했습니다.',
        en:
          'External membership approval and internal coupon issuance had to behave as one customer flow while enforcing pre-registered benefit-month coupon packs, monthly limits per user and card, date-of-birth verification, and compensating approval cancellation when coupon issuance failed. The project also required operations-console support for payment-method restrictions, assisted issuance, and scheduled customer messages.',
      },
      actions: [
        {
          ko: '`promotion-service`에 U+ VIP 쿠폰팩 정책과 혜택 월 기준 활성 기간 중복 제한을 추가하고, 허용 결제수단 정책이 미리보기/조회/사용/Admin 생성까지 같은 의미로 흐르도록 정리했습니다.',
          en: 'Added U+ VIP coupon-pack policy to `promotion-service`, blocked overlapping active packs within the same benefit month, and kept payment-method rules consistent across preview, search, redemption, and operations-console creation.',
        },
        {
          ko: '사용자 발급 API의 핵심 발급 로직을 U+ VIP 발급 서비스로 분리해 휴대폰번호 카드조회, 회원 생일 검증, 사용자/카드 월 1회 제한, LGU+ 승인, 쿠폰 발급, 실패 시 승인 취소 보상을 한 흐름으로 묶었습니다.',
          en: 'Consolidated phone-based card lookup, date-of-birth verification, monthly limits per user and card, LG U+ approval, coupon issuance, and compensating cancellation in a dedicated U+ VIP issuance service.',
        },
        {
          ko: 'LGU+ 응답코드별 진단 로그와 한도 초과 분기를 보강하고, 카드번호/키는 마스킹과 암호화 경계를 지켜 운영 로그에 민감값이 남지 않도록 했습니다.',
          en: 'Added diagnostics for LGU+ response codes and limit-exceeded branches while keeping card numbers and keys behind masking and encryption boundaries so sensitive values do not leak into operational logs.',
        },
        {
          ko: 'Admin API에는 회원 상세에서 휴대폰번호로 카드조회 후 혜택 발급을 보조하는 경로, 본인확인 불일치 사전 점검, 발급/쿠폰 매핑 이력 조회를 추가했습니다.',
          en: 'Added operations-console APIs for phone-based card lookup, assisted issuance from member details, identity-mismatch pre-checks, and searchable issuance-to-coupon history.',
        },
        {
          ko: 'Admin UI에는 회원 상세 U+ VIP콕 보조 발급 패널, 발급/쿠폰 매핑 이력 페이지, U+ VIP 쿠폰팩 생성 옵션, 혜택 월 자동 입력, 정액 할인 최소사용금액 보정, 허용 결제수단 멀티셀렉을 구현했습니다.',
          en: 'Implemented an assisted-issuance panel in member details, searchable issuance history, U+ VIP coupon-pack settings, benefit-month autofill, fixed-discount minimum-spend validation, and payment-method selection in the operations console.',
        },
        {
          ko: '고객 대상 문자/푸시/알림톡 1회 발송 어드민을 만들고, 즉시/예약 발송이 같은 발송 기록을 기준으로 처리되도록 예약 디스패치 배치와 발송 이력 조회를 구성했습니다.',
          en: 'Built an operations-console tool for one-time SMS, push, and Kakao AlimTalk messages, using one delivery record for both immediate and scheduled sends with batch dispatch and searchable history.',
        },
      ],
      engineeringViews: [
        {
          ko: 'U+ VIP콕은 단순 쿠폰 타입 추가가 아니라 외부 승인 상태와 내부 쿠폰 상태를 맞추는 문제였습니다. 그래서 사전 검증을 통과한 뒤에만 LGU+ 승인을 호출하고, 내부 쿠폰 발급 실패 시 외부 승인 취소를 보상 트랜잭션처럼 붙였습니다.',
          en: 'U+ VIP benefits were not just another coupon type; they were a state-alignment problem between external approval and internal coupon issuance. I called LGU+ approval only after local pre-checks and attached compensating cancellation when internal coupon issuance failed.',
        },
        {
          ko: 'Admin 보조 발급은 규칙 우회가 아니라 운영자가 같은 검증 기준을 더 빠르게 실행하는 화면으로 봤습니다. 회원 상세 패널과 이력 조회를 붙여 고객 문의의 현재 상태, 실패 원인, 재시도 가능성을 한 자리에서 확인하게 했습니다.',
          en: 'Treated assisted issuance as a faster way to execute the same validation rules, not as a bypass. The member-detail panel and history search let operations teams review status, failure causes, and retry eligibility in one place.',
        },
        {
          ko: '쿠폰팩 생성 정책은 화면 조건으로 흩어두지 않고 promotion-service 도메인 정책으로 유지했습니다. Admin은 그 정책을 입력하고 확인하는 표면이고, 사용자 발급/조회/사용은 같은 정책 값을 읽는 구조로 맞췄습니다.',
          en: 'Kept coupon-pack creation rules in `promotion-service` domain policy instead of scattering them across frontend conditions. The operations console edits and displays the policy, while customer issuance, lookup, and redemption use the same values.',
        },
        {
          ko: '고객 메시지 발송은 캠페인 요청마다 별도 코드를 만드는 방식 대신 발송 요청 자체를 데이터로 남기고, 즉시 발송과 예약 디스패치가 같은 발송 원장을 공유하도록 설계했습니다.',
          en: 'For customer messages, I stored send requests as data instead of creating bespoke code for each campaign, letting immediate sends and scheduled dispatches share the same send ledger.',
        },
      ],
      outcomes: [
        {
          ko: 'U+ VIP/VVIP 혜택 쿠폰 발급을 고객 화면, 쿠폰 정책, 외부 LGU+ 승인, 실패 보상, 발급 이력까지 end-to-end로 운영 가능한 상태로 연결했습니다.',
          en: 'Connected U+ VIP and VVIP benefit issuance end to end across the customer flow, coupon policy, external LG U+ approval, compensating cancellation, and issuance history.',
        },
        {
          ko: '고객 문의 중 개발자에게 수동 로그/정책 확인을 요청하던 지점을 Admin 조회와 사전 점검 화면으로 옮겨 운영 확인을 빠르게 할 수 있는 기반을 만들었습니다.',
          en: 'Moved manual log and policy checks from developers into operations-console search and pre-check screens, enabling faster customer-inquiry handling.',
        },
        {
          ko: '결제수단 제한, 쿠폰 미리보기, U+ VIP콕 쿠폰팩 생성, 소프트삭제 후 재발급 제약 같은 프로모션 정책 정합성을 promotion-service와 Admin 양쪽에서 맞췄습니다.',
          en: 'Kept promotion policy consistent between `promotion-service` and the operations console for payment-method restrictions, coupon preview, U+ VIP coupon-pack creation, and reissuance after soft deletion.',
        },
        {
          ko: '고객 메시지 발송 어드민과 예약 발송 배치를 통해 반복 캠페인/공지성 발송을 개발자 작업 없이 운영팀이 처리할 수 있는 방향으로 확장했습니다.',
          en: 'Extended operations tooling with customer-message composition and scheduled dispatch so recurring campaign and notice sends no longer require developer intervention.',
        },
      ],
      note: {
        ko: 'U+ VIP콕 제휴 쿠폰을 중심으로, 외부 멤버십 승인과 내부 쿠폰 발급/보상, Admin 운영 보조 기능까지 한 흐름으로 설명하기 좋은 프로젝트입니다.',
        en: 'Demonstrates how external membership approval, internal coupon issuance, compensating cancellation, and operations tooling work together in a production benefit flow.',
      },
      tech: ['Kotlin', 'Spring Boot', 'Spring Batch', 'React', 'TypeScript', 'MySQL', 'JPA', 'QueryDSL', 'Feign', 'Flyway'],
      diagrams: [
        {
          title: {
            ko: 'U+ VIP콕: 외부 멤버십 승인과 내부 쿠폰 발급을 잇는 운영 흐름',
            en: 'U+ VIP: operational flow connecting external membership approval and internal coupon issuance',
          },
          description: {
            ko:
              'Admin 쿠폰팩 사전 등록부터 휴대폰번호 카드조회, 본인확인, LGU+ 승인, promotion-service 발급, 실패 보상, 발급 이력 조회까지 U+ VIP콕 쿠폰 흐름을 한 장으로 정리했습니다.',
            en:
              'Shows the U+ VIP coupon flow from operations-console pre-registration through phone-based card lookup, identity verification, LG U+ approval, coupon issuance, compensating cancellation, and issuance-history search.',
          },
          code: uplusVipCouponOpsDiagram,
        },
        {
          title: {
            ko: '고객 메시지 발송 어드민: 즉시/예약 발송 원장',
            en: 'Customer messaging: one delivery ledger for immediate and scheduled sends',
          },
          description: {
            ko:
              '문자/푸시/알림톡 발송 요청을 발송 원장으로 남기고 즉시 발송과 예약 디스패치 배치가 같은 데이터를 처리하는 구조를 보여줍니다.',
            en:
              'Shows how SMS, push, and AlimTalk send requests are stored in a send ledger and processed by both immediate sends and scheduled dispatch batches.',
          },
          code: customerMessageOpsDiagram,
        },
      ],
    },
    {
      slug: 'voltup-hybrid-app',
      title: {
        ko: '볼트업 하이브리드 앱: WebView 브릿지와 네이티브 기능',
        en: 'VoltUp Hybrid App: WebView Bridge and Native Features',
      },
      period: {
        ko: '2024.12 - 현재',
        en: 'Dec 2024 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: 'Flutter 하이브리드 앱 런칭, JSBridge, QR/권한/푸시/강제 업데이트 흐름 설계',
        en: 'Flutter hybrid launch, JSBridge, and QR/permission/push/forced-update flows',
      },
      summary: {
        ko:
          'VoltUp 2.0 런칭을 위해 Flutter 기반 Android/iOS 하이브리드 앱을 빠르게 구축하고, WebView 화면이 네이티브 기능을 안정적으로 호출할 수 있도록 JSBridge와 앱 핵심 흐름을 설계했습니다. 이후 QR 스캔, 카메라 권한, FCM, 강제 업데이트, Crashlytics 기반 안정화까지 운영 중인 앱의 품질 개선을 이어갔습니다.',
        en:
          'Built the Flutter-based Android/iOS hybrid app for the VoltUp 2.0 launch and designed JSBridge plus core app flows so WebView surfaces can call native capabilities reliably. Continued improving production quality through QR scanning, camera permission, FCM, forced-update handling, and Crashlytics-driven stabilization.',
      },
      challenge: {
        ko:
          '짧은 일정 안에 Android/iOS 앱을 런칭해야 했고, 서비스 화면은 WebView로 빠르게 확장하면서도 QR 스캔, 카메라 권한, 새창 처리, 푸시, 강제 업데이트처럼 앱만이 처리할 수 있는 기능은 네이티브 계층에서 안정적으로 제공해야 했습니다.',
        en:
          'The app had to ship quickly on Android and iOS while keeping service screens flexible through WebView. At the same time, app-only capabilities such as QR scanning, camera permission, new-window handling, push notifications, and forced updates needed reliable native support.',
      },
      actions: [
        {
          ko: 'Flutter 기반 하이브리드 앱 구조를 잡고 2개월 내 Android/iOS 런칭을 목표로 WebView 중심 화면과 네이티브 기능 호출 경계를 설계했습니다.',
          en: 'Defined the Flutter hybrid structure and designed the boundary between WebView screens and native capability calls for a two-month Android/iOS launch.',
        },
        {
          ko: 'JavaScript 브리지로 웹 화면에서 새 창, 외부 링크, QR 스캔, 카메라 권한, 앱 메시지와 필수 업데이트를 처리할 수 있게 했습니다.',
          en: 'I built a JavaScript bridge for new windows, external links, QR scanning, camera permissions, app messages and mandatory updates.',
        },
        {
          ko: 'QR 인식 경험을 제어하기 위해 ML Kit 기반 커스텀 QR 스캐너 페이지와 반응형 스캔 UI를 구현하고 기존 스캐너 의존성을 줄였습니다.',
          en: 'Built a custom ML Kit-based QR scanner page with responsive scan UI to control the QR recognition experience and reduce dependency on the previous scanner package.',
        },
        {
          ko: 'Crashlytics 기반으로 Dart/native 오류 수집 경로를 연결하고, 카메라와 FCM 흐름을 안정화했습니다.',
          en: 'Connected Crashlytics for Dart/native error collection and stabilized camera and FCM flows.',
        },
      ],
      engineeringViews: [
        localized(
          '첫 화면은 기기별 화면 여백을 알아야 표시할 수 있었습니다. iOS와 Android에서 문서를 생성할 때 화면 여백과 기기 정보를 먼저 전달해 페이지 로드가 끝날 때까지 기다리던 절차를 없앴습니다.',
          'The first screen needed the device’s safe-area insets before it could render. I supplied the insets and device information at document creation on iOS and Android so the screen no longer had to wait for the page load event.',
        ),
        localized(
          '문서 시작 시점의 스크립트를 지원하지 않는 WebView에서는 로드 완료 후 값을 전달합니다. 두 플랫폼의 빌드와 Flutter 테스트 26건으로 검증했습니다.',
          'WebViews without document-start scripting still receive the values after page load. I verified both platform builds and all 26 Flutter tests.',
        ),
        {
          ko: 'QR 스캔과 카메라 권한은 충전 시작의 핵심 진입점이라 단순 패키지 적용보다 기기별 레이아웃, lifecycle, 권한 상태를 앱 UX 안에서 제어할 수 있게 만드는 데 초점을 뒀습니다.',
          en: 'Because QR scanning and camera permission are key entry points for starting a charge, I focused on controlling device layout, lifecycle, and permission states inside the app UX rather than just wrapping a scanner package.',
        },
        {
          ko: '운영 중 앱 안정성은 Crashlytics 신호를 기준으로 개선했습니다. 카메라 예외와 FCM 중복 호출처럼 사용자 진입 흐름을 흔드는 문제를 묶어 안정성을 높였습니다.',
          en: 'Production stability improvements were driven by Crashlytics signals. I grouped camera exceptions and repeated FCM calls that affected user entry flows, improving reliability around those paths.',
        },
      ],
      outcomes: [
        {
          ko: '서비스 2.0 앱을 Android/iOS 양쪽에 빠르게 런칭하고, WebView 화면에서 네이티브 기능을 호출하는 공통 규약을 운영 기준으로 만들었습니다.',
          en: 'Launched the 2.0 app quickly across Android and iOS and established an operational contract for WebView surfaces to call native features.',
        },
        {
          ko: 'QR 스캔, 카메라 권한, 푸시, 강제 업데이트처럼 앱이 담당해야 하는 핵심 기능을 네이티브 계층에서 안정적으로 처리하도록 정리했습니다.',
          en: 'Stabilized core app-owned capabilities such as QR scanning, camera permission, push notifications, and forced-update handling in the native layer.',
        },
        {
          ko: 'Crashlytics 기반으로 실제 운영 크래시를 추적하고 수정해 앱 핵심 진입점의 안정성을 지속적으로 개선했습니다.',
          en: 'Used Crashlytics to track and fix production crashes, continuously improving stability around core app entry points.',
        },
      ],
      note: {
        ko: '하나의 JavaScript 브리지로 웹 화면에서 QR 스캔, 카메라 권한, 푸시, 업데이트 같은 네이티브 기능을 호출하도록 했습니다.',
        en: 'Gave the web app a single JavaScript bridge to native features such as QR scanning, camera permissions, push notifications, and required updates.',
      },
      tech: ['Flutter', 'Dart', 'Kotlin', 'Swift', 'WebView', 'JSBridge', 'ML Kit', 'FCM', 'Crashlytics'],
      diagrams: [
        {
          title: {
            ko: 'WebView 화면과 네이티브 기능을 잇는 앱 브릿지',
            en: 'App bridge between WebView surfaces and native features',
          },
          description: {
            ko:
              'WebView 화면에서 JSBridge를 통해 새창, QR 스캔, 카메라 권한, FCM, 강제 업데이트 같은 네이티브 기능으로 이어지고, Crashlytics 신호로 안정화하는 흐름을 정리했습니다.',
            en:
              'Shows how WebView surfaces call native features such as new-window handling, QR scanning, camera permission, FCM, and forced updates through JSBridge, then feed stability improvements through Crashlytics.',
          },
          code: voltupHybridAppDiagram,
        },
      ],
    },
    {
      slug: 'voltup-app-extension',
      legacyAnchor: 'mobile-app-extension',
      title: {
        ko: '볼트업 앱 검증/운영 보정 익스텐션',
        en: 'Chrome Extension for App Testing and API Replay',
      },
      period: {
        ko: '2026.05 - 현재',
        en: 'May 2026 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: '앱 연결 없는 기능 검증, API capture/replay, Admin 미지원 운영 보정',
        en: 'Browser-based app validation, API capture and replay, and targeted operational corrections',
      },
      summary: {
        ko:
          '앱 개발 중 매번 실제 앱 빌드를 연결해야 검증할 수 있던 새창, QR 스캔, 카메라 권한, 강제 업데이트 버전 분기 등을 브라우저 익스텐션에서 재현해 검증 시간을 줄였습니다. 이후 같은 capture/replay 구조를 충전존 생성 오류 대응처럼 Admin 화면에서 직접 지원하지 않는 단일 API 보정 작업까지 확장했습니다.',
        en:
          'Reduced validation time by reproducing app-dependent flows—new-window handling, QR scanning, camera permissions, and forced-update branches—in a browser extension. The same capture-and-replay foundation later supported targeted operational corrections that were unavailable in the operations console.',
      },
      challenge: {
        ko:
          '앱 기능 검증은 준비 비용이 컸습니다. 간단한 API 흐름이나 WebView-앱 브릿지 동작을 확인하려 해도 앱을 연결해야 했고, 운영에서는 충전존 생성 오류처럼 Admin 화면에 기능이 없지만 단일 API로는 보정 가능한 상황이 반복될 수 있었습니다.',
        en:
          'Validating even simple APIs or WebView-to-app bridge behavior required a full app setup. Operations teams also encountered narrow correction cases, such as fixing a charging-zone record, that the operations console did not support even though a single API call could resolve them.',
      },
      actions: [
        {
          ko: 'Chrome Extension에서 앱이 제공하는 새창, QR 스캔, 카메라 권한, 강제 업데이트 버전 조건을 조정/재현할 수 있는 검증 흐름을 만들었습니다.',
          en: 'Built Chrome Extension flows that can adjust or recreate app-provided behaviors such as new windows, QR scanning, camera permission, and forced-update version conditions.',
        },
        {
          ko: 'API 요청을 캡처하고 row 기반 입력으로 replay할 수 있는 구조를 만들어, 앱 연결 없이도 반복 QA와 API 흐름 확인을 빠르게 수행할 수 있게 했습니다.',
          en: 'Implemented API capture plus row-based replay so repeated QA and API-flow checks can be performed quickly without attaching the app.',
        },
        {
          ko: 'Admin 화면에서 직접 지원하지 않는 단일 API 보정 작업을 위해 variable template, row parser, executor를 구성하고 Bulk Replay로 실행할 수 있게 했습니다.',
          en: 'Added variable templates, row parsing, and an executor so targeted corrections unavailable in the operations console can run through Bulk Replay.',
        },
      ],
      engineeringViews: [
        {
          ko: '이 도구는 처음부터 운영 자동화만을 목표로 한 것이 아니라, 앱 연결이 필요한 개발 검증 병목을 먼저 줄이는 데서 출발했습니다. 이후 같은 capture/replay 구조가 운영 보정에도 유효하다는 점을 확인하고 범위를 넓혔습니다.',
          en: 'The tool began by removing app-setup delays from development validation, then expanded when the same capture-and-replay model proved useful for operational corrections.',
        },
        {
          ko: '충전존 생성 오류 대응 때 JS `fetch` 스크립트를 직접 세팅해 처리했던 경험을, 매번 새로 짜는 임시 스크립트가 아니라 팀이 다시 쓸 수 있는 row 기반 실행 도구로 바꿨습니다.',
          en: 'After handling a charge-zone creation issue with a hand-written JS `fetch` script, I turned that pattern into a row-based execution tool the team can reuse instead of writing one-off scripts every time.',
        },
        {
          ko: 'app/admin 호스트가 섞여 있는 환경에서는 잘못된 화면에 잘못된 조작을 노출하지 않도록 호스트별 UI를 분리했습니다.',
          en: 'Because app/admin hosts coexist, I separated host-specific UI to avoid exposing the wrong operation in the wrong context.',
        },
      ],
      outcomes: [
        {
          ko: '앱 없이도 앱 의존 흐름을 브라우저에서 빠르게 확인할 수 있어 개발 검증의 대기 시간과 반복 조작을 줄였습니다.',
          en: 'Reduced waiting and repeated interactions by making app-dependent flows quickly verifiable from the browser without the app.',
        },
        {
          ko: 'Admin 미지원 단일 API 보정 작업을 일회성 스크립트가 아니라 반복 가능한 내부 도구 절차로 다룰 수 있게 했습니다.',
          en: 'Turned targeted single-API corrections outside the operations console from one-off scripts into a repeatable internal workflow.',
        },
        {
          ko: '병목이 보이면 작은 도구로 만들어 공유하는 작업 방식을 실제 앱 개발/운영 맥락에서 보여주는 사례가 됐습니다.',
          en: 'Became a concrete example of spotting bottlenecks and sharing small tools that improve real app development and operations workflows.',
        },
      ],
      note: {
        ko: '앱 기능 자체가 아니라 앱 개발과 운영 대응을 빠르게 만드는 도구성 프로젝트입니다. 병목을 발견하고 작은 내부 도구로 구체화하는 일하는 방식을 보여주기에 좋습니다.',
        en: 'A tooling project for speeding up app development and operations response rather than an app feature itself. It is useful for showing a working style of spotting bottlenecks and turning them into small internal tools.',
      },
      tech: ['TypeScript', 'Chrome Extension', 'API Replay', 'WebView Debugging'],
      diagrams: [
        {
          title: {
            ko: '앱 검증 병목에서 운영 보정 replay까지',
            en: 'From app-validation bottlenecks to ops-correction replay',
          },
          description: {
            ko:
              '앱 연결 없이 앱 의존 흐름을 재현하고, 캡처한 API 요청을 row 기반 replay로 바꿔 개발 QA와 Admin 미지원 운영 보정을 같은 도구 구조로 다루는 흐름입니다.',
            en:
              'Shows how the extension recreates app-dependent flows without connecting a mobile app, then converts captured API requests into row-based replay for development QA and targeted operational corrections.',
          },
          code: voltupAppExtensionDiagram,
        },
      ],
    },
    {
      slug: 'roaming-reliability',
      title: {
        ko: '로밍 서비스 안정성: 상태 재동기화와 배치 운영 고도화',
        en: 'Roaming Reliability: State Resync and Batch Operations',
      },
      period: {
        ko: '2026.02 - 현재',
        en: 'Feb 2026 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: '환경부 로밍 상태 재설계, 카카오T 파트너 로밍 장시간 배치 안정화',
        en: 'Public roaming state redesign and long-running Kakao T partner-roaming batch hardening',
      },
      summary: {
        ko:
          '기후에너지환경부 공공 로밍의 카드 상태 갱신 기준을 결제 미수 이벤트 중심으로 재설계하고 공공 API 재처리·월간 전체 재동기화로 장기 drift를 복구했습니다. 카카오T 파트너 로밍에서는 실행 작업보다 Redis가 먼저 종료되는 순서를 교정하고, 60~75분 충전기 동기화 잡을 경합 없이 상주형으로 전환할 기반을 구성했습니다.',
        en:
          'Redesigned public-roaming card-state updates around unpaid-balance events and added public-API retries plus a monthly full resync to correct long-term drift. For Kakao T partner roaming, corrected shutdown ordering so Redis remains available during active work and prepared a non-overlapping in-process scheduler for charger-sync jobs that run for 60–75 minutes.',
      },
      challenge: {
        ko:
          '공공 로밍 연계 데이터는 외부 시스템의 상태와 계속 맞아야 하지만, 온라인 이벤트만으로는 누락이나 일시 장애 뒤의 불일치를 자연스럽게 회복하기 어려웠습니다. 회원카드처럼 기준 데이터에 가까운 항목과 충전기 상태처럼 일부 누락을 감내할 수 있는 항목도 같은 우선순위로 처리하면 재처리 비용이 커질 수 있었습니다.',
        en:
          'Public roaming data needs to stay aligned with the external system, but online events alone cannot reliably recover after missed events or transient failures. Treating baseline-like member-card data and more tolerably lossy charger-status data with the same priority could also waste retry capacity.',
      },
      actions: [
        localized("회원카드 재동기화를 제휴 충전 사업자 전체로 확대하고 사업자별 진행 기록·재시도로 중단 후 재개 가능한 복구 흐름 구현", "Extended card-status reconciliation to partner charge-point operators, with per-operator checkpoints and retries so interrupted runs can resume"),
        localized("ID 목록을 쿼리 파라미터 1,000개 이상으로 보내던 조회 5건이 Spring Boot 4 한도에 걸려 운영 배포가 롤백되자, 본문으로 받는 조회 API를 짝으로 추가하고 계약 테스트로 고정해 당일 재배포했습니다.", "After a production rollout was rolled back because five lookups sent more than 1,000 IDs as query parameters, exceeding a Spring Boot 4 limit, added request-body search endpoints alongside them, locked them with contract tests, and redeployed the same day."),
        {
          ko: '카드 상태 업데이트 기준을 결제 응답 중심에서 결제 미수 이벤트 중심으로 바꾸고, 미수 발생 건에 대해서만 선별적으로 상태를 갱신하도록 정리했습니다.',
          en: 'Moved card-state updates from payment responses to unpaid-balance events, so state changes occur only when a failed payment requires correction.',
        },
        {
          ko: '로밍 카드 상태 처리 경로를 단순화하고 결제 상태 조회를 통합해 변환/조회 오버헤드를 줄였습니다.',
          en: 'Simplified the roaming card-state processing path and consolidated payment-state lookups to reduce transformation and lookup overhead.',
        },
        {
          ko: '공공 API 오류 재처리는 회원카드처럼 기준 데이터 성격이 강한 항목을 우선 처리하고, 충전기 상태처럼 누락 허용 가능한 항목은 후순위로 분리했습니다.',
          en: 'For public API retries, prioritized baseline-like member-card data and separated more tolerably lossy charger-status data into a lower-priority path.',
        },
        {
          ko: '환경부 회원카드 월 1회 전체 재동기화 스케줄러와 task seed를 추가해 온라인 이벤트가 놓친 차이를 주기적으로 복구할 수 있게 했습니다.',
          en: 'Added a monthly full-resync scheduler and task seed for public roaming member cards so differences missed by online events can be periodically restored.',
        },
        {
          ko: '카카오T 파트너 로밍 배치의 graceful shutdown이 활성 작업 완료를 기다린 뒤 Redis 연결을 닫도록 종료 순서를 교정했습니다.',
          en: 'Corrected Kakao T partner-roaming shutdown so active batch work completes before Redis connections close.',
        },
        {
          ko: '매시 실행보다 런타임이 긴 충전기 동기화 잡을 기존 CronJob과 경합 없이 전환할 수 있도록 기본 비활성 opt-in 스케줄러, fixed-delay 실행, 종료 가드를 구성했습니다.',
          en: 'Added a disabled-by-default opt-in scheduler, fixed-delay execution, and shutdown guards so charger-sync jobs that run longer than their hourly schedule can migrate without racing the existing CronJob.',
        },
      ],
      engineeringViews: [
        {
          ko: '상태 갱신 기준을 결제 응답에 묶어두면 정상 결제 흐름까지 로밍 상태 변경의 원인이 될 수 있어, 실제 보정이 필요한 미수 이벤트로 기준을 좁혔습니다.',
          en: 'Tying state updates to every payment response allowed normal payment flows to alter roaming state, so I narrowed the trigger to failed-payment events that actually require correction.',
        },
        {
          ko: '재처리는 “무조건 다시 시도”가 아니라 데이터 중요도에 따라 우선순위를 나누는 운영 설계로 봤습니다. 회원카드는 기준 데이터라 먼저 회복하고, 충전기 상태는 후순위로 두어 비용을 조절했습니다.',
          en: 'I treated retries as an operational design problem rather than “try everything again.” Member cards recover first because they are baseline data, while charger status is lower priority to control retry cost.',
        },
        {
          ko: '월간 전체 재동기화는 온라인 이벤트 처리의 보완재로 두었습니다. 이벤트 누락을 완전히 없애려 하기보다, 누락이 생겨도 장기 drift가 누적되지 않는 회복 경로를 만든 것입니다.',
          en: 'The monthly full resync complements online event handling. Instead of trying to eliminate every missed event, it creates a recovery path that prevents long-term drift from accumulating.',
        },
        {
          ko: '장시간 배치의 상주형 전환은 코드 머지만으로 활성화되지 않게 분리하고, 기존 CronJob 중단과 Deployment 활성화를 같은 배포에서 수행하도록 설계해 이중 스윕 위험을 통제했습니다.',
          en: 'Kept resident-mode migration disabled by code defaults and designed CronJob suspension plus Deployment activation as one deployment step, controlling duplicate-sweep risk.',
        },
      ],
      outcomes: [
        {
          ko: '카드 상태 업데이트 기준을 재설계해 불필요한 상태 변경 가능성을 줄이고 데이터 정확성을 높였습니다.',
          en: 'Reduced unnecessary state-change risk and improved data accuracy by redesigning the card-state update basis.',
        },
        {
          ko: '공공 API 오류 이후에도 중요 데이터가 우선 복구되는 재처리 경로를 운영 기준으로 만들었습니다.',
          en: 'Established an operational retry path where important data recovers first after public API errors.',
        },
        {
          ko: '월간 전체 재동기화로 이벤트 누락이나 일시 장애 이후에도 회원카드 기준 데이터가 외부 시스템과 다시 맞춰지는 안전망을 확보했습니다.',
          en: 'Added a monthly full-resync safety net so member-card baseline data realigns with the external system after missed events or transient failures.',
        },
      ],
      note: {
        ko: '외부 공공 시스템과 내부 상태를 장기적으로 맞추기 위해 온라인 이벤트, 재처리, 전체 재동기화를 함께 설계한 운영 안정화 프로젝트입니다.',
        en: 'An operational reliability project that combines online events, retries, and full resync to keep internal state aligned with an external public system over time.',
      },
      tech: ['Kotlin', 'Spring Boot', 'Spring Batch', 'GCP Pub/Sub', 'Scheduler'],
      diagrams: [
        {
          title: {
            ko: '공공 로밍 데이터의 이벤트 처리, 재처리, 월간 재동기화',
            en: 'Event handling, retries, and monthly resync for public roaming data',
          },
          description: {
            ko:
              '결제 미수 이벤트 기준 상태 갱신, 중요도별 공공 API 재처리, 월간 전체 재동기화를 함께 두어 외부 시스템과의 장기 drift를 줄이는 구조입니다.',
            en:
              'Shows how failed-payment updates, priority-based public API retries, and a monthly full resync work together to reduce long-term drift from the external system.',
          },
          code: roamingReliabilityDiagram,
        },
      ],
    },
    {
      slug: 'voltbot-agent-platform',
      title: {
        ko: 'Voltbot: 사내 업무 에이전트 플랫폼과 로그 분석 자동화',
        en: 'Voltbot: Internal Work-Agent Platform and Log Diagnosis Automation',
      },
      indexLabel: {
        ko: 'Voltbot (사내 AI 업무 에이전트 플랫폼)',
        en: 'Voltbot (Internal AI Work-Agent Platform)',
      },
      visual: 'voltbot-agent-platform',
      period: {
        ko: '2026.06 - 현재',
        en: 'Jun 2026 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: {
        ko: '채팅 기반 업무 에이전트 플랫폼, 개별 에이전트 자동 라우팅, 로그 진단 에이전트 설계·구현',
        en: 'Designed and implemented the chat-based work-agent platform, automatic specialist-agent routing, and log-diagnosis agent',
      },
      summary: {
        ko:
          'Voltbot은 사내 구성원이 코드 정책, BigQuery 데이터 조회, 법률 지원, 운영, 로그 진단 같은 전문 에이전트를 채팅으로 사용하는 업무 플랫폼입니다. 질문 의도와 권한에 맞는 에이전트를 자동 선택하고, 네이티브 function calling과 병렬 도구 실행으로 로그·데이터·코드 근거를 같은 컨텍스트에 축적하도록 구성했습니다. 평가 하네스로 기존 루프와 품질을 비교해 정합성과 비용 개선을 검증했습니다.',
        en:
          'Voltbot is an internal work platform where employees use specialist agents for code policy, BigQuery lookup, legal support, operations, and log diagnosis through chat. It routes by intent and permissions, then uses native function calling and parallel tools to accumulate log, data, and code evidence in shared context. An evaluation harness compared the new loop with the legacy path and verified groundedness and cost improvements.',
      },
      challenge: {
        ko:
          '고객 결제 실패나 충전 오류 문의가 들어오면 운영자가 에러 코드, 서비스 간 상관키, 정책상 정상 차단 여부를 직접 찾기 어려워 개발자에게 수동 분석을 요청해야 했습니다. 동시에 사내 AI 도구는 여러 에이전트를 같은 채팅 표면에서 권한별로 안전하게 제공해야 했고, 사용자가 코드 정책 조회, 로그 진단, 데이터 분석 중 무엇을 골라야 하는지 판단하는 비용도 줄여야 했습니다.',
        en:
          'When customer payment or charging failures arrived, operators could not easily inspect error codes, cross-service correlation keys, or whether a case was expected policy behavior without asking engineers for manual triage. The internal AI tool also needed to expose multiple agents safely through one chat surface and reduce the decision cost of choosing between code policy, log diagnosis, and data analysis.',
      },
      actions: [
        localized("운영 AI 답변의 수치·식별자를 도구 결과와 대조하고, 불일치 시 재작성·근거 미확인 표시로 연결하는 검증 단계 구현", "Added checks that compare numerical claims and identifiers in operational AI responses with tool results, triggering a rewrite or an explicit unverified-evidence notice when they disagree"),
        {
          ko: '`Voltbot Crew`를 사용자가 선택할 수 있는 하나의 진입점으로 두고, 내부에서는 `AgentRouter`가 자연어 요청, 대화 맥락, 에이전트 설명, 사용자 권한을 기준으로 로그 분석·데이터 분석·법률 지원·코드 정책 같은 전문 에이전트를 자동 배정하도록 설계·구현했습니다.',
          en: 'Designed and implemented `Voltbot Crew` as a single user-facing entry point, where `AgentRouter` automatically assigns a specialist such as log diagnosis, data analysis, legal support, or code policy based on the request, conversation context, agent descriptions, and user permissions.',
        },
        {
          ko: '공통 `Agent`/`Tool` 계약 위에서 `AgentRunner`, `AgentRouter`, `ToolHandler` 흐름을 연결해 세션, 컨텍스트, 권한, 쿼터, 중단 요청, Tool 호출/결과가 WebSocket으로 이어지도록 구성했습니다.',
          en: 'Connected `AgentRunner`, `AgentRouter`, and `ToolHandler` on top of the shared `Agent`/`Tool` contract so sessions, context, permissions, quotas, interruptions, tool calls, and tool results flow through WebSocket responses.',
        },
        {
          ko: '정규식 기반 텍스트 태그 도구 호출을 Gemini 네이티브 function calling으로 전환하고, 독립 도구는 병렬 실행하되 승인·질문 도구는 순차 처리하도록 에이전트 루프를 재설계했습니다.',
          en: 'Replaced regex-parsed text-tag calls with Gemini native function calling, redesigning the loop to run independent tools in parallel while keeping approval and user-question tools sequential.',
        },
        {
          ko: '`LogDiagnosisAgent`에는 고객/운영 모드와 traceId·user_id·order_number·시간대/제보 시그니처 pivot을 두고, 가설→흔적 정의→조회→판정 루프로 첫 결론 고착과 미검증 단정을 방지했습니다.',
          en: 'Added customer/operations modes plus pivots across traceId, user_id, order_number, time windows, and report signatures, enforcing a hypothesis→trace→query→verdict loop to prevent anchoring and unverified conclusions.',
        },
        {
          ko: '`searchUserLogs` 도구를 통해 GCP 운영 로그를 `services`, `severity`, `excludeIstio`, `range/from/to`, `pageToken`, raw LQL 조합으로 조회하고, 결과가 비거나 모호하면 범위 확대와 query 보강을 반복하도록 만들었습니다.',
          en: 'Implemented `searchUserLogs` for GCP production logs using `services`, `severity`, `excludeIstio`, `range/from/to`, `pageToken`, and raw LQL, with retries for widening ranges or strengthening queries.',
        },
        {
          ko: '로그 분석 가이드 업로드/조회/수정 화면과 `listLogDiagnosisGuides`, `readLogDiagnosisGuide` 도구를 연결해 운영 지식이 에이전트 런타임에 직접 참조되도록 했습니다.',
          en: 'Connected guide upload/search/edit screens with `listLogDiagnosisGuides` and `readLogDiagnosisGuide`, so operational knowledge can be consulted directly at runtime.',
        },
        {
          ko: '코드 정책 에이전트가 정상 조건·상태 전이·에러 코드를, BigQuery 조회 에이전트가 집계·이력·패턴 정보를, 로그 진단 에이전트가 실제 실행 로그를 같은 컨텍스트에 남기도록 구성했습니다. 이후 다음 에이전트는 앞선 결과를 이어받아 서비스·시간 범위·상관키를 좁히고 1차 원인을 분류할 수 있게 했습니다.',
          en: 'Designed the code-policy agent to add expected conditions, state transitions, and error codes; the BigQuery agent to add aggregate, history, and pattern evidence; and the log-diagnosis agent to add runtime logs into the same context. The next agent can then continue from prior evidence to narrow services, time ranges, and correlation keys before classifying a first-pass cause.',
        },
        {
          ko: 'traceId, user_id, order_number를 상황에 맞게 갈아타는 상관키 pivot 규칙과, 2개 이상 서비스가 얽히면 Mermaid sequenceDiagram으로 연계 플로우를 표현하는 답변 기준을 추가했습니다.',
          en: 'Added correlation-key pivot rules across traceId, user_id, and order_number, plus answer rules that render a Mermaid sequence diagram when a case spans multiple services.',
        },
        {
          ko: '로그 인용과 진단문에는 자연인 식별 정보를 마스킹하되 user_id, order_number, traceId 같은 시스템 식별자는 추적 가능하도록 남기는 개인정보 표시 정책을 정리했습니다.',
          en: 'Defined a display policy that masks natural-person identifiers in quoted logs and diagnosis text while keeping system identifiers such as user_id, order_number, and traceId traceable.',
        },
      ],
      engineeringViews: [
        {
          ko: 'Agent Router는 단순 메뉴 선택 기능이 아니라, 사내 사용자가 “무엇을 물어봐야 하는지”보다 “어떤 문제를 해결하고 싶은지”만 말해도 맞는 업무 에이전트로 보내주는 진입점으로 설계했습니다. 명확한 의도는 자동 라우팅하고, 애매한 경우에는 사용자가 직접 에이전트를 선택할 수 있게 했습니다.',
          en: 'The Agent Router was designed as more than a menu shortcut: it lets internal users describe the problem they want to solve instead of knowing which agent to choose. Clear intent is routed automatically, while ambiguous cases still allow explicit agent selection.',
        },
        {
          ko: '`Voltbot Crew`는 직접 답변하는 에이전트가 아니라 라우터 역할을 맡도록 분리했습니다. 실제 답변은 선택된 전문 에이전트가 담당하므로, 기존 도구 권한과 시스템 프롬프트 경계를 유지하면서 진입점만 단순화할 수 있었습니다.',
          en: '`Voltbot Crew` acts as a router rather than a direct answering agent. The selected specialist still owns the actual response, keeping existing tool permissions and system-prompt boundaries intact while simplifying the entry point.',
        },
        {
          ko: '이 프로젝트는 “답변을 잘하는 챗봇”보다 “업무 도구를 호출해 근거를 남기는 에이전트”가 중요했습니다. 그래서 최종 답변보다 먼저 Tool 실행 내역, 근거 로그, 가이드/코드 근거가 확인 가능한 형태로 남도록 설계했습니다.',
          en: 'The important part was not just a chatbot that answers well, but an agent that calls work tools and leaves evidence. Tool trails, evidence logs, and guide/code basis therefore remain visible before the final answer is trusted.',
        },
        {
          ko: '로그 분석은 한 키로 전체 흐름을 잇기 어렵기 때문에 traceId에만 의존하지 않고 user_id와 order_number 관점을 병행했습니다. `payment-service`, `order-service`, `mobile-gateway`처럼 여러 서비스 경계나 비동기 worker에서 trace가 끊겨도 다른 상관키로 인과 사슬을 이어갈 수 있게 한 점이 핵심입니다.',
          en: 'Log diagnosis cannot rely on a single key across the whole system, so I paired traceId with user_id and order_number views. The key point is keeping the causal chain traceable across generic services such as `payment-service`, `order-service`, and `mobile-gateway`, even when traces break at async worker boundaries.',
        },
        {
          ko: '여러 에이전트를 같은 채팅 표면에 올릴 때 권한, 개발 중 상태, 승인 대기, 사용량 같은 운영 상태를 제품 UI에 드러내야 한다고 봤습니다.',
          en: 'When multiple agents share one chat surface, operational states such as permissions, developing status, pending approval, and usage need to be part of the product UI.',
        },
        {
          ko: '운영 VoC 진단에서는 질문에 따라 코드 정책, 로그, BigQuery 조회 중 필요한 에이전트를 고르고, 각 에이전트의 결과를 같은 컨텍스트에서 비교해 정책상 정상 차단인지 외부 API/PG 오류인지 내부 상태 불일치인지 구분하도록 구성했습니다.',
          en: 'For customer-issue diagnosis, the system selects the relevant code-policy, log, and BigQuery agents, then compares their evidence in shared context to distinguish expected policy blocks, external API or payment-gateway failures, and internal state mismatches.',
        },
      ],
      outcomes: [
        localized("직접 조회해 확인한 8문항으로 결론 검증 기능을 평가해 정답이 유지됨을 확인하고, 마스킹 우회·신뢰도 오탐·토큰 증가를 발견해 개선", "Checked the assistant’s conclusions against verified answers to eight questions. All eight stayed correct, and the review uncovered masking and confidence-label issues."),
        {
          ko: '9개 평가 케이스를 3회씩 실행한 비교에서 기존 루프와 답변 품질은 통계적으로 동등하게 유지하면서 정합성 평균 87.7%→100%, 토큰·비용 46% 절감, 실행 시간 10% 단축을 확인했습니다.',
          en: 'Across 9 evaluation cases run 3 times each, preserved statistically equivalent answer quality while improving average groundedness from 87.7% to 100%, cutting model call costs by 46%, and reducing runtime by 10%.',
        },
        {
          ko: '사용자가 에이전트 종류를 미리 알지 못해도 질문 내용만으로 적절한 업무 에이전트에 진입할 수 있게 만들어, 사내 AI 도구의 첫 사용 장벽을 낮췄습니다.',
          en: 'Lowered the entry barrier for the internal AI tool by letting users reach the right work agent from the question itself, even when they do not know the available agent types in advance.',
        },
        {
          ko: '운영/CS가 고객 결제 실패, 서비스 에러, 특정 기간의 장애 패턴을 채팅으로 질의하고, 로그 근거와 권장 조치를 함께 받을 수 있는 업무 흐름을 만들었습니다.',
          en: 'Created a workflow where operations and CS can ask about customer payment failures, service errors, or incident patterns in chat and receive evidence logs plus recommended actions.',
        },
        {
          ko: 'Cloud Logging, 사내 가이드, GitHub 코드 검색을 오가던 수동 진단 절차를 에이전트 Tool 흐름으로 묶어 개발자 의존적인 반복 트리아지 비용을 줄일 수 있는 기반을 만들었습니다.',
          en: 'Turned manual triage across Cloud Logging, internal guides, and GitHub code search into an agent tool flow, creating a foundation for reducing repeated developer-dependent diagnosis work.',
        },
        {
          ko: '코드 정책, 데이터 분석, 법률, 운영, 로그 분석처럼 성격이 다른 사내 에이전트를 권한에 따라 같은 채팅 UI에서 사용할 수 있는 멀티 에이전트 플랫폼 형태로 정리했습니다.',
          en: 'Organized specialized agents such as code policy, data analysis, legal, operations, and log diagnosis into a permission-aware multi-agent platform.',
        },
        {
          ko: '팀 에이전트 프로토타입에서 최종 `AUTO_ROUTING` 구조까지 검증하며, 다중 에이전트 협업 경험을 Voltbot이라는 하나의 업무 플랫폼 안에 맞는 형태로 정리했습니다.',
          en: 'Validated the path from a team-agent prototype to the final `AUTO_ROUTING` model and shaped multi-agent collaboration into a product fit for the single Voltbot work platform.',
        },
      ],
      note: {
        ko: '하나의 Voltbot 서비스 안에서 제가 맡은 기여를 개별 에이전트 자동 라우팅과 컨텍스트 공유 기반 운영 진단 흐름으로 묶어 보여주는 프로젝트입니다. 사내 반복 업무를 AI로 대체했다기보다, 개발자 의존 트리아지 흐름을 권한·근거·가이드·코드/데이터 탐색이 있는 제품형 업무 도구로 바꾼 사례입니다.',
        en: 'This project groups my contributions inside the single Voltbot service: automatic specialist-agent routing and shared-context operations diagnosis. It is less about replacing internal work with AI and more about turning developer-dependent triage into a productized work tool with permissions, evidence, guides, and code/data exploration.',
      },
      tech: ['Kotlin', 'Spring Boot', 'React', 'TypeScript', 'WebSocket', 'GCP Cloud Logging', 'LLM', 'GitHub API', 'Google OAuth', 'MySQL', 'Multi-Agent'],
      diagrams: [
        {
          title: {
            ko: '개별 에이전트 자동 라우팅: 질문별 에이전트 선택과 컨텍스트 공유',
            en: 'Automatic specialist-agent routing: question-based selection and shared context',
          },
          description: {
            ko:
              '`Voltbot Crew`가 운영팀의 고객 상황을 받아 권한 있는 에이전트 중 필요한 작업을 고르고, 코드 정책·로그 조회·BigQuery 조회 결과를 같은 컨텍스트에 쌓아 다음 에이전트 판단과 1차 원인 분류까지 이어가는 구현 흐름입니다.',
            en:
              'Shows how `Voltbot Crew` receives customer context, selects the needed work among authorized agents, accumulates code-policy, log, and BigQuery findings into shared context, and continues through next-agent decisions and first-pass triage.',
          },
          code: voltbotCrewDiagram,
        },
        {
          title: {
            ko: '멀티 에이전트를 채팅으로 사용하는 Voltbot 플랫폼 구조',
            en: 'Voltbot platform structure for chat-based multi-agent work',
          },
          description: {
            ko:
              '사용자가 채팅으로 요청하면 권한과 에이전트 설정을 확인하고, AgentRunner와 ToolHandler가 로그·가이드·코드 도구를 실행한 뒤 WebSocket으로 실행 내역과 최종 답변을 돌려주는 구조입니다.',
            en:
              'Shows how a chat request passes through permissions and agent selection, then AgentRunner and ToolHandler execute log, guide, and code tools before streaming tool trails and the final answer over WebSocket.',
          },
          code: voltbotAgentPlatformDiagram,
        },
        {
          title: {
            ko: '에이전트 실행 루프: 라우팅, Tool 호출, 재판단',
            en: 'Agent execution loop: routing, tool calls, and next-action decisions',
          },
          description: {
            ko:
              '채팅 요청이 들어온 뒤 AgentRouter가 전문 에이전트를 정하고, AgentRunner가 LLM의 다음 행동을 판단하며, ToolHandler 실행 결과를 다시 컨텍스트에 넣어 최종 답변까지 반복하는 루프입니다.',
            en:
              'Shows the runtime loop where AgentRouter chooses a specialist, AgentRunner lets the LLM decide the next action, and ToolHandler results are appended back into context until the final answer is ready.',
          },
          code: voltbotAgentLoopDiagram,
        },
        {
          title: {
            ko: '로그 분석 에이전트: 로그, 가이드, 코드 근거를 묶는 진단 흐름',
            en: 'Log diagnosis agent: joining logs, guides, and code evidence',
          },
          description: {
            ko:
              '고객 모드와 운영 모드를 나누고, traceId/user_id/order_number 상관키를 갈아타며 로그를 재조회한 뒤, 가이드와 코드 근거를 결합해 진단과 권장 조치를 만드는 흐름입니다.',
            en:
              'Splits customer and operations modes, pivots across traceId/user_id/order_number, then combines logs with guide and code evidence to produce diagnosis and recommended actions.',
          },
          code: voltbotLogDiagnosisDiagram,
        },
      ],
    },
    {
      slug: 'devops-automation',
      visual: 'voltup-workflow-preview',
      title: {
        ko: 'AI 코드 리뷰 도구와 CI/CD 자동화',
        en: 'AI Code Review and CI/CD Automation',
      },
      indexLabel: {
        ko: '코드 리뷰 시연 · CI/CD',
        en: 'Review demo · CI/CD',
      },
      period: {
        ko: '2024.10 - 현재',
        en: 'Oct 2024 - Present',
      },
      company: {
        ko: 'LG유플러스 볼트업',
        en: 'LG Uplus VoltUp',
      },
      roleLabel: localized('팀 공용 리뷰 도구와 CI/CD 운영 절차 설계·개발', 'Shared review tooling and CI/CD automation'),
      summary: localized(
        '팀이 쓰는 CI에서 코드 리뷰, 변경 요약, 배포 전 확인 절차를 자동화했습니다. 로컬 리뷰 도구에서는 개발자가 변경 코드와 기존 논의를 함께 보며 AI가 제안한 의견을 검토하고 게시할 수 있습니다.',
        'I automated first-pass code reviews, change summaries and pre-deployment checks in shared CI. I also built a local tool where reviewers can compare AI suggestions with the code and prior discussion before publishing.',
      ),
      challenge: localized(
        '여러 저장소에 걸친 변경을 검토할 때는 코드와 기존 피드백을 오가며 이미 반영한 의견을 가려내야 했습니다. AI가 검토하는 동안 사람이 고친 초안과 메모도 보존해야 했습니다.',
        'Reviewers working across repositories needed to check which comments the author had already addressed. Any edits made to drafts and notes while an AI review was running also needed to survive.',
      ),
      actions: [
        localized("호환성 사전 조사와 단계별 배포로 충전·인증·회원·외부 게이트웨이·링크 서비스의 Spring Boot 4 운영 전환을 수행하고, 충전 서버의 JSON 계약 6,965건을 전환 전후 동일하게 유지", "Assessed compatibility and migrated charging, authentication, user, external gateway, and link services to Spring Boot 4 in stages. Verified that the charger server produced the same JSON output for all 6,965 reference cases."),
        localized("취약점 검사와 제한된 버전 수정 PR 생성을 공용 CI로 표준화하고, 재검사·컴파일 검증을 자동 수정의 필수 단계로 구성", "Standardized dependency scanning and narrowly scoped version-update pull requests in shared CI, requiring rescanning and compilation before generating a fix"),
        localized("반복되던 의존성 다운로드 실패 대응을 빌드 이미지 8종의 공통 설정으로 옮겨 서비스별 미러 설정 변경 제거", "Centralized dependency-repository selection in eight build images, removing the need for service-specific mirror configuration when downloads fail"),
        localized('로컬 리뷰 화면과 MCP 서버가 같은 메모와 초안을 읽도록 연결했습니다. Claude Code와 Codex에서 과제별 PR을 검토하고, 근거가 있는 의견을 골라 미리 본 뒤 GitHub에 게시할 수 있습니다.', 'I connected a local review interface and a Model Context Protocol (MCP) server to the same drafts and notes. Reviewers can use Claude Code or Codex to check related pull requests, preview comments and publish selected feedback to GitHub.'),
        localized('운영 점검과 장애 분석 등 44개 업무 절차를 팀 저장소로 옮겼습니다. 변경 시 PR을 자동으로 생성하고 팀원이 필요한 절차만 골라 설치하고 갱신할 수 있게 했습니다.', 'I packaged 44 workflows for tasks such as operational checks and incident analysis. Changes open pull requests automatically, and teammates can install and update only the workflows they need.'),
        localized('사람이 평가한 리뷰 결과를 공용 규칙에 반영하고 대규모 PR을 나눠 검토하도록 했습니다. 확인 시험을 세 번 연속 실행한 결과 매번 12건 중 오탐은 0건이었습니다.', 'I used human judgments to refine review rules and split large changes into smaller reviews. Three consecutive validation runs each produced zero false positives across 12 cases.'),
        {
          ko: 'LiteLLM 프록시와 LLM 기본 모델 단일 정본을 여러 MSA 저장소에 적용하고, 코드 리뷰·PR 본문 생성·보안성 검토 기안·Slack 알림을 공용 workflow에서 재사용하도록 표준화했습니다.',
          en: 'Rolled out a LiteLLM proxy and centrally managed model defaults across microservice repositories, standardizing code review, PR-description generation, security-review drafts, and Slack notifications as reusable workflows.',
        },
        {
          ko: '조직 공통 workflow 허브에 `/voltup-review` 댓글 트리거형 GitHub Actions reusable workflow를 만들고, LLM과 저장소별 `project-context`, `review-template`, `docs`를 연계해 PR diff를 repo 문맥에 맞춰 자동 코드/보안 리뷰하도록 구성했습니다.',
          en: 'Built a reusable GitHub Actions workflow in a shared workflow hub triggered by `/voltup-review`, connecting an LLM with per-repo `project-context`, `review-template`, and docs so PR diffs are automatically reviewed against repository-specific context.',
        },
        {
          ko: '`/voltup-review -t security`는 Find, 컨텍스트 확장, Refute 흐름의 보안 에이전트 루프로 구성해 diff 밖 인증/호출/설정 문맥까지 확인하고 오탐을 줄이도록 설계했습니다.',
          en: 'Designed `/voltup-review -t security` as a security-agent loop with Find, context expansion, and Refute stages, so it can inspect authentication, caller, and configuration context outside the diff and reduce false positives.',
        },
        {
          ko: '`/voltup-pr`은 커밋 로그, 변경 파일, diff를 근거로 PR 본문을 자동 생성/갱신하고, `voltup-pr` 마커 블록만 교체해 수기 본문을 보존하도록 만들었습니다. `pr-changes-detector`는 PR open/push 시 Flyway, 컨트롤러, 엔티티, 권한 변경을 요약 댓글로 upsert하도록 정리했습니다.',
          en: 'Built `/voltup-pr` to generate and update PR descriptions from commit logs, changed files, and diffs while replacing only the `voltup-pr` marker block to preserve manual content. `pr-changes-detector` upserts PR change summaries for Flyway, controller, entity, and authorization changes on PR open/push.',
        },
        {
          ko: '운영 반영 PR에서만 의존성 취약점을 검사하고, 영업일마다 운영 브랜치를 점검해 버전 숫자만 올리는 핫픽스 PR을 자동으로 만드는 공용 스캔 모듈을 만들었습니다. 프레임워크 전환이 필요한 취약점은 레포별 추적 이슈로 분리했습니다.',
          en: 'Built a shared dependency-vulnerability scanner that runs only on production-promotion PRs and, every business day, opens version-bump-only hotfix PRs for production branches, routing framework-level upgrades to per-repository tracking issues.',
        },
        {
          ko: 'MSA 저장소에는 `.agent/workflows`, `.github/skills`, `.github/prompts`, `copilot-instructions.md`를 배치해 각 서비스의 작업 컨벤션, API 우선 개발 흐름, 보안 규칙, 반복 운영 작업 형상을 여러 생성형 LLM 도구에서 공유 가능한 repo-local context로 만들었습니다.',
          en: 'Added `.agent/workflows`, `.github/skills`, `.github/prompts`, and `copilot-instructions.md` to microservice repositories, giving generative AI tools reusable, repository-specific context for service conventions, API-first development, security rules, and recurring operational tasks.',
        },
        {
          ko: '루트 `build.gradle.kts`에는 base yaml의 placeholder를 Vault에서 치환해 local config yaml을 생성하는 로직을 넣고, 서비스별 Vault path와 shared dev path를 순차 조회하도록 만들었습니다. Vault CLI 로그인 확인, 비대화형 환경 대응, `gcloud` 계정 기반 DB 사용자명 치환까지 포함해 새 키가 추가돼도 개발자별 local 환경이 자동으로 같은 기준을 유지하도록 했습니다.',
          en: 'Added root `build.gradle.kts` logic that replaces base-yaml placeholders from Vault and generates a local config yaml, checking both service-specific Vault paths and shared dev paths. It also verifies Vault CLI login, handles non-interactive environments, and fills the DB user from the current `gcloud` account so local environments stay automatically aligned across developers even when new keys are added.',
        },
        {
          ko: '앱 도메인 저장소에는 인증서와 앱 설정 필드를 Base64 인코딩해 Vault에 반영하는 민감 인증서 갱신 태스크를 만들어, 민감 파일을 저장소나 메신저로 공유하지 않고도 필요한 개발자가 스스로 갱신할 수 있게 했습니다.',
          en: 'Added a sensitive-certificate refresh task in an app-domain repository that Base64-encodes certificates and app-config fields into Vault, so developers can refresh sensitive assets themselves without sharing files through the repo or chat.',
        },
        {
          ko: '운영자 도구 내부 연동 API가 늘어나는 상황에서 공통 내부 API 클라이언트 패턴과 호출 주체 식별 헤더 규약을 문서화하고 적용해 신뢰 경계를 일관되게 관리했습니다.',
          en: 'Documented and applied a shared internal API client pattern plus a caller-identity header convention so growing operator-tool integrations keep a consistent trust boundary.',
        },
        {
          ko: 'billing·feapp·messaging·roaming 4개 Pub/Sub 컨슈머가 SIGTERM을 받으면 신규 구독을 중지하고 in-flight 작업을 마친 뒤 미처리 메시지는 재배송되도록 graceful shutdown을 표준화하고, 애플리케이션 대기 시간과 Kubernetes 종료 예산을 정렬했습니다.',
          en: 'Standardized graceful shutdown across billing, feapp, messaging, and roaming Pub/Sub consumers: stop intake on SIGTERM, drain in-flight work, redeliver unfinished messages, and align application timing with Kubernetes termination budgets.',
        },
        {
          ko: '배포는 공통 Jenkins shared library 위에서 서비스별 `Jenkinsfile`이 job name으로 API/BATCH/CONSUMER/APP target을 분기하고, Docker build/push 후 ArgoCD 배포로 이어지도록 통일했습니다. Android 앱은 cache, track 선택, 알림까지 같은 패턴으로 자동화했습니다.',
          en: 'Standardized delivery on top of a shared Jenkins library so each service `Jenkinsfile` routes API/BATCH/CONSUMER/APP targets by job name and continues into Docker build/push plus ArgoCD deploy. The Android app pipeline follows the same pattern with cache restore/save, release track selection, and notifications.',
        },
        {
          ko: 'Android 앱 배포에서 오래 보관되는 인증 키 의존을 줄이고, 배포 로그·Slack 알림·토큰 노출 방지를 보강해 릴리즈 흐름을 안정화했습니다.',
          en: 'Reduced long-lived key dependency in Android delivery and improved release stability with clearer logs, Slack notifications, and token-exposure guards.',
        },
        {
          ko: 'iOS 배포가 커밋 문구나 외부 의존 문제 때문에 불필요하게 멈추지 않도록 배포 조건과 인증 흐름을 보강했습니다.',
          en: 'Hardened iOS delivery conditions and authentication flow so releases are not unnecessarily blocked by commit text or external dependency failures.',
        },
      ],
      engineeringViews: [
        {
          ko: '검토 도중 변경된 메모와 초안은 AI 결과로 덮어쓰지 않습니다. 새 의견은 검토자가 직접 선택한 경우에만 게시합니다.',
          en: 'Results never overwrite notes or drafts edited during a review. Only feedback explicitly selected by the reviewer is published.',
        },
        {
          ko: '로컬 환경 셋업은 “누가 비밀값을 전달하느냐”보다 “Vault와 local 환경을 직접 동기화해 인증된 개발자가 같은 기준의 설정을 자동으로 받게 하자”는 방향으로 풀었습니다. 공개 저장이나 수동 배포 대신 Vault CLI 인증을 전제로 yaml 생성과 인증서 갱신을 자동화해, 키가 늘어나도 개발자 간 동기화가 흐트러지지 않도록 만들었습니다.',
          en: 'Approached local setup as “sync Vault directly into local environments so authenticated developers receive the same baseline automatically” rather than “who hands secrets out.” By automating yaml generation and certificate refresh behind Vault CLI authentication, the workflow keeps developer environments aligned even as new keys are added.',
        },
        {
          ko: '배포 파이프라인은 서비스별로 완전히 다르게 두지 않고 job name 기반 target 분기와 shared library 위로 수렴시켜, 운영 절차를 공통화하면서도 앱/백엔드 차이는 target 수준에서만 드러나게 했습니다.',
          en: 'Converged delivery onto a shared-library model with job-name-based target routing so operational steps stay standardized while app/backend differences appear only at the target layer.',
        },
        {
          ko: '모바일 배포 인증은 오래 보관되는 키 의존을 줄이는 방향으로 정리했고, 배포 실패 원인은 Slack 메시지와 로그에서 바로 추적할 수 있게 했습니다.',
          en: 'Reduced long-lived key dependency in mobile delivery authentication and made deployment failures easier to trace from Slack messages and logs.',
        },
        {
          ko: '반복 작업이 팀 운영 리스크가 된다고 느낀 지점에서는 문서만 남기지 않고 직접 Gradle 태스크, workflow, Jenkins 파이프라인으로 만들어 팀이 바로 쓸 수 있게 바꿨습니다.',
          en: 'When repetitive work started becoming an operational risk, I did not stop at documentation alone; I turned it into Gradle tasks, reusable workflows, and Jenkins pipelines the team could use immediately.',
        },
      ],
      outcomes: [
        {
          ko: '정상 노드 드레인과 롤링 배포 중 신규 메시지 수신·처리 중 작업 유실 창을 제거하고 4개 서비스가 재사용하는 종료 규약을 확립했습니다.',
          en: 'Removed the intake and in-flight loss window during normal node drains and rolling deployments, establishing a reusable shutdown contract across four services.',
        },
        {
          ko: '팀 공용 저장소에 로컬 리뷰 도구와 MCP 서버의 설치·배포 절차를 추가했습니다. 예시 PR로 검토부터 게시까지 실습할 수 있는 가이드도 작성했습니다.',
          en: 'I added installation and release instructions for the local tool and MCP server to the team repository, along with a walkthrough using a sample pull request.',
        },
        {
          ko: '민감한 환경값을 저장소에 두지 않으면서도 Vault와 local 환경을 바로 동기화해, 키가 추가될 때도 개발자 간 설정 sync가 자동으로 유지되도록 만들었습니다.',
          en: 'Kept sensitive values out of the repository while syncing Vault directly into local environments, so developer configs stay aligned automatically even as new keys are introduced.',
        },
        {
          ko: 'Jenkins shared library와 ArgoCD 중심 배포 패턴으로 서비스/앱 배포 절차를 단순화하고 수작업 분기를 줄였습니다.',
          en: 'Simplified service and app delivery with Jenkins shared-library plus ArgoCD deployment patterns, reducing manual branching in release operations.',
        },
        {
          ko: 'Admin internal API와 모바일 배포 인증 방식을 표준화해 운영자 도구 확장과 앱 릴리즈에서 반복되는 보안/운영 리스크를 줄였습니다.',
          en: 'Standardized internal operations-console APIs and mobile delivery authentication, reducing recurring security and operational risks as internal tools and app-release workflows expanded.',
        },
      ],
      note: localized('로컬 리뷰 도구 테스트 98건과 공용 리뷰 엔진 테스트 164건을 통과했습니다. 새 환경에서 설치와 재실행, 초안 저장, 메모 동기화까지 확인했습니다.', 'The local tool passed 98 tests and the shared review engine passed 164. I also verified a clean install, restart, draft persistence and note synchronization.'),
      tech: ['Vault CLI', 'Gradle Kotlin DSL', 'GitHub Actions', 'Jenkins', 'ArgoCD', 'Workload Identity', 'Firebase CLI', 'MCP', 'GitHub Copilot', 'Claude Code', 'Codex', 'gcloud CLI'],
      diagrams: [
        {
          title: {
            ko: 'Voltup Workflow: /voltup-review, /voltup-pr PR 자동화 루프',
            en: 'Voltup Workflow: /voltup-review and /voltup-pr PR automation loop',
          },
          description: {
            ko:
              'PR 댓글에서 시작된 `/voltup-review`와 `/voltup-pr`가 조직 공통 workflow를 호출하고, 저장소별 context와 변경 diff를 함께 읽어 인라인 리뷰, PR 본문, 변경사항 요약을 갱신하는 구조입니다.',
            en:
              'Shows how `/voltup-review` and `/voltup-pr` start from PR comments, invoke org-wide workflows, read repo-local context plus the PR diff, and update inline reviews, PR descriptions, and change summaries.',
          },
          code: voltupWorkflowReviewLoopDiagram,
        },
        {
          title: {
            ko: 'AI 리뷰, Vault-로컬 동기화, 배포 표준화',
            en: 'AI review, Vault-to-local sync, and deployment standardization',
          },
          description: {
            ko:
              '반복 작업을 발견한 뒤 AI 리뷰 workflow, Vault-local 동기화 기반 yaml 생성, Jenkins/ArgoCD 배포 표준화로 나눈 구조를 한 장에 정리했습니다.',
            en:
              'Summarizes how repeated work was turned into three tracks: AI review workflows, Vault-to-local sync based yaml generation, and Jenkins/ArgoCD deployment standardization.',
          },
          code: devopsAutomationDiagram,
        },
      ],
    },
    {
      slug: 'pricing-platform',
      title: {
        ko: '프라이싱 플랫폼: 상품 관리 시스템과 프로모션 서비스',
        en: 'Pricing Platform: Product Matching, Dynamic Pricing, Final Pricing, and Catalog Pipelines',
      },
      period: {
        ko: '2023.12 - 2024.09',
        en: 'Dec 2023 - Sep 2024',
      },
      company: {
        ko: '카카오스타일',
        en: 'Kakao Style',
      },
      roleLabel: {
        ko: 'PIM과 프로모션을 분리해 고객 노출 최적가 흐름 설계',
        en: 'Built four core pricing capabilities across PIM and Promotion services',
      },
      summary: {
        ko:
          '상품 관리 시스템(PIM)은 외·내부 상품 매칭, 다이나믹 프라이싱, 쇼핑 카탈로그 Engine Page를 담당하고 프로모션 서비스는 멤버십과 파이널 프라이싱을 담당하도록 경계를 나눠, 프로모션의 최종 혜택가와 외부 상품 값을 함께 비교해 고객에게 노출할 합리적 최적가를 계산하도록 정리한 프로젝트입니다.',
        en:
          'Built four core capabilities across the Product Information Management (PIM) and Promotion services: matching marketplace products to Zigzag’s catalog, dynamic pricing, the Final Pricing API, and Catalog Engine Page pipelines for Naver and YouTube Shopping. PIM combines promotion-adjusted prices with external market prices to select the best price shown to customers.',
      },
      challenge: {
        ko:
          '외부 상품 가격, 내부 최적화 점수, 멤버십·쿠폰 혜택처럼 가격 결정 요소가 여러 서비스에 흩어져 있던 상태에서, 운영 정책은 자주 바뀌고 고객에게는 일관된 합리적 최적가를 보여줘야 했기 때문에 PIM과 프로모션의 책임을 나누면서도 한 흐름으로 연결할 구조가 필요했습니다.',
        en:
          'External market prices, internal optimization signals, and membership or coupon benefits were spread across multiple services while pricing rules changed frequently. The platform needed clear ownership boundaries between PIM and Promotion while still producing one consistent customer-facing price.',
      },
      subsections: [
        {
          id: 'pricing-platform-product-matching',
          title: {
            ko: '내/외부 동일 상품 매칭',
            en: 'Matching Marketplace Products to Zigzag’s Catalog',
          },
          description: {
            ko: '이미지 유사도, same-shop exact match, winner score를 기반으로 비교 가능한 상품군을 안정적으로 만드는 상품 매칭 영역입니다.',
            en: 'Builds stable comparison groups from image similarity, exact matches within the same shop, and canonical-product scores.',
          },
        },
        {
          id: 'pricing-platform-dynamic-pricing',
          title: {
            ko: '다이나믹 프라이싱',
            en: 'Dynamic Pricing',
          },
          description: {
            ko: '외부 최저가와 내부 상품 데이터를 비교해 가격 우위·동등·미확인 상태를 점수화하고 가격 조정과 리포팅에 활용한 영역입니다.',
            en: 'Scores competitive position from external lowest-price data and internal catalog data, then feeds those signals into pricing adjustments and reporting.',
          },
        },
        {
          id: 'pricing-platform-final-pricing',
          title: {
            ko: '파이널 프라이싱 (각 서비스별 가격 계산 로직 통합 API)',
            en: 'Final Pricing API',
          },
          description: {
            ko: '멤버십·쿠폰·프로모션·배송비를 포함한 혜택가를 하나의 파이널 프라이싱 API로 표준화한 영역입니다.',
            en: 'Standardizes membership, coupon, promotion, and shipping adjustments behind one pricing contract.',
          },
        },
        {
          id: 'pricing-platform-shopping-catalog',
          title: {
            ko: '쇼핑 카탈로그 Engine Page 및 최저가 갱신 (네이버쇼핑 / 유튜브쇼핑)',
            en: 'Product Feed and Price Updates',
          },
          description: {
            ko: '변경 상품만 추려 Engine Page, 쇼핑 피드 CSV, 동기화 데이터셋을 빠르게 생성하는 쇼핑 연동 영역입니다.',
            en: 'Generates Engine Page outputs, shopping-feed CSVs, and synchronization datasets from changed products only for Naver and YouTube Shopping.',
          },
        },
      ],
      actions: [
        {
          ko: '상품 관리 시스템의 상품 매칭은 version cache 기준으로 `productId -> matchingId`를 조회하고, 같은 shop의 exact match와 winner score를 묶어 프라이싱 기준 상품군을 정리했습니다.',
          en: 'Used versioned matching caches in PIM to resolve `productId -> matchingId`, then combined exact same-shop matches with canonical-product scores to build stable comparison groups.',
        },
        {
          ko: '가격 최적화는 Athena 적용 대상을 읽어 내부/외부 상품을 다시 구성하고, `SUPERIOR / EQUAL = 100`, `UNKNOWN = 50` 규칙으로 price score를 upsert하는 배치 흐름을 운영했습니다.',
          en: 'Ran dynamic-pricing batches that loaded eligible products from Athena, rebuilt sets of comparable marketplace products, and updated price scores using rules such as `SUPERIOR / EQUAL = 100` and `UNKNOWN = 50`.',
        },
        {
          ko: '쇼핑 카탈로그 영역은 상품 업데이트·가격 업데이트 이벤트를 받아 변경 상품만 추려 Engine Page, 쇼핑 피드 CSV, 동기화 데이터셋을 생성하는 공통 경로로 운영했습니다.',
          en: 'Built a shared Catalog Engine Page pipeline that consumes product and price-update events, filters changed items, and generates Engine Page outputs, shopping-feed CSVs, and synchronization datasets.',
        },
        {
          ko: '프로모션 서비스에서는 멤버십 혜택 조건과 `product / item / order final price` API를 나누고, shipping fee는 `MappedBatchLoader`로 묶어 최종 혜택가를 조합했습니다.',
          en: 'Separated membership eligibility from `product / item / order` Final Pricing APIs, then composed shipping fees through `MappedBatchLoader` into the final customer price.',
        },
      ],
      engineeringViews: [
        {
          ko: '상품 관리 시스템은 외·내부 상품 매칭, 다이나믹 프라이싱, 쇼핑 카탈로그를 운영하고 프로모션 서비스는 멤버십과 파이널 프라이싱을 담당하도록 경계를 나눠, PIM이 프로모션의 최종 혜택가와 외부 상품 값을 함께 비교해 고객 노출 최적가를 결정하도록 했습니다.',
          en: 'Defined clear ownership boundaries: PIM handles matching marketplace products to Zigzag’s catalog, dynamic pricing, and catalog pipelines, while Promotion owns membership and Final Pricing. PIM then compares promotion-adjusted prices with external market prices to select the customer-facing price.',
        },
        {
          ko: '상품 매칭은 version cache와 same-shop exact match 기준을 사용해 비교 가능한 상품군을 먼저 안정화했고, winner score를 함께 노출해 운영 판단 근거도 남겼습니다.',
          en: 'Stabilized comparable product groups through versioned caches and exact same-shop matching, while exposing canonical-product scores for operational review.',
        },
        {
          ko: '전체 상품을 매번 다시 읽어 변경값을 보내던 흐름 대신, 상품 업데이트와 가격 업데이트 이벤트를 받아 변경 상품만 추려 Engine Page와 네이버 쇼핑이 읽는 CSV·동기화용 데이터셋을 만드는 공통 경로로 바꿔 CPS 2시간 갱신 기준을 맞추고, 같은 구조를 구글 Engine Page(유튜브 쇼핑)에도 빠르게 확장할 수 있게 했습니다.',
          en: 'Replaced full-catalog scans with an event-driven pipeline that processes only changed products and generates Engine Page outputs, the Naver Shopping feed CSV, and synchronization datasets. This met the two-hour CPS refresh interval and made the same pipeline reusable for Google Engine Page and YouTube Shopping.',
        },
        {
          ko: '파이널 프라이싱은 `product / item / order` 경계를 분리하고, 멤버십·쿠폰·프로모션·배송비를 한 응답 안에서 조합하면서도 shipping 조회 비용은 DataLoader로 제어했습니다.',
          en: 'Separated Final Pricing by `product / item / order` boundary and combined membership, coupons, promotions, and shipping in one response while controlling shipping-query cost through DataLoader.',
        },
      ],
      outcomes: [
        {
          ko: '상품 관리 시스템이 프로모션의 파이널 프라이싱 값과 외부 상품 값을 함께 받아 고객 노출 최적가를 계산하도록 구조를 정리했습니다.',
          en: 'Enabled PIM to compare Promotion Final Pricing results with external market prices and select the best price shown to customers.',
        },
        {
          ko: '전체 상품 갱신에 기대면 약 6시간이 걸리던 구조에서, 변경 상품만 이벤트 기반으로 반영하는 경로를 추가해 네이버 쇼핑용 CSV와 동기화 데이터셋을 1시간 이내에 생성할 수 있게 했습니다.',
          en: 'Replaced a roughly six-hour full-catalog refresh with an event-driven changed-product path that generates the Naver Shopping feed CSV and synchronization dataset within an hour.',
        },
        {
          ko: '네이버 쇼핑 기준으로 만든 Engine Page·최저가 갱신 구조를 공통화해 구글 Engine Page(유튜브 쇼핑)도 빠르게 반영할 수 있는 확장 기반을 마련했습니다.',
          en: 'Standardized the Engine Page and lowest-price update pipeline built for Naver Shopping so Google Engine Page and YouTube Shopping could reuse the same foundation.',
        },
        {
          ko: '상품, 아이템, 주문 단위의 파이널 프라이싱 응답을 표준화해 멤버십·쿠폰·프로모션 혜택가를 여러 지면과 운영 배치에서 같은 계약으로 재사용할 수 있게 했습니다.',
          en: 'Standardized Final Pricing responses across product, item, and order boundaries so customer-facing services and operational batches can reuse one contract for membership, coupon, and promotion-adjusted prices.',
        },
        {
          ko: '상품 관리 시스템 쪽 정책이 바뀌어도 그쪽 입력과 운영 로직만 조정하고, 프로모션 서비스의 사용자 응답 계약은 안정적으로 유지할 수 있게 했습니다.',
          en: 'Allowed pricing policies inside PIM to change without breaking the customer-facing response contract owned by Promotion.',
        },
      ],
      note: {
        ko: 'PIM이 외부 상품 값과 프로모션의 파이널 프라이싱 값을 함께 받아 고객에게 보여줄 합리적 최적가를 노출하도록 만든 서비스 경계를 설명하기 좋은 프로젝트입니다.',
        en: 'Demonstrates how product matching, dynamic pricing, Final Pricing, and catalog pipelines work together to produce a consistent customer-facing price.',
      },
      tech: ['Kotlin', 'Spring Boot', 'AWS Athena'],
      diagrams: [
        {
          title: {
            ko: '상품 관리 시스템에서 프로모션 서비스까지 이어지는 프라이싱 흐름',
            en: 'Pricing flow from the product-management system to the promotion service',
          },
          description: {
            ko:
              'PIM은 외·내부 상품 매칭, 다이나믹 프라이싱, 쇼핑 카탈로그를 담당하고 프로모션 서비스는 멤버십과 파이널 프라이싱을 담당한 뒤, PIM이 프로모션의 최종 혜택가와 외부 상품 값을 함께 비교해 고객 노출 최적가를 만드는 구조를 한 장으로 정리했습니다.',
            en:
              'Shows how PIM owns matching marketplace products to Zigzag’s catalog, dynamic pricing, and Catalog Engine Page pipelines while Promotion owns membership and Final Pricing, and how both services contribute to the customer-facing price.',
          },
          code: pricingPlatformDiagram,
        },
      ],
    },
    {
      slug: 'commit-map',
      externalUrl: 'https://map.dongholab.com/posts/2026-01-01-mie-nara-osaka/',
      githubUrl: 'https://github.com/gongdongho12/commit-map',
      title: {
        ko: 'Commit Map',
        en: 'Commit Map',
      },
      indexLabel: {
        ko: 'Commit Map (지도 기반 여행 계획 서비스)',
        en: 'Commit Map (Map-based travel planner)',
      },
      period: {
        ko: '운영 중',
        en: 'Ongoing',
      },
      company: {
        ko: '개인 프로젝트',
        en: 'Personal Project',
      },
      roleLabel: {
        ko: '자연어 여행 루트를 구조화된 지도 콘텐츠로 바꾸는 작성 플로우 설계',
        en: 'Designed an authoring flow that turns natural-language travel routes into structured map content',
      },
      summary: {
        ko:
          '개인 여행 계획을 지인과 공유하려고 만든 지도 기반 여행 계획 서비스입니다. 여행지와 이동 루트를 자연어로 적으면 AI 워크플로우가 일정 초안을 만들고, 이후 Markdown으로 직접 세부 동선을 고도화할 수 있게 구성했습니다.',
        en:
          'A map-based travel planning service built to share personal itineraries with friends. Natural-language destinations and routes are turned into a rough itinerary draft through an AI workflow, then refined manually in Markdown.',
      },
      challenge: {
        ko:
          '여행 계획은 메신저 대화, 지도 링크, 메모가 흩어지기 쉬워 공유와 수정이 번거롭고, 처음부터 장소 좌표와 일정 구조를 모두 수작업으로 넣는 것도 비용이 컸습니다.',
        en:
          'Travel plans tend to scatter across chat messages, map links, and notes, making them hard to share and revise, while manually structuring locations and coordinates from scratch also costs too much effort.',
      },
      actions: [
        {
          ko: 'Astro + React + Leaflet으로 여행 카드, 상세 지도, 타임라인을 결합한 정적 웹 서비스를 만들고, 장소 타입·순서·방문일 기준으로 동선을 시각화했습니다.',
          en: 'Built a static web service with Astro, React, and Leaflet that combines travel cards, detailed maps, and timelines, visualizing routes by place type, order, and visit date.',
        },
        {
          ko: '여행 포스트를 Markdown frontmatter와 location 스키마로 관리해, 일정·좌표·노트·링크를 구조화된 데이터로 다루고 추후 수동 수정이 쉬운 형태로 유지했습니다.',
          en: 'Managed trip posts through Markdown frontmatter and a location schema so dates, coordinates, notes, and links remain structured and easy to refine manually later.',
        },
        {
          ko: '프로젝트에 포함한 AI 워크플로우로 여행지와 이동 루트를 자연어로 입력하면 초안 포스트, 장소 후보, 기본 일정 구성을 빠르게 만들고, 이후 제가 직접 세부 계획과 콘텐츠를 고도화하는 플로우로 설계했습니다.',
          en: 'Added an AI workflow so natural-language destinations and routes can quickly produce a draft post, candidate places, and a starter itinerary, after which I refine the plan and content manually.',
        },
        {
          ko: 'GitHub Pages 기반 정적 배포로 운영해 여행 계획 링크를 바로 공유할 수 있게 하고, 특정 여행 포스트를 URL 단위로 바로 전달할 수 있게 구성했습니다.',
          en: 'Deployed it statically on GitHub Pages so travel plans can be shared instantly, with each trip post addressable by its own URL.',
        },
      ],
      engineeringViews: [
        {
          ko: 'AI는 완성본을 대신 쓰게 하기보다, 처음 루트를 잡아주는 초안 생성기로 두고 최종 계획의 진실은 Markdown 데이터에 남기도록 설계했습니다.',
          en: 'Treated AI not as the final planner but as a draft generator for the first route pass, while keeping the final plan data in Markdown.',
        },
        {
          ko: '여행 콘텐츠는 글만 있는 블로그보다 지도, 타임라인, 장소 데이터가 함께 보여야 공유 가치가 높다고 보고, 시각화와 데이터 구조를 한 흐름으로 묶었습니다.',
          en: 'Designed the content model and visualizations together so maps, timelines, and location data reinforce the itinerary instead of appearing as disconnected additions to a text-only post.',
        },
        {
          ko: '개인 프로젝트여도 운영 부담이 커지지 않도록 정적 배포와 콘텐츠 파일 기반 운영으로 유지비를 낮추고, 필요한 부분만 점진적으로 확장할 수 있게 했습니다.',
          en: 'Kept operating cost low with static deployment and file-based content so the personal project stays lightweight and can grow only where needed.',
        },
      ],
      outcomes: [
        {
          ko: '여행 계획을 메신저 조각 대신 링크 하나로 공유할 수 있는 개인 서비스로 운영하고 있습니다.',
          en: 'Operates as a personal service where itineraries can be shared through a single link instead of scattered messages.',
        },
        {
          ko: '여행지와 이동 루트만 적어도 AI 워크플로우가 초안 계획을 빠르게 만들어주고, 이후 직접 세부 동선을 고도화할 수 있는 작성 흐름을 만들었습니다.',
          en: 'Built an authoring flow where just listing destinations and routes is enough for the AI workflow to produce a starter plan that can later be refined in detail.',
        },
        {
          ko: '지도, 타임라인, 장소 메타데이터를 같은 콘텐츠 모델로 묶어, 여행 기록과 향후 여행 계획을 같은 방식으로 운영할 수 있게 했습니다.',
          en: 'Used the same data model for maps, timelines, and location details in past trips and future itineraries.',
        },
      ],
      note: {
        ko: '취미 프로젝트이지만, 자연어 입력 → 구조화된 초안 → 사람이 고도화하는 워크플로우를 실제 서비스 형태로 풀어본 사례입니다.',
        en: 'Although it started as a hobby project, it became a real product example of natural-language input flowing into a structured draft that a human refines further.',
      },
      tech: ['Astro', 'React', 'Leaflet', 'TypeScript', 'Markdown', 'GitHub Pages', 'Antigravity'],
      referenceImages: [
        {
          src: '/images/portfolio/commit-map-overview.png',
          href: 'https://map.dongholab.com/',
          title: {
            ko: '메인 화면: 세계 지도와 여행 계획 카드',
            en: 'Home screen: world map and trip cards',
          },
          caption: {
            ko: '국가 필터, 세계 지도, 여행 계획 카드가 한 화면에서 이어지는 구성을 참고 이미지로 정리했습니다.',
            en: 'A reference view showing the country filters, world map, and trip-planning cards in one continuous screen.',
          },
          alt: {
            ko: 'Commit Map 메인 화면 참고 이미지',
            en: 'Reference image of the Commit Map home screen',
          },
        },
      ],
    },
    {
      slug: 'membership-migration',
      title: {
        ko: '멤버십/마일리지 서비스 이관 및 고도화',
        en: 'Membership & Mileage Migration',
      },
      fullWidthImplementationAfterContext: true,
      period: {
        ko: '2023.04 - 2023.06',
        en: 'Apr 2023 - Jun 2023',
      },
      company: {
        ko: '카카오스타일',
        en: 'Kakao Style',
      },
      roleLabel: {
        ko: '레거시 API 응답 동등성 검증 기반 Spring Boot 무중단 이관',
        en: 'Verified matching API responses before migrating the legacy service to Spring Boot',
      },
      summary: {
        ko:
          '리텐션 강화를 위해 멤버십 등급 체계를 재설계하고, 레거시 Node.js 기반 멤버십 서비스를 Spring Boot로 1:1 DB 마이그레이션 및 무중단 이관했습니다. 특히 기존 멤버십 API에서 실제 request·response 셋을 수집해 테스트케이스를 만들고, 이를 Spring 로직에 직접 재주입해 응답 차이를 비교한 뒤 게이트웨이를 점진 전환하는 방식으로 오픈했으며, 월간 등급 산정도 Athena partition source 기반으로 다시 정리했습니다.',
        en:
          'Redesigned membership tiers for retention and migrated the legacy Node.js service to Spring Boot without downtime while preserving its database contract. I captured real request-and-response pairs as regression cases, replayed them through the Spring implementation, compared outputs, and gradually shifted traffic at the gateway. I also rebuilt monthly tier calculations around partitioned Athena data.',
      },
      challenge: {
        ko:
          '기존 Node.js 기반 서비스를 1:1 DB 마이그레이션으로 옮기면서도 실제 사용자 응답이 달라지지 않게 유지해야 했고, 월간 등급 산정 배치가 사용자 수와 월 수가 늘어날수록 더 넓은 범위를 재조회하는 구조가 되지 않도록 막아야 했습니다.',
        en:
          'The migration had to preserve the legacy database contract and user-facing responses while preventing monthly tier jobs from scanning an ever-growing history as users and months accumulated.',
      },
      actions: [
        {
          ko: '기존 멤버십 API에서 실제 request·response 셋을 수집하고, query·body·경계 케이스까지 테스트케이스로 정리한 뒤 Spring Boot 구현에 같은 입력을 직접 넣어 응답 차이를 비교했습니다.',
          en: 'Collected real request/response sets from the legacy membership API, organized them into test cases across query, body, and edge conditions, and replayed the same inputs through the Spring Boot implementation to compare output diffs.',
        },
        {
          ko: '멤버십 등급 산정 기간을 3개월에서 6개월로 확대했습니다.',
          en: 'Expanded the membership tier calculation period from 3 to 6 months.',
        },
        {
          ko: '응답 동등성 검증을 통과한 뒤 게이트웨이를 점진적으로 전환해, 사용자 응답을 깨지 않고 Spring Boot 서비스로 무중단 오픈했습니다.',
          en: 'After verifying that both APIs returned matching responses, gradually shifted gateway traffic to the Spring Boot service.',
        },
        {
          ko: 'Athena의 월별 결제 파티션을 기준일로 조회하고, continuation token으로 페이지 처리한 뒤 월간 결제 스냅샷으로 변환해 배치 입력으로 사용했습니다.',
          en: 'Queried a monthly payment partition in Athena by target date, paged results with a continuation token, and converted them into monthly payment snapshots as batch input.',
        },
        {
          ko: '최근 6개월 누적 확정금액으로 등급을 계산하고 결과를 batch upsert했으며, 조회는 최근 월 집합과 월별 RANGE PARTITION으로 필요한 범위만 다루도록 정리했습니다.',
          en: 'Calculated tiers from the six-month confirmed cumulative amount, batch-upserted the result, and bounded reads to the needed period with a recent-month set plus monthly range partitioning.',
        },
      ],
      engineeringViews: [
        {
          ko: '무중단 이관은 기능 추가보다 응답 동등성 확보를 먼저 두고, 실제 레거시 API request·response 셋을 테스트 자산으로 바꿔 Spring 구현에 반복 재주입하는 방식으로 검증했습니다.',
          en: 'Treated zero-downtime migration as a response-parity problem first, turning real legacy API request/response sets into reusable test assets that were repeatedly replayed against the Spring implementation.',
        },
        {
          ko: '월간 배치는 Athena partitioned source에서 필요한 `stamp_date`만 읽고, `queryExecutionId + nextToken`으로 잘게 나눠 가져오도록 구성해 대량 대상도 한 번에 메모리로 끌어오지 않게 했습니다.',
          en: 'Built the monthly batch to read only the required `stamp_date` from a partitioned Athena source and page through results with `queryExecutionId + nextToken`, avoiding a full in-memory load for large target sets.',
        },
        {
          ko: '월간 결제 스냅샷에 최근 6개월 확정금액과 이번 달 포함 누적값을 분리해 담고, 이를 등급 산정용 누적 컬럼으로 저장해 이후 조회 기준이 데이터 모델에 직접 남도록 했습니다.',
          en: 'Stored both six-month confirmed totals and current-month-inclusive totals in a monthly payment snapshot, then persisted them as cumulative fields for tier calculation so later reads could rely on the model directly.',
        },
        {
          ko: '배치 쓰기는 JDBC batch insert/update로 묶고, 조회 쪽은 최근 월 집합만 보게 하며 이력 데이터는 월별 RANGE PARTITION으로 관리해 데이터가 쌓여도 필요한 월만 다루게 했습니다.',
          en: 'Grouped writes into JDBC batch insert/update, limited reads to recent month sets, and managed history data with monthly range partitions so only the needed months are touched as data grows.',
        },
      ],
      outcomes: [
        {
          ko: '월별 결제 누적합과 월 단위 파티셔닝으로 DB 부하를 줄였습니다.',
          en: 'Reduced database load by using cumulative monthly payment totals and partitioning the data by month.',
        },
        {
          ko: '기존 API request·response 셋 기반 테스트케이스와 Spring 응답 비교를 통과한 뒤 게이트웨이를 점진 전환해 무중단 배포를 성공시켰습니다.',
          en: 'Achieved zero-downtime deployment by passing request/response-set-based parity tests between the legacy API and the Spring implementation, then gradually switching the gateway.',
        },
        {
          ko: 'Athena partitioned source, page reader, JDBC batch upsert, 최근 월 집합 조회를 조합해 대량 고객 데이터가 누적돼도 월별 등급 산정 성능을 안정적으로 유지했습니다.',
          en: 'Combined a partitioned Athena source, paged reader, JDBC batch upsert, and recent-month-scoped lookups to keep monthly tier-calculation performance stable as customer data accumulated.',
        },
      ],
        note: {
          ko: '실제 요청을 두 API에 재현해 응답이 일치하는지 확인한 뒤, 트래픽을 점진적으로 전환해 무중단으로 이관했습니다.',
          en: 'Replayed real requests against both APIs, verified matching responses, and shifted traffic gradually without downtime.',
        },
        tech: ['Kotlin', 'Spring Boot', 'Spring Batch', 'DGS Framework(GraphQL)', 'JPA', 'MySQL', 'Kafka', 'AWS Athena'],
        referenceLayout: 'split-with-context',
        referenceImages: [
          {
            src: '/images/portfolio/zigzag-membership.jpg',
            title: {
              ko: '지그재그 멤버십: 등급 혜택 노출 화면',
              en: 'Zigzag membership: tier-benefit screen',
            },
            caption: {
              ko: '확장된 멤버십 등급 체계와 등급별 혜택이 실제 사용자 화면에서 어떻게 노출되는지 보여주는 예시입니다.',
              en: 'A reference view showing how the expanded membership-tier system and tier benefits were exposed in the actual user-facing UI.',
            },
            alt: {
              ko: '지그재그 멤버십 혜택 화면',
              en: 'Zigzag membership benefit screen',
            },
          },
        ],
        diagrams: [
          {
            title: {
              ko: '기존 API 응답 동등성 검증 기반 무중단 이관',
            en: 'Zero-downtime migration through legacy API response-parity checks',
          },
          description: {
            ko:
              '기존 멤버십 API에서 request·response 셋을 수집해 테스트케이스로 만들고, Spring Boot 구현에 같은 입력을 재주입해 응답 차이를 비교한 뒤 게이트웨이를 점진 전환하는 무중단 이관 흐름을 보여줍니다.',
            en:
              'Shows the zero-downtime migration flow that collects request/response sets from the legacy membership API, replays the same inputs through the Spring Boot implementation, compares output diffs, and then gradually switches the gateway.',
          },
          code: membershipParityMigrationDiagram,
        },
        {
          title: {
              ko: '월간 누적합과 월간 파티셔닝 기반 멤버십 배치',
            en: 'Membership batch with monthly cumulative sums and monthly partitioning',
          },
          description: {
            ko:
              'Athena의 월별 결제 파티션을 기준일로 읽고, 월간 결제 스냅샷을 거쳐 멤버십을 batch upsert한 뒤 최근 월 집합 조회와 월별 이력 파티셔닝으로 범위를 제한하는 흐름을 보여줍니다.',
            en:
              'Shows the flow from an Athena monthly payment partition by target date, through monthly payment snapshots and membership batch upserts, into recent-month-scoped lookups and monthly history partitioning.',
          },
          code: membershipBatchPartitionDiagram,
        },
      ],
    },
  ],
};

export function portfolioText(value: Localized, lang: Lang) {
  return lang === 'en' ? value.en : value.ko;
}
