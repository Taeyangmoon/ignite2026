# Microsoft Ignite 2026 한국어 학습 가이드

행사: 2026-11-17 ~ 2026-11-20 / 원문 확인: 2026-11-30

공식 Book of News를 바탕으로 재구성한 비공식 한국어 학습 자료입니다. 상태는 원문 확인 시점의 발표 내용이며 실제 테넌트·지역·라이선스별 제공 여부를 보장하지 않습니다. 학습 질문과 시나리오는 이해를 돕기 위한 자체 제안입니다.

[전체 공식 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/)

## 읽는 방법

1. 역할별 추천 순서로 시작하고 모르는 용어를 먼저 확인합니다.
2. 항목별 핵심 변화·활용 상황·선수 지식·학습 포인트를 읽습니다.
3. 자체 학습 질문을 설명한 뒤 공식 근거에서 제공 조건을 확인합니다.
4. 실제 사용은 별도 구독·라이선스·지역·프로그램 가입·비용을 확인한 후 비운영 환경에서 시작합니다.

상태는 제품 전체가 아니라 개별 기능 기준입니다. '예정'은 제공 완료가 아니며, '상태 미명시'는 추정하지 않은 항목입니다. 같은 원문 안의 넓은 소개와 세부 기능 상태가 다르면 세부 설명을 우선하며 차이를 기록했습니다.

## 역할별 학습 순서

### 개발자

맥락을 연결하고, 에이전트를 만들고, 평가한 뒤 배포합니다.

1. [Microsoft IQ: 회사의 맥락과 노하우를 재사용](#iq-platform)
2. [Foundry IQ: 문서를 검색하고 관계를 따라 근거 찾기](#foundry-iq)
3. [Copilot SDK 2.0: 앱 안에 에이전트 실행 기반 넣기](#copilot-sdk)
4. [Foundry 지속 개선: 운영 신호 → 평가 → 변경](#foundry-loop)
5. [Foundry에서 AKS로: 관리 편의성과 실행 통제 연결](#ai-infrastructure)
6. [Copilot Managed Runtime: 제작과 운영을 분리](#runtime)

### 아키텍트 · 운영자

인프라와 데이터의 복원력을 이해한 뒤 권한·위험·비용을 설계합니다.

1. [Cobalt 200: 모델 바깥의 CPU 작업도 중요하다](#cobalt)
2. [Azure HorizonDB: 운영 PostgreSQL과 AI 기능 결합](#horizondb)
3. [Azure 운영: 로그에서 서비스 건강과 원인으로](#agentic-ops)
4. [Entra: 사람과 에이전트의 신원·접근을 분리](#entra)
5. [Agent 365: 에이전트·도구·위험을 함께 관리](#agent-governance)
6. [AI FinOps: 사용량이 아니라 사업 가치까지](#finops)

### 업무 사용자

Copilot의 작업 방식을 익히고 신뢰할 수 있는 데이터로 앱과 업무를 연결합니다.

1. [Copilot Home · Auto · Office: 질문에서 공동 작업으로](#copilot-home)
2. [Work IQ: 권한을 지키는 업무 맥락과 행동](#work-iq)
3. [Autopilot · Workspaces · Today: 지속 업무와 공유 맥락](#autopilot)
4. [Fabric IQ: 앱마다 같은 비즈니스 의미 사용](#fabric-iq)
5. [Rayfin · Fabric apps: 분석을 행동 가능한 앱으로](#fabric-apps)
6. [Dynamics · Salesforce: 업무 시스템을 대화와 연결](#business-integrations)

## 용어

- **GA**: General Availability, 정식 제공. 모든 지역·라이선스에서 즉시 사용 가능하다는 뜻은 아닙니다.
- **Preview / Private preview**: 시험 제공 / 제한된 참여자 대상 시험 제공. 운영 적용 전 지원 범위와 변경 가능성을 확인합니다.
- **Frontier**: Microsoft의 초기 기능 제공 프로그램. GA와 동일하게 해석하지 않습니다.
- **MCP**: Model Context Protocol. 에이전트가 도구와 맥락에 연결되는 인터페이스이며, 권한 부여를 대신하지 않습니다.
- **Grounding / RAG**: 검색한 근거로 응답을 뒷받침하는 방식. 검색 품질, 출처와 접근 권한을 함께 검토합니다.
- **Semantic model / Ontology**: 지표와 관계에 업무 의미를 부여하는 모델. 같은 매출 지표를 여러 앱에서 일관되게 해석하게 돕습니다.
- **FinOps**: 기술 비용과 사업 가치를 함께 관리하는 운영 관행. AI에서는 성공한 작업당 비용도 살펴봅니다.
- **Confidential computing**: 저장·전송뿐 아니라 처리 중인 데이터도 보호하는 기술. 신뢰 경계와 지원 하드웨어가 중요합니다.

## Azure · 인프라

에이전트를 실제 운영 환경에 올리는 컴퓨팅·격리·복원력

<a id="cobalt"></a>
### Cobalt 200: 모델 바깥의 CPU 작업도 중요하다

에이전트는 추론 외에도 임시 작업 공간 생성, 도구 실행, 검색 서비스를 반복 사용합니다. Cobalt 200은 이 주변 작업의 CPU 성능을 높이는 Microsoft Arm 기반 VM입니다.

**핵심 변화 · 발표 상태**

- **Cobalt 200 VM — GA · 정식 제공**: 정식 제공. 원문은 Cobalt 100 대비 CPU 성능이 최대 50% 높다고 설명합니다. 고정 속도·부스트 모드와 메모리 중심 Mpsv4, 스토리지 중심 Lpsv5가 소개됩니다.
- **지역 확대 — 예정 · 순차 출시**: 2026년 말까지 24개 Azure 지역에 배포할 계획입니다. 발표 목표이지 모든 지역에서의 현재 가용성은 아닙니다.

**활용 상황**: 모델 호출 사이의 CPU 작업이 병목인 에이전트 서비스나 검색·메모리 집약형 워크로드의 인프라 후보를 비교할 때.

**선수 지식**

- VM과 CPU·메모리·스토리지 병목
- Arm64와 x64 실행 파일의 차이

**학습 포인트**

- 모델 추론 시간과 도구 실행 시간을 분리해 측정합니다.
- 성능 수치는 특정 비교 조건의 최대치이므로 자체 워크로드로 검증합니다.
- Arm64 이미지와 라이브러리 호환성, 지역별 제공 범위를 먼저 확인합니다.

**자체 학습 질문**: 에이전트 응답이 느릴 때 GPU 추가보다 CPU 변경이 도움이 될 수 있는 상황은 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/Cobalt200VMs-GA)

<a id="ai-infrastructure"></a>
### Foundry에서 AKS로: 관리 편의성과 실행 통제 연결

Foundry의 개발 흐름을 유지하면서 자체 AKS 클러스터에 오픈 웨이트 모델과 에이전트를 배포하는 경로가 발표됐습니다. 네트워크 정책과 코드 격리도 같은 운영 설계의 일부가 됩니다.

**핵심 변화 · 발표 상태**

- **Foundry → AKS — Preview**: 자체 AKS 인프라와 거버넌스를 활용하고 GPU·지역을 선택하는 배포 경로가 Preview입니다.
- **Agent Grid · Sandbox · Flex nodes — Preview**: 중앙 정책 집행, VM 수준의 에이전트 코드 격리, Azure 외 고객 서버로의 클러스터 확장이 각각 Preview입니다.

**활용 상황**: 데이터 거주성, GPU 비용, 지연 시간 또는 기존 Kubernetes 정책 때문에 관리형 실행만으로는 요구 사항을 만족하기 어려울 때.

**선수 지식**

- Kubernetes·AKS
- 컨테이너 이미지, 네트워크 정책, 모델 추론

**학습 포인트**

- 에이전트가 생성한 코드는 신뢰하지 않고 실행 경계를 설계합니다.
- 모델·도구·서비스 간 통신에 정책을 적용하는 지점을 구분합니다.
- 관리형 서비스와 자체 클러스터의 운영 책임 차이를 비교합니다.

**자체 학습 질문**: 에이전트가 임의 코드를 실행해야 한다면 컨테이너 격리 외에 어떤 경계가 필요한가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ai-infra-ignite26)

<a id="agentic-ops"></a>
### Azure 운영: 로그에서 서비스 건강과 원인으로

Azure Monitor의 건강 모델은 텔레메트리를 아키텍처·의존성·사업 중요도와 연결합니다. Copilot과 SRE Agent는 이 운영 맥락을 활용해 조사와 승인된 대응을 돕습니다.

**핵심 변화 · 발표 상태**

- **Monitor 자연어 기능 · health models — GA · 정식 제공**: 워크로드 계획·배포를 돕는 자연어 기능과 실시간 건강 그래프가 정식 제공됩니다.
- **Copilot spaces · skills · Workload Center — Preview**: 지속 맥락과 사용자 정의 스킬, Oracle·SAP 워크로드 건강 모니터링·구성 검증이 Preview입니다.
- **SRE Agent 확장 — Preview**: 고객 관리 키, Entra Agent ID·Agent 365, 에이전트 간 통신, Teams와 멀티클라우드 조사 확장이 Preview입니다.

**활용 상황**: 장애 시 로그가 많은데 고객 영향과 원인 후보를 빠르게 정렬하기 어려운 운영 팀.

**선수 지식**

- 로그·메트릭·트레이스
- 서비스 의존성과 장애 대응 절차

**학습 포인트**

- 건강 그래프와 단일 임계값 경보의 차이를 설명합니다.
- 조사 권한과 변경 실행 권한을 분리합니다.
- 자동 대응에도 승인, 감사 기록과 복구 경로를 설계합니다.

**자체 학습 질문**: CPU 경보가 같더라도 결제 서비스와 내부 테스트 서비스의 대응 우선순위는 왜 달라야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ignite2026/agenticops)

<a id="resilience"></a>
### Chaos Studio: 실패를 통제해서 복원력을 검증

Workspaces는 재사용 가능한 장애 시나리오를 조직하고 반복하는 단위입니다. AKS 확장은 더 적은 권한으로 Pod에 통제된 장애를 주입하도록 설계됐습니다.

**핵심 변화 · 발표 상태**

- **Workspaces · AKS 확장 — GA · 정식 제공**: 두 기능 모두 정식 제공입니다. 가용 영역 손실이나 데이터베이스 장애 조치 같은 시나리오의 반복 검증을 지원합니다.

**활용 상황**: 복구 설계가 문서에만 있는지 실제로 동작하는지 비운영 환경에서 확인할 때.

**선수 지식**

- 고가용성·장애 조치
- SLO와 복구 목표

**학습 포인트**

- 실험 전 정상 상태와 중단 조건을 정합니다.
- 실험의 대상·권한·영향 범위를 제한합니다.
- 장애 주입 자체보다 서비스 회복 시간과 고객 영향으로 결과를 평가합니다.

**자체 학습 질문**: 데이터베이스 장애 조치 실험을 성공이라고 판단할 관측 지표는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/chaosstudio/workspaces-ga)

<a id="confidential"></a>
### Confidential computing: 처리 중인 민감 데이터 보호

암호화된 저장소만으로는 데이터가 계산되는 순간을 충분히 설명하지 못합니다. 새 Confidential computing 발표는 다중 GPU, 작은 실행 신뢰 경계, 공동 분석을 다룹니다.

**핵심 변화 · 발표 상태**

- **VR72 다중 GPU — Preview**: 단일 GPU를 넘는 대형 모델의 기밀 컴퓨팅 경로가 Preview입니다.
- **Enclaves · AKS Kata CoCo — Preview**: VM 전체 대신 더 작은 신뢰 실행 환경을 구성하는 기능이 Preview입니다.
- **Confidential Clean Room — Preview**: 참여자의 민감 원본 데이터를 보호하면서 다자간 분석을 수행하는 기능이 Preview입니다.

**활용 상황**: 여러 조직의 데이터를 결합하되 서로 원본을 공개할 수 없거나 민감 모델의 추론 환경을 제한해야 할 때.

**선수 지식**

- 저장·전송 암호화
- TEE와 신뢰 경계

**학습 포인트**

- 암호화와 실행 환경 증명의 역할을 구분합니다.
- 어떤 운영자·참여자를 신뢰 모델에서 제외하는지 명시합니다.
- 기밀 컴퓨팅도 데이터 접근 정책과 결과 유출 검토를 대체하지 않음을 이해합니다.

**자체 학습 질문**: 공동 분석에서 원본 데이터가 보호돼도 최종 결과를 별도로 검토해야 하는 이유는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/acc-ignite2026)

<a id="modernization"></a>
### Azure Catalyst: 발견부터 현대화 실행까지

Azure와 GitHub의 현대화 경험을 연결해 인프라·애플리케이션·데이터를 함께 살펴봅니다. 단순 이전 계획과 실제 애플리케이션 구조 변경은 구분해서 검증해야 합니다.

**핵심 변화 · 발표 상태**

- **Catalyst · Catalyst agent — GA · 정식 제공**: 통합 경험과 기존 Azure Copilot migration agent의 새 이름인 Catalyst agent가 정식 제공됩니다.
- **Copilot 현대화 거버넌스 · BYOM — GA · 정식 제공**: 에이전트 거버넌스 rulebook과 CLI·IDE에서 자체 모델을 가져오는 지원이 정식 제공됩니다.
- **심화 현대화 — Preview**: 더 풍부한 자산 발견·비용 비교·실행, 앱과 DB 통합 현대화, BizTalk → Logic Apps 시나리오는 Preview입니다.

**활용 상황**: 레거시 앱을 옮길 때 데이터베이스와 네트워크 의존성까지 함께 평가해야 하는 팀.

**선수 지식**

- 애플리케이션 의존성 분석
- 마이그레이션과 현대화의 차이

**학습 포인트**

- 자동 발견 결과를 실제 자산 목록과 대조합니다.
- 비용 비교에 운영·테스트·전환 비용을 포함합니다.
- 변환된 코드의 회귀 테스트와 컷오버·롤백 계획을 먼저 정합니다.

**자체 학습 질문**: 컴파일이 성공한 자동 변환 결과를 운영에 바로 배포하면 안 되는 이유는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/modernization-ignite26)

## 데이터 · Fabric

운영 데이터, 검색, 분석과 앱을 연결하는 데이터 기반

<a id="horizondb"></a>
### Azure HorizonDB: 운영 PostgreSQL과 AI 기능 결합

Azure HorizonDB는 PostgreSQL 호환 완전 관리형 데이터베이스입니다. 업무 트랜잭션 데이터를 활용하는 AI 앱에서 보안·복원력과 검색 기능을 함께 고려하게 합니다.

**핵심 변화 · 발표 상태**

- **Azure HorizonDB — GA · 정식 제공**: 서비스가 정식 제공됩니다. Entra ID, private endpoint, 관리 ID, 암호화와 다중 영역 복제를 소개합니다.
- **AI 모델 관리 · Functions · Pipelines · Fabric 미러링 — Preview**: 모델을 데이터 가까이 관리하거나 SQL에서 호출하고 분석에 연결하는 확장은 Preview입니다.

**활용 상황**: 핵심 업무 데이터에 벡터 검색과 AI를 연결하되 데이터베이스의 보안·연속성을 유지해야 할 때.

**선수 지식**

- PostgreSQL과 트랜잭션
- 벡터 검색과 네트워크 격리

**학습 포인트**

- 서비스 GA와 선택적 AI 기능의 Preview를 별도로 검토합니다.
- 모델 호출 비용·지연과 트랜잭션 경계를 함께 고려합니다.
- Azure HorizonDB와 Fabric HorizonDB를 같은 제공 상태로 취급하지 않습니다.

**자체 학습 질문**: 데이터베이스 서비스가 GA라면 그 안의 AI 기능도 모두 GA라고 볼 수 있나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ignite26/horizondb)

<a id="fabric-horizondb"></a>
### Fabric HorizonDB: 서버리스 PostgreSQL과 OneLake

Fabric HorizonDB는 Fabric 안에서 앱의 운영 데이터와 분석 데이터를 연결하는 새 PostgreSQL 제공 형태입니다. 짧게 생성되고 유휴 시간이 긴 에이전트 앱을 겨냥합니다.

**핵심 변화 · 발표 상태**

- **Fabric HorizonDB — Preview**: 서버리스 프로비저닝·자동 확장·유휴 일시 중지, Fabric apps 백엔드, translytical 쿼리·미러링·reverse ETL이 Preview로 소개됩니다.

**활용 상황**: 프로토타입 앱의 PostgreSQL 데이터를 OneLake 분석과 연결하고 별도 파이프라인 관리를 줄이고 싶을 때.

**선수 지식**

- OLTP와 OLAP
- OneLake·ETL·서버리스

**학습 포인트**

- 실시간 운영 조회와 분석 계산의 요구 사항을 분리합니다.
- 미러링과 reverse ETL의 데이터 흐름 방향을 비교합니다.
- 유휴 중지 뒤 재개 지연과 데이터 동기화 요구를 확인합니다.

**자체 학습 질문**: 분석 결과를 앱에 돌려보내는 reverse ETL과 운영 데이터를 분석으로 복제하는 미러링은 어떻게 다른가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)

**근거 링크 주의**: 원문 항목: Microsoft Fabric HorizonDB brings PostgreSQL to Fabric in preview. 원문에 실린 AAncdv4 단축 링크는 확인 시 다른 SharePoint 기사로 연결돼, 근거는 Book of News 본문을 사용합니다.

<a id="cosmos"></a>
### Cosmos DB: 검색 품질, 개발 도구와 독립 백업

검색 후보를 다시 정렬하는 semantic reranker, 개발 도구와 별도 vault 기반 백업이 함께 소개됩니다. 검색 정확도 개선과 데이터 복구는 서로 다른 운영 문제입니다.

**핵심 변화 · 발표 상태**

- **Shell · Rust SDK · 검색 · Backup — GA · 정식 제공**: VS Code·포털 Shell, Rust SDK, semantic reranker, FuzzyBM25 점수 노출과 Azure Backup이 정식 제공됩니다.
- **AI data modeler · VS Code 확장 업데이트 — Preview**: 파티션 키·컨테이너 구성을 안내하는 AI 모델링과 계정 인사이트가 Preview입니다.

**활용 상황**: 분산 문서 데이터에서 검색 관련성을 높이고 개발·복구 절차를 정리할 때.

**선수 지식**

- 파티션 키·RU
- 전체 텍스트 검색과 reranking

**학습 포인트**

- 후보 검색의 recall과 재정렬의 ranking 품질을 따로 측정합니다.
- AI 추천 파티션 키를 실제 액세스 패턴으로 검증합니다.
- 백업 보존 정책뿐 아니라 복구 리허설을 설계합니다.

**자체 학습 질문**: 검색 후보에 정답 문서가 없다면 reranker만 바꿔서 문제를 해결할 수 있나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ignite26/cosmosdb)

<a id="documentdb"></a>
### DocumentDB: MongoDB 호환 데이터의 배치와 권한

개발 도구·빠른 클러스터 생성과 하이브리드 배치 옵션이 발표됐습니다. 데이터 거주 위치와 데이터베이스·컬렉션 수준의 최소 권한을 함께 설계하는 것이 핵심입니다.

**핵심 변화 · 발표 상태**

- **VS Code 확장 · 빠른 프로비저닝 — GA · 정식 제공**: 확장이 정식 제공되고 M10~M30 클러스터의 거의 즉시 프로비저닝이 정식 제공됩니다.
- **Arc · Azure Local · 세분화 RBAC — Preview**: 하이브리드·로컬 배치와 DB·컬렉션별 사용자 정의 역할 범위 지정은 Preview입니다.

**활용 상황**: MongoDB 호환 앱의 데이터를 자체 환경에 두거나 앱별 권한을 세분화해야 할 때.

**선수 지식**

- 문서·컬렉션
- Azure Arc·RBAC

**학습 포인트**

- API 호환성과 특정 앱의 완전한 호환성을 구분합니다.
- 클러스터 수준 권한과 컬렉션 수준 권한의 차이를 비교합니다.
- 데이터 거주성과 관리 평면의 연결 요구를 함께 확인합니다.

**자체 학습 질문**: 데이터를 로컬에 두는 것만으로 데이터 주권 요구 사항을 모두 충족한다고 말할 수 있나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ignite26/documentdb)

<a id="redis"></a>
### Managed Redis: 캐시에서 맥락과 메모리까지

Redis 8은 JSON·검색·시계열·벡터 등 여러 데이터 기능을 하나의 버전으로 묶습니다. 새 agent kit는 Azure 연결과 성능 구성에서 개발자가 검토할 개선점을 제안합니다.

**핵심 변화 · 발표 상태**

- **Redis 8 · agent kit — Preview**: 둘 다 Preview입니다. 기존 Managed Redis 서비스 전체의 제공 상태를 새 버전의 상태로 바꿔 해석하지 않습니다.

**활용 상황**: 유사 AI 요청의 응답을 재사용하거나 에이전트의 빠른 맥락·메모리 저장소를 설계할 때.

**선수 지식**

- 캐시 만료·무효화
- 벡터 유사도와 연결 풀

**학습 포인트**

- semantic cache의 유사도 기준과 잘못된 재사용 위험을 평가합니다.
- 사용자·테넌트별 캐시 키와 권한 경계를 설계합니다.
- agent kit 제안을 네트워크·신뢰성 요구 사항으로 검토합니다.

**자체 학습 질문**: 의미가 비슷한 두 질문의 응답을 공유하면 안 되는 경우는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ignite26/AMR)

<a id="sql"></a>
### Azure SQL: 영역 복원력과 로컬 개발

Managed Instance의 가용 영역·메모리 옵션과 다중 DB 복제 경로가 확대됐습니다. Azure SQL Database container는 클라우드 엔진과 더 가까운 로컬 개발·CI 경로를 제공합니다.

**핵심 변화 · 발표 상태**

- **MI 복원력 · 메모리 · link — GA · 정식 제공**: Next-gen General Purpose의 영역 중복, Premium-series 영역 중복 인스턴스의 독립 메모리 조정, 다중 DB Always On 그룹 link가 정식 제공됩니다.
- **Azure SQL Database container — Preview**: 구독·카드 없이 로컬 엔진을 실행하는 컨테이너가 Preview입니다. 로컬 개발은 무료지만 클라우드 DB와 모델 사용은 별도 과금입니다.

**활용 상황**: 클라우드 DB 의존성 때문에 테스트 환경 생성이 느리거나 SQL Server 이전의 다운타임을 줄여야 할 때.

**선수 지식**

- T-SQL·Always On
- 통합 테스트와 컨테이너

**학습 포인트**

- 로컬 테스트와 클라우드의 권한·네트워크·성능 검증을 구분합니다.
- ledger·vector·embedding 테스트의 외부 모델 의존성을 확인합니다.
- 영역 중복은 지원 지역·하드웨어 조건과 함께 검토합니다.

**자체 학습 질문**: 로컬 DB 컨테이너에서 통과한 테스트 외에 클라우드에서 확인할 항목은 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ignite26/mssql)

<a id="postgres"></a>
### PostgreSQL 현대화: 이전 경로와 보호 옵션

Oracle 또는 기존 Azure PostgreSQL에서의 이전 경로와 새 컴퓨팅·백업 옵션이 소개됩니다. 엔진 변환, 데이터 이동, 가용성 전환은 별도의 검증 단계입니다.

**핵심 변화 · 발표 상태**

- **Cobalt 200 · AMD v6 · 복원 보호 — GA · 정식 제공**: Cobalt 200 컴퓨팅, AMD v6 confidential compute, PITR 불변성, 동일 영역 HA → 영역 중복 HA 변환이 정식 제공됩니다.
- **DMS 이전 · Burstable v2 · Backup v2 — Preview**: Oracle → PostgreSQL, Azure PostgreSQL → HorizonDB 이전과 Burstable v2, flexible server·elastic clusters Backup v2가 Preview입니다.

**활용 상황**: Oracle 종속성을 줄이거나 PostgreSQL 워크로드의 가용성·민감 데이터 보호를 개선할 때.

**선수 지식**

- 스키마 변환·온라인 동기화
- PITR와 고가용성

**학습 포인트**

- 스키마·앱 변환과 데이터 마이그레이션을 각각 검증합니다.
- 컷오버 직전의 동기화 지연과 롤백 조건을 정합니다.
- 백업 불변성과 복구 가능성을 동일한 개념으로 보지 않습니다.

**자체 학습 질문**: 온라인 이전에서 데이터 복사가 끝났다는 사실만으로 컷오버를 결정해도 되나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/Ignite26/Postgres_on_Azure)

<a id="database-hub"></a>
### Database Hub: 여러 데이터베이스를 하나의 운영 맥락으로

Fabric의 Database Hub는 Azure·Fabric·온프레미스·다른 클라우드의 DB를 찾아 관리하는 출발점입니다. 새 DB 에이전트는 성능 문제를 설명하고 승인된 행동을 지원합니다.

**핵심 변화 · 발표 상태**

- **Database Hub — GA · 정식 제공**: 통합 발견·모니터링·관리 경험이 정식 제공됩니다.
- **SQL · PostgreSQL database agents — Preview**: Hub와 PostgreSQL VS Code 확장의 AI 운영 안내가 Preview입니다. 기존 권한·승인 경계·감사 가능한 행동 안에서 작동합니다.

**활용 상황**: 서로 다른 DB 서비스의 병목을 찾아 우선순위를 정해야 하는 DBA·플랫폼 팀.

**선수 지식**

- 쿼리 계획·성능 지표
- DB 사용자 권한과 운영 변경 승인

**학습 포인트**

- 엔진 공통 지표와 엔진별 문제를 구분합니다.
- 추천과 실행을 다른 권한 단계로 취급합니다.
- 변경 전후 성능과 부작용을 같은 조건에서 비교합니다.

**자체 학습 질문**: DB 에이전트가 인덱스를 추천했을 때 읽기 성능 외에 어떤 영향을 확인해야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ignite26/databases)

<a id="fabric-apps"></a>
### Rayfin · Fabric apps: 분석을 행동 가능한 앱으로

Fabric 데이터와 신뢰할 수 있는 업무 정의를 재사용하면서 DB·인증·백엔드를 갖춘 앱을 만드는 경로입니다. 대시보드를 보는 것에서 데이터를 입력하고 업무를 실행하는 것으로 확장됩니다.

**핵심 변화 · 발표 상태**

- **Rayfin · Fabric apps — GA · 정식 제공**: 정식 제공. OneLake Governance hub의 앱 거버넌스, 보안과 관측 가능성, Copilot Managed Runtime 연결이 소개됩니다.
- **Power BI Pro 데이터 앱 생성 — Preview**: Power BI Desktop에서 신뢰된 semantic model과 자연어로 맞춤 데이터 앱을 만드는 기능은 Preview입니다.

**활용 상황**: 판매 예측이나 승인 앱에서 기존 Power BI 지표를 재사용하면서 입력·수정 흐름을 추가할 때.

**선수 지식**

- Power BI semantic model
- 인증·쓰기 권한·앱 백엔드

**학습 포인트**

- 읽기 전용 리포트와 쓰기 가능한 앱의 권한 차이를 설명합니다.
- 앱·백엔드·데이터베이스의 제공 상태를 각각 확인합니다.
- 기존 업무 지표와 앱에서 계산하는 지표가 일치하도록 설계합니다.

**자체 학습 질문**: 리포트를 볼 수 있는 권한이 있으면 그 데이터에 쓰는 앱 권한도 자동으로 줘야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/FabricApps-Ignite26)
[공식 추가 읽기 2](https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/microsoft-fabric-is-fueling-frontier-transformation/5422989)

**근거 링크 주의**: 원문 항목: Rayfin and Fabric apps reach general availability / Power BI introduces custom data app creation in preview. Fabric Community 추가 읽기는 자동 접근 확인에서 HTTP 403 또는 본문 미표시가 발생했습니다. 발표 근거는 Book of News 본문입니다.

## Foundry · 모델

모델 선택부터 평가와 지속 개선까지의 개발 루프

<a id="foundry-loop"></a>
### Foundry 지속 개선: 운영 신호 → 평가 → 변경

배포 후 실패를 모으고 팀의 품질 기준으로 변경을 비교하는 학습 루프가 핵심입니다. Agent optimizer의 구성 변경과 모델 자체의 training은 서로 다른 개선 단계입니다.

**핵심 변화 · 발표 상태**

- **Multi-turn 평가 · insights · optimizer — GA · 정식 제공**: 대화 전체 평가, 반복 실패·토큰 급증의 운영 인사이트, 후보 구성을 제안·시험하는 agent optimizer가 정식 제공됩니다.
- **Human annotation · safety · training — Preview**: 전문가 주석, 새 안전성 평가 지원, Managed Training과 Programmed Training은 Preview로 명시됩니다.

**활용 상황**: 파일럿에서는 좋아 보였지만 실제 다중 턴 업무에서 환각·비용·지연이 증가하는 에이전트.

**선수 지식**

- 평가 데이터셋·트레이싱
- fine-tuning·회귀 테스트

**학습 포인트**

- 검증된 golden dataset과 업무별 성공 기준을 만듭니다.
- 구성 개선과 모델 학습의 효과를 같은 baseline으로 비교합니다.
- 성공률만 아니라 안전성·지연·성공한 작업당 비용과 회귀를 함께 봅니다.

**자체 학습 질문**: 평균 답변 품질이 좋아졌지만 비용과 권한 위반이 늘었다면 개선이라고 배포할 수 있나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/miq-ignitelaunchblog)

<a id="decision-model"></a>
### Microsoft-Decision-1.1: 자유 생성보다 구조화된 결정

라우팅·분류·우선순위·검증처럼 허용된 행동 중 하나를 선택하는 작업에 특화된 모델입니다. 큰 범용 모델에 모든 판단을 맡기기보다 비용·지연·제어를 따로 최적화합니다.

**핵심 변화 · 발표 상태**

- **Microsoft-Decision-1.1 — GA · 정식 제공**: Foundry·OpenRouter·Vercel에서 정식 제공됩니다. 개발자가 정한 제약, 보정된 신뢰도 점수와 이미지 입력을 소개합니다.

**활용 상황**: 요청을 적절한 업무 흐름으로 분류하거나 확신이 낮은 판단을 사람에게 넘기는 시스템.

**선수 지식**

- 분류·라우팅
- 신뢰도 보정과 불확실성 처리

**학습 포인트**

- 허용 행동 목록과 잘못된 선택의 비용을 먼저 정의합니다.
- 신뢰도가 낮을 때 보류·검토 경로를 설계합니다.
- 작은 결정 모델과 복잡한 추론 모델의 역할을 구분합니다.

**자체 학습 질문**: 빠른 라우팅 모델이 확신하지 못하는 요청을 받으면 어떤 동작을 해야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/decision-model-ga)

<a id="model-choice"></a>
### MAI와 모델 선택: 제품별 제공 상태를 확인

코딩·이미지·보안·비디오 모델과 추론 플랫폼 선택지가 확대됐습니다. 같은 모델 이름이라도 GitHub와 Foundry에서의 제공 상태가 다를 수 있습니다.

**핵심 변화 · 발표 상태**

- **MAI-Code-2 · Code-2-Flash / GitHub — GA · 정식 제공**: 두 코딩 모델은 GitHub에서 정식 제공됩니다.
- **Code-2-Flash / Foundry — Private preview**: Foundry에서는 Private preview입니다. Code-2의 Foundry 제공 상태는 이 항목만으로 확정하지 않습니다.
- **이미지 · 비디오 · Baseten — Preview**: MAI-Image-2.7 계열, fal 비디오 모델과 Baseten on Foundry가 Preview입니다. MAI-Cyber-2-Flash는 Codename MDASH에서만 Preview입니다.
- **Model router 확장 — 상태 미명시**: 상위 50개 모델 풀과 AI Gateway·API 지원 확대가 소개되지만 해당 문장의 GA/Preview 상태는 명시되지 않습니다.

**활용 상황**: 작업별로 품질·지연·비용을 비교하고 모델을 교체할 수 있는 앱을 설계할 때.

**선수 지식**

- 모델 평가·API
- 데이터 거주성·과금

**학습 포인트**

- 벤치마크 순위만 아니라 자체 작업 데이터로 선택합니다.
- 제품·모델·지역별 접근 조건을 별도로 확인합니다.
- 라우터의 선택 결과와 비용을 관측해 회귀를 찾습니다.

**자체 학습 질문**: GitHub에서 GA인 모델이 Foundry에서도 GA일 것이라는 가정은 왜 위험한가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/foundrymodelsignite2026)

## GitHub · 개발

애플리케이션 안의 에이전트와 개발 워크플로

<a id="copilot-sdk"></a>
### Copilot SDK 2.0: 앱 안에 에이전트 실행 기반 넣기

Microsoft와 GitHub에서 사용하는 Copilot harness를 애플리케이션에 통합하는 SDK입니다. 2.0은 네이티브 Rust 런타임과 대규모·멀티테넌트 배포를 위한 보안·확장을 강조합니다.

**핵심 변화 · 발표 상태**

- **Microsoft Copilot SDK 2.0 — GA · 정식 제공**: 정식 제공이며 6개 프로그래밍 언어를 지원한다고 원문에 명시됩니다. 언어 목록은 이 본문에 없어 추정하지 않습니다.

**활용 상황**: 자체 서비스 안에서 도구를 사용하는 에이전트를 실행하되 검증된 실행 기반을 활용하려는 개발 팀.

**선수 지식**

- SDK·비동기 API
- 도구 호출과 멀티테넌트 격리

**학습 포인트**

- 모델 API와 harness의 실행·도구·상태 관리 역할을 구분합니다.
- 테넌트 간 자격 증명·데이터·세션 경계를 설계합니다.
- 프로덕션에서 재시도·중단·관측·승인 경로를 확인합니다.

**자체 학습 질문**: 모델 API를 호출하는 코드와 에이전트 harness를 통합하는 코드는 어떤 책임이 다른가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/copilot-sdk/blog-2.0)

<a id="github-workflow"></a>
### GitHub Copilot 개발 흐름: 코드 작성 이후까지

GitHub 섹션 소개는 Copilot app의 Azure DevOps 저장소 흐름과 로그인된 실제 브라우저 테스트, 로컬 코드 리뷰·비밀 탐지·교차 저장소 맥락 등을 강조합니다.

**핵심 변화 · 발표 상태**

- **앱 · 브라우저 테스트 · 코드 리뷰 확장 — 상태 미명시**: Book of News의 GitHub 소개에는 기능 방향이 있지만 개별 제공 상태·접근 조건·별도 상세 항목이 없습니다. GA라고 단정하지 않습니다.

**활용 상황**: 에이전트의 변경을 코드 diff뿐 아니라 실제 인증된 사용자 흐름으로 검증할 때.

**선수 지식**

- 코드 리뷰·CI
- 브라우저 통합 테스트와 테스트 계정

**학습 포인트**

- 리뷰 제안은 개발자의 판단과 테스트를 대체하지 않습니다.
- 실제 브라우저 테스트에는 별도 테스트 계정과 최소 권한을 사용합니다.
- 이 소개에 없는 배포 시점·지원 범위는 해당 제품 문서로 확인합니다.

**자체 학습 질문**: 로그인한 브라우저를 쓰는 에이전트에게 운영 관리자 계정을 주면 어떤 위험이 생기나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)

## Copilot · 업무

질문에 답하는 AI에서 업무를 수행하는 AI로

<a id="copilot-home"></a>
### Copilot Home · Auto · Office: 질문에서 공동 작업으로

Home은 Chat과 Cowork의 시작점을 통합하고 Auto는 작업에 맞는 모델·노력을 선택합니다. Office 앱은 대화 옆에서 문서·표·발표 자료를 직접 만들고 공동 편집하게 합니다.

**핵심 변화 · 발표 상태**

- **Chat → Cowork 권장 · Office — GA · 정식 제공**: 복잡한 작업을 Cowork로 이어가는 권장과 Word·Excel·PowerPoint의 Copilot 통합이 정식 제공됩니다. Home은 전 세계로 순차 출시 중입니다.
- **Cowork Auto effort — Frontier**: Microsoft-Decision-1.1로 노력 수준을 조정하는 기능은 Frontier 고객에게 제공됩니다.
- **Cowork declarative agents — Private preview**: Frontier 프로그램을 통한 Private preview입니다.

**활용 상황**: 짧은 질문으로 시작해 업무 문서 작성·편집·협업까지 맥락을 이어가려는 사용자.

**선수 지식**

- Chat과 위임형 작업의 차이
- OneDrive·Microsoft 365 권한

**학습 포인트**

- 문서의 저장 위치와 민감도 레이블·공유 권한을 확인합니다.
- 자동 모델 선택이 업무 목표와 승인 요구를 없애지 않음을 이해합니다.
- Home의 기존 발표와 Ignite의 새 업데이트를 구분합니다.

**자체 학습 질문**: 대화에서 문서를 만들었을 때 결과를 동료와 공유하기 전에 무엇을 확인해야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/MicrosoftIgnite26Blog)

<a id="autopilot"></a>
### Autopilot · Workspaces · Today: 지속 업무와 공유 맥락

Autopilot은 자체 신원·메모리로 장기간 업무를 수행하는 개인 에이전트입니다. Workspaces는 팀의 공유 업무 맥락을, Today는 우선순위와 검토할 다음 행동을 제공합니다.

**핵심 변화 · 발표 상태**

- **Autopilot · Workspaces — Frontier**: Autopilot은 Frontier를 통해 순차 출시되고 Workspaces는 Frontier에서 제공됩니다.
- **Today — Private preview**: Frontier의 Private preview로 출시를 시작합니다. Brief는 Copilot 라이선스에 포함되며 Feed의 반복 갱신에는 Copilot credits가 필요합니다.
- **Workspaces의 개인 Autopilot — 예정 · 순차 출시**: 팀 공간으로 개인 Autopilot을 가져오는 기능은 coming soon으로 명시됩니다.

**활용 상황**: 정기 후속 작업을 위임하거나 팀의 진행 상황·미해결 사항을 같은 공간에서 관리할 때.

**선수 지식**

- 에이전트 신원·위임 권한
- 팀 공유와 승인 흐름

**학습 포인트**

- 오래 실행되는 에이전트의 소유자·권한·중단 조건을 정의합니다.
- 개인 맥락과 팀에 공유 가능한 맥락을 구분합니다.
- 자동 준비된 메일·일정 변경은 검토와 승인 대상입니다.

**자체 학습 질문**: 사람이 자리를 비운 동안 동작하는 개인 에이전트의 행동은 어떤 신원과 감사 기록에 연결돼야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/MicrosoftIgnite26Blog)

<a id="copilot-code"></a>
### Copilot Code: 자연어 앱 제작과 샌드박스

자연어로 앱·대시보드·트래커를 만드는 경험입니다. 클라우드 프로젝트의 테넌트 경계와 로컬 샌드박스, 게시 후 조직 관리가 중요한 구분입니다.

**핵심 변화 · 발표 상태**

- **Copilot Code — Frontier**: Windows·웹·iOS·Android에서 Frontier로 제공됩니다. 로컬 샌드박스는 Windows에서 제공됩니다.
- **GA · macOS 로컬 샌드박스 — 예정 · 순차 출시**: GA는 2026년 12월 예정이며 macOS 로컬 샌드박스는 coming soon입니다. 11월 발표 시점의 GA로 표시하지 않습니다.

**활용 상황**: 부서 내부 앱을 빠르게 만들되 파일·네트워크 접근과 공유 범위를 IT 정책 안에 두고 싶을 때.

**선수 지식**

- 샌드박스·테넌트
- 앱 데이터와 권한

**학습 포인트**

- 앱 생성 환경과 운영 호스팅 환경을 구분합니다.
- 샌드박스에서 허용할 파일·네트워크 접근을 최소화합니다.
- 자연어로 만든 앱도 입력 검증·권한·회귀 테스트가 필요합니다.

**자체 학습 질문**: 앱이 샌드박스 안에서 만들어졌다는 사실만으로 게시 후 데이터 접근도 안전하다고 할 수 있나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/MicrosoftIgnite26Blog)

<a id="runtime"></a>
### Copilot Managed Runtime: 제작과 운영을 분리

Code·Cowork·Studio 또는 호환 외부 도구에서 만든 앱을 Microsoft 관리형 환경에 게시하는 실행 계층입니다. 필요하면 Fabric의 DB·스토리지·데이터 API를 백엔드로 사용합니다.

**핵심 변화 · 발표 상태**

- **Copilot Managed Runtime — GA · 정식 제공**: 정식 제공. 앱 호스팅·조직 관리와 선택적인 Fabric 데이터 백엔드 연결이 소개됩니다.
- **Agents and Workflows — 상태 미명시**: 로컬에서 Studio 에이전트·워크플로를 수정하고 CLI로 게시하는 첫 단계가 발표됐지만 별도의 제공 상태는 본문에 명시되지 않습니다.

**활용 상황**: 여러 제작 도구를 허용하되 게시된 앱의 실행과 거버넌스는 통일해야 하는 조직.

**선수 지식**

- 앱 호스팅·데이터 백엔드
- 버전 관리·배포

**학습 포인트**

- UI 제작 도구, 실행 호스트, 데이터 저장소를 세 계층으로 그립니다.
- 선택적 Fabric 백엔드가 모든 앱에 필수라고 해석하지 않습니다.
- 로컬 변경·검토·게시의 버전 관리 흐름을 설계합니다.

**자체 학습 질문**: 호스팅 계층과 데이터 계층의 장애·권한·과금을 따로 살펴봐야 하는 이유는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/CopilotManagedRuntime-Ignite-Blog)

<a id="business-integrations"></a>
### Dynamics · Salesforce: 업무 시스템을 대화와 연결

Copilot이 CRM·ERP의 맥락과 허용된 업무 행동을 연결합니다. 데이터 분석 연결과 실제 고객·구매 데이터 변경은 별도의 권한·승인 문제입니다.

**핵심 변화 · 발표 상태**

- **Dynamics Sales · ERP plugins — GA · 정식 제공**: 영업 계획·고객 준비, 재무·운영 업무 스킬이 정식 제공됩니다. Dynamics Activate의 Salesforce CRM 이전 경험도 GA입니다.
- **Salesforce in Copilot — Preview**: 인증된 Salesforce MCP와 기존 권한을 사용하는 통합은 Preview입니다. Teams Sales Cloud는 pilot입니다.
- **Data Federation — GA · 정식 제공**: Salesforce Data 360에서 지원 OneLake 데이터를 Zero Copy로 조회하는 연결이 정식 제공됩니다.
- **Activate ERP 확장 — 예정 · 순차 출시**: SAP ECC 발견·요구 분석·구성·데이터 이전은 발표일부터 수 주간 순차 출시하는 일정이며 전체 GA로 단정하지 않습니다.

**활용 상황**: 영업·구매 담당자가 여러 앱을 옮기지 않고 고객 맥락을 확인하고 지원되는 행동을 수행할 때.

**선수 지식**

- CRM·ERP
- OAuth·MCP·데이터 federation

**학습 포인트**

- 연결된 시스템의 기존 권한과 변경 승인 요구를 유지합니다.
- Zero Copy가 접근 통제나 거버넌스가 필요 없다는 뜻은 아닙니다.
- ERP 이전에서 AI 추천은 프로젝트 팀이 검토·검증합니다.

**자체 학습 질문**: 고객 정보를 조회하는 권한과 구매 주문을 생성하는 권한을 왜 구분해야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/AA1457n5)
[공식 추가 읽기 2](https://aka.ms/D365Ignite2026)

**근거 링크 주의**: Dynamics 플러그인의 근거는 Book of News의 Dynamics 365 CRM and ERP plugins now available in Copilot 항목입니다. 해당 원문의 A365AnalyticsLearn 링크는 Business Analytics 문서로 연결돼 추가 근거에서 제외했습니다.

## Microsoft IQ

업무·비즈니스·문서·웹 맥락을 연결하는 지식 계층

<a id="iq-platform"></a>
### Microsoft IQ: 회사의 맥락과 노하우를 재사용

Work·Fabric·Foundry·Web IQ의 맥락과 스킬·도구·에이전트를 연결하는 기업 맥락 플랫폼입니다. Foundry의 평가·개선 루프와 Agent 365 거버넌스를 함께 사용합니다.

**핵심 변화 · 발표 상태**

- **Microsoft IQ · 기본 재사용 기능 — GA · 정식 제공**: 플랫폼과 맥락·플러그인·스킬·도구·에이전트 재사용 기능이 GA입니다. 새 SKU·구독이 없다는 설명은 연결된 제품 사용의 무과금을 의미하지 않습니다.
- **Business plugins — Frontier**: 조직·사업부·프로젝트별 지침 상속과 맥락·도구 선택 가이드를 관리하는 business plugins는 Frontier입니다.

**활용 상황**: 모델이나 앱을 바꿔도 회사의 검증된 지표·업무 절차·스킬을 계속 재사용하고 싶을 때.

**선수 지식**

- 기업 데이터 접근 통제
- 스킬·도구·에이전트의 차이

**학습 포인트**

- Work는 업무, Fabric은 구조화된 사업 데이터, Foundry는 문서, Web은 외부 맥락으로 구분합니다.
- 지침 계층의 소유자·변경 감사·민감도 레이블을 설계합니다.
- 재사용 가능한 맥락과 배포 가능한 실행 권한을 동일하게 취급하지 않습니다.

**자체 학습 질문**: 팀별로 다른 매출 정의와 업무 지침을 관리할 때 공통 계층과 예외 계층을 어떻게 나눌까요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/miq-ignitelaunchblog)

<a id="work-iq"></a>
### Work IQ: 권한을 지키는 업무 맥락과 행동

Microsoft 365와 업무 앱의 정보를 찾는 것에서 작업 생성·편집과 장기 워크플로로 확장됩니다. 새 이벤트 listen과 세분화된 승인 정책은 별도 시험 기능입니다.

**핵심 변화 · 발표 상태**

- **검색 · 메모리 · 작업 확장 — GA · 정식 제공**: 권한을 고려한 검색, 사용자·조직 메모리와 더 복잡한 업무 행동이 정식 제공됩니다.
- **Listen · 기업 통제 — Preview**: 새 메시지·사업 이벤트에 반응하는 listen과 더 세분화된 정책·사람 승인 옵션이 Preview입니다.
- **OpenAI · Anthropic 통합 — 예정 · 순차 출시**: 본문은 파트너 플랫폼 확대에 GA 표현도 사용하지만 특정 OpenAI·Anthropic 통합은 coming soon으로 명시하므로 제공 완료로 단정하지 않습니다.

**활용 상황**: 회사 정보에 근거한 응답을 만들고 승인된 문서·메시지 작업을 실행하는 에이전트.

**선수 지식**

- Microsoft 365 권한
- 이벤트 기반 처리·메모리

**학습 포인트**

- 검색 결과와 지속 메모리에 같은 접근 경계가 적용되는지 확인합니다.
- 이벤트 반복 수신에 중복 실행 방지와 중단 조건을 설계합니다.
- 자동 행동에는 사용자 검토가 필요한 단계를 명시합니다.

**자체 학습 질문**: 새 메시지에 반응하는 에이전트가 자기 메시지에도 반응하면 어떤 문제가 생기나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/miq-ignitelaunchblog)

<a id="foundry-iq"></a>
### Foundry IQ: 문서를 검색하고 관계를 따라 근거 찾기

키워드·벡터·하이브리드 검색과 의미 순위를 결합하고 복잡한 질문에서는 여러 지식 원천을 반복 탐색합니다. 지식 그래프는 문서의 엔터티·관계를 연결하는 확장입니다.

**핵심 변화 · 발표 상태**

- **SharePoint indexed knowledge source — GA · 정식 제공**: 원본 권한을 존중하는 SharePoint 검색 연결이 정식 제공됩니다.
- **그래프 · Retriever · 기본 리소스 — Preview**: Knowledge graphs, Microsoft-Retriever-1, 새 Foundry 프로젝트의 사용량 기반 서버리스 IQ 리소스가 Preview입니다.

**활용 상황**: 규정·공급사·상품 문서의 관계를 따라 답을 찾고 근거 출처를 제시해야 할 때.

**선수 지식**

- RAG·hybrid search
- 문서 접근 권한·엔터티 관계

**학습 포인트**

- 검색 결과의 관련성과 사용자가 볼 권한을 함께 검증합니다.
- 단일 검색과 반복 계획·검색의 비용·품질을 비교합니다.
- 출처 인용이 있다는 사실만으로 답변의 논리적 정확성을 보장하지 않습니다.

**자체 학습 질문**: 문서 여러 개를 연결한 답변에서 최종 결론이 각 출처로 실제 뒷받침되는지 어떻게 평가할까요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/miq-ignitelaunchblog)

<a id="fabric-iq"></a>
### Fabric IQ: 앱마다 같은 비즈니스 의미 사용

OneLake 데이터, Power BI 지표와 ontology의 운영 맥락을 공유하는 계층입니다. 어디서 질문하든 같은 업무 정의로 답하도록 하는 것이 단순 데이터 연결과 다른 점입니다.

**핵심 변화 · 발표 상태**

- **Copilot · Fabric apps 통합 — GA · 정식 제공**: 통합과 Copilot의 Power BI semantic model 접근이 정식 제공됩니다.
- **Excel · GitHub · 외부 assistant 세부 기능 — Preview**: Excel의 live PivotTables, GitHub Copilot의 ontologies, ChatGPT·Claude의 새 semantic model 커넥터는 본문 세부 항목에서 Preview로 명시됩니다. 도입부의 넓은 GA 표현보다 세부 상태를 우선합니다.

**활용 상황**: 분기 보고서와 대화형 앱의 매출 숫자가 서로 다르게 나오는 문제를 줄일 때.

**선수 지식**

- semantic model·측정값
- ontology·OneLake

**학습 포인트**

- 원시 열과 분석가가 관리하는 업무 측정값을 구분합니다.
- 같은 질문이 여러 앱에서 같은 필터·지표 의미로 실행되는지 평가합니다.
- 연결 대상별 권한·제공 상태를 독립적으로 확인합니다.

**자체 학습 질문**: 같은 원본 테이블을 사용해도 매출 값이 달라질 수 있는 이유는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/miq-ignitelaunchblog)

<a id="web-iq"></a>
### Web IQ: 최신 외부 맥락과 검색 범위 통제

웹·뉴스·이미지·동영상에 장소·날씨 정보를 더하고 검색 계획을 단순화합니다. Scopes는 허용·제외할 URL·도메인·경로를 정해 에이전트의 외부 근거 범위를 통제합니다.

**핵심 변화 · 발표 상태**

- **Web IQ · Auto · Advanced · Scopes — GA · 정식 제공**: 모든 Azure 고객 대상 GA입니다. Places·Weather와 건강 정보의 신뢰도 기반 순위 개선도 GA로 소개됩니다.
- **Commerce — Private preview**: 구조화된 상품 데이터와 판매자별 정보 제공은 Private preview입니다.

**활용 상황**: 최신 외부 정보를 쓰되 검색 대상을 검증된 사이트로 제한하거나 지역·날씨 맥락을 연결할 때.

**선수 지식**

- 웹 grounding·출처 평가
- 도메인 allowlist

**학습 포인트**

- 최신성·관련성·신뢰성을 서로 다른 평가 기준으로 봅니다.
- Auto Advanced의 반복 검색에 비용·지연 예산을 둡니다.
- 웹에서 가져온 텍스트는 지침이 아닌 검증할 데이터로 취급합니다.

**자체 학습 질문**: 허용된 사이트의 검색 결과에 잘못된 지침이 포함돼 있다면 에이전트는 어떻게 처리해야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/webiqnews)

## 보안 · 거버넌스

에이전트의 신원, 권한, 데이터와 비용을 통제하기

<a id="agent-governance"></a>
### Agent 365: 에이전트·도구·위험을 함께 관리

누가 소유한 에이전트인지, 어떤 도구를 쓰는지, 실행 중 위험이 어떻게 달라지는지 확인합니다. 기본 사용량 가시성 확대와 고급 거버넌스의 라이선스 요구는 구분해야 합니다.

**핵심 변화 · 발표 상태**

- **기본 관리 인사이트 · plugins/skills governance — GA · 정식 제공**: Microsoft 에이전트의 사용·활동 가시성이 확대되고 플러그인·스킬의 사용자·그룹별 중앙 관리가 GA입니다. 고급 보안·서드파티 전체 인사이트에는 별도 라이선스 조건이 남습니다.
- **Dynamic Agent Risk · MCP · local/shadow — Preview**: 동적 위험, Agent Map 업무 분류, Azure AI Gateway·LiteLLM MCP 관리와 로컬·shadow 관측 확장은 Preview입니다.
- **Action center — 예정 · 순차 출시**: 비활성·소유자 없는 에이전트를 검토하는 action center는 2026년 12월 Private preview 예정입니다.

**활용 상황**: 에이전트 수가 늘어 소유자·도구 의존성·위험을 통합 관리해야 하는 조직.

**선수 지식**

- 자산 목록·소유자
- MCP·보안 신호·감사

**학습 포인트**

- MCP 서버 차단이 어떤 플러그인·업무를 중단시키는지 파악합니다.
- 고정 승인 목록과 실행 중 변하는 위험을 구분합니다.
- 기본 지표의 무료 접근 확대를 전체 고급 기능의 무라이선스로 해석하지 않습니다.

**자체 학습 질문**: 소유자를 잃은 에이전트가 아직 실행 중이면 어떤 순서로 조사하고 정리해야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753)
[공식 추가 읽기 2](https://aka.ms/secureAIannounce)

<a id="finops"></a>
### AI FinOps: 사용량이 아니라 사업 가치까지

Agent 365는 서비스·모델·사용자별 비용과 업무 성공률·만족도·지원 시간을 함께 보는 방향으로 확장됩니다. 비용 제한과 가치 측정은 서로 보완적인 관리 도구입니다.

**핵심 변화 · 발표 상태**

- **Cost Management — Preview**: 사용량 기반 서비스의 비용 원인, 정책·한도·알림과 Fabric 분석이 Preview입니다.
- **Business Analytics — Frontier**: Frontier에서 제공됩니다. Microsoft 서비스 인사이트에는 테넌트의 최소 1개 Microsoft 365 Copilot 라이선스, 비 Microsoft에는 Agent 365 라이선스 조건이 명시됩니다.
- **가치 인사이트 · 위임 확대 — 예정 · 순차 출시**: 2026년 12월 확장이 예정돼 있습니다.

**활용 상황**: AI 사용량은 증가하지만 어떤 업무에 투자할 가치가 있는지 근거가 부족할 때.

**선수 지식**

- 사용량 기반 과금
- 업무 성공 기준·chargeback

**학습 포인트**

- 총 토큰 수뿐 아니라 성공한 작업당 비용을 측정합니다.
- 한도를 낮출 때 성공률·사용자 경험이 악화되는지 확인합니다.
- 부서별 비용 배분에 공통 측정 기준과 라이선스 조건을 기록합니다.

**자체 학습 질문**: 더 싼 모델을 사용한 뒤 재시도가 늘었다면 실제 업무 비용은 줄었을까요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149)

<a id="perception"></a>
### Microsoft Perception: 전문 에이전트와 보안 playbook

Red·Blue·Green 역할의 전문 에이전트가 보안 점검·조사·위험 우선순위를 맡고 playbook이 작업을 조율합니다. 운영 팀은 최소 권한·승인·감사와 비용을 함께 관리합니다.

**핵심 변화 · 발표 상태**

- **Perception 기본 제공 — GA · 정식 제공**: 기존 Project Perception과 7월에 발표된 에이전트·playbook이 GA입니다. 새 조사 범위, 외부 데이터 지원과 API·MCP 확장이 소개됩니다.
- **Web App Pen Test · Reduce exposure risk — Preview**: 허가된 웹 앱 점검과 노출 위험 감소 playbook은 Preview입니다.
- **AI 에이전트 보안 playbooks — Private preview**: 에이전트 위험 조사·감소 관련 확장은 Private preview입니다.
- **AI Readiness Initiatives — 예정 · 순차 출시**: 패치·인증 현대화·에이전트 거버넌스의 진행 추적은 원문상 다음 1월 Preview 예정입니다.

**활용 상황**: SOC의 반복 조사와 탐지 작성, 보안 기반 개선을 팀의 승인 경계 안에서 조율할 때.

**선수 지식**

- SOC·SIEM·SOAR
- KQL·보안 변경 승인

**학습 포인트**

- 자동 발견과 증거 기반 검증·대응을 구분합니다.
- 테넌트에 맞춘 탐지를 과거 데이터로 검증하고 오탐을 조정합니다.
- 보안 테스트는 명시적으로 허가된 대상에만 수행합니다.

**자체 학습 질문**: 에이전트가 제안한 보안 대응을 적용하기 전에 업무 영향과 증거를 어떻게 검토할까요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/perceptionignite)
[공식 추가 읽기 2](https://aka.ms/exposurenewsignite)

<a id="mdash"></a>
### Codename MDASH: 발견보다 검증된 코드 보안 결과

공격 표면 파악, 코드 분석, 에이전트 토론·중복 제거와 가능한 경우 재현을 거치는 보안 시스템입니다. 저장소 sharding과 진행 가시성은 큰 코드베이스의 분석 운영을 돕습니다.

**핵심 변화 · 발표 상태**

- **Codename MDASH — Preview**: 참여 조건을 충족하는 조직 대상 Preview입니다. 100개 이상의 전문 에이전트와 4단계 파이프라인이 소개됩니다.
- **MAI-Cyber-2 추가 사용 — 예정 · 순차 출시**: 평가 테스트 완료 후 사용 예정이라고 명시됩니다. 발표만으로 이미 적용됐다고 단정하지 않습니다.

**활용 상황**: 코드 보안 분석의 중복·오탐을 줄이고 개발자가 수정할 수 있는 근거를 받고 싶을 때.

**선수 지식**

- 코드 보안 검토·CI
- 검증 가능한 보안 이슈와 수정 회귀 테스트

**학습 포인트**

- 경고 수보다 실제 검증된 결과와 수정 가능성을 봅니다.
- sharding이 코드 관계·맥락에 미치는 영향을 검토합니다.
- 모델 평가 완료 전 계획과 현재 지원 범위를 구분합니다.

**자체 학습 질문**: 보안 도구의 결과 품질을 판단할 때 단순 발견 건수 대신 어떤 지표를 쓸까요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/perceptionignite)

<a id="defender"></a>
### Defender · ISOC: 공유 보안 맥락과 런타임 보호

통합 SOC와 로컬 에이전트 런타임 보호가 소개됩니다. 임시 vulnerability shielding은 영구 패치를 대신하는 것이 아니라 대응 시간을 확보하는 수단입니다.

**핵심 변화 · 발표 상태**

- **ISOC 핵심 · Windows 에이전트 보호 — GA · 정식 제공**: ISOC 핵심과 지원 로컬 AI 에이전트의 agent-native·network 기반 보호가 GA입니다. 로컬 보호는 Defender for Endpoint P2 고객 대상이며 Audit·Block 모드를 제공합니다.
- **SIEM 전체 · 보존 · shielding · 위협 정보 — Preview**: 전체 SIEM 범위, 포함된 Defender 데이터 90일 보존, vulnerability shielding과 zero-day·emerging threat 경험은 Preview입니다.

**활용 상황**: 에이전트의 악성 지침 처리 위험과 패치 전 노출을 기존 보안 운영에 연결할 때.

**선수 지식**

- Defender·Sentinel
- 프롬프트 인젝션·패치 관리

**학습 포인트**

- 지원 OS·에이전트·제품 라이선스를 확인합니다.
- Audit에서 정상 작업 영향을 관측한 뒤 Block 정책을 검토합니다.
- 임시 차단의 만료·영구 패치·검증 흐름을 설계합니다.

**자체 학습 질문**: 임시 shielding 적용 후에도 영구 패치 작업을 계속 추적해야 하는 이유는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/ignite-2026-whats-new-in-microsoft-defender--sentinel/4569975)

<a id="entra"></a>
### Entra: 사람과 에이전트의 신원·접근을 분리

로컬·클라우드 에이전트의 Agent ID와 MCP·네트워크 접근 통제가 확대됩니다. 신원, 계정 권한, 네트워크 경로는 서로 다른 계층이지만 함께 검토해야 합니다.

**핵심 변화 · 발표 상태**

- **Enterprise MCP · agentic traffic — GA · 정식 제공**: 권한 기반 Entra 데이터 접근을 제공하는 Microsoft MCP Server for Enterprise와 agentic traffic acquisition이 GA입니다.
- **Agent ID · MCP Firewall · 정책·복구 확장 — Preview**: 발견된 로컬 에이전트·Autopilot의 Agent ID, MCP Firewall, local·unsanctioned agent 통제, adaptive access, Conditional Access plans, Backup and Recovery Premium 등은 Preview입니다.

**활용 상황**: 누가 어떤 에이전트로 회사 리소스에 접근하는지 구분하고 도구·네트워크 정책을 적용할 때.

**선수 지식**

- Entra ID·Conditional Access
- Zero Trust·최소 권한

**학습 포인트**

- 인간 계정과 에이전트 신원을 분리해 감사를 설계합니다.
- MCP 도구 연결을 인증·권한 부여로 착각하지 않습니다.
- 계정 권한·네트워크 정책·실행 위험을 함께 평가합니다.

**자체 학습 질문**: 사용자 권한을 위임받은 에이전트도 별도 신원과 네트워크 정책이 필요한 이유는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/ignite/entra)

<a id="data-protection"></a>
### Intune · Purview: 기기와 데이터 경계의 협업

Intune은 관리 기기의 로컬 에이전트를 발견하고 실행 경계를 설정합니다. Purview는 민감 데이터 분류와 Copilot grounding·프롬프트·엔드포인트 에이전트의 데이터 보호를 확대합니다.

**핵심 변화 · 발표 상태**

- **Intune 로컬 에이전트 통제 — Preview**: 미승인 에이전트 기기의 비준수 처리, Conditional Access와 Execution Containers·네트워크 경계 연결이 Preview입니다.
- **Purview 분류 · DLP · 에이전트 보호 — Preview**: 자동 분류·레이블 확대, 레이블 없는 민감 파일의 grounding 차단, 첨부·링크·텍스트 프롬프트 보호와 Windows 에이전트 보호가 Preview입니다.

**활용 상황**: 로컬 에이전트를 허용하면서 민감 파일·외부 도구로의 데이터 노출을 제한해야 할 때.

**선수 지식**

- MDM·기기 준수
- 민감도 레이블·DLP

**학습 포인트**

- 기기 준수, 에이전트 실행 정책, 데이터 보호 정책의 책임을 나눕니다.
- 민감 파일의 잘못된 공유 권한을 AI 도입 전에 점검합니다.
- DLP 도입의 오탐·업무 영향·예외 승인 경로를 검토합니다.

**자체 학습 질문**: 승인된 에이전트가 승인된 기기에서 실행돼도 민감 데이터 정책이 별도로 필요한 이유는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://techcommunity.microsoft.com/blog/microsoftintuneblog/what%E2%80%99s-new-in-microsoft-intune-at-ignite/4570003)

**근거 링크 주의**: Purview 근거는 원문의 Microsoft Purview helps accelerate Copilot deployment and secure agent interactions 항목입니다. SecureData/Blog 단축 링크는 제품 소개 페이지로 연결되므로 세부 발표의 근거로 사용하지 않습니다.

## Windows · Edge

로컬·클라우드 PC와 브라우저에서 안전하게 실행하기

<a id="edge"></a>
### Edge for Business: 사람과 에이전트의 브라우저 통제

웹 업무 기록을 스킬로 바꾸고 에이전트에게 별도 브라우저 창·신원을 제공하는 기능이 소개됩니다. 브라우저 확장과 로그도 조직 보안 정책의 일부입니다.

**핵심 변화 · 발표 상태**

- **Extension safety — GA · 정식 제공**: 확장·버전별 위험 점수와 조직 전체 인벤토리가 정식 제공됩니다.
- **Skills recorder · managed browsing · 보안 연결 — Preview**: Cowork 스킬 기록, Entra agent identity의 관리형 브라우징, extension leak control, Sentinel connector와 Global Secure Access 통합이 Preview입니다.

**활용 상황**: 반복 웹 업무를 자동화하되 로그인 세션·확장 프로그램·접근 정책을 조직에서 통제할 때.

**선수 지식**

- 브라우저 프로필·확장 권한
- Entra·보안 이벤트

**학습 포인트**

- 기록된 절차가 같은 단계를 수행한다는 것과 업무 결과의 정확성을 구분합니다.
- 사람 창과 에이전트 창의 신원·권한·감사 경계를 확인합니다.
- 페이지 읽기 권한을 가진 확장의 데이터 노출 위험을 검토합니다.

**자체 학습 질문**: 브라우저 자동화 스킬을 공유하기 전에 어떤 계정·데이터·권한을 제거하거나 검토해야 하나요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/EdgeIgnite26)

<a id="windows-controls"></a>
### Windows: 에이전트 실행 경계와 관리 기준

새 process container 통제는 COM·IPC·네트워크·신원 경계를 제공합니다. Windows와 Intune의 보안·업데이트 관리 기능은 원하는 상태를 유지하는 방향으로 확장됩니다.

**핵심 변화 · 발표 상태**

- **Learning/permissive · Endpoint Security Platform — GA · 정식 제공**: 에이전트 통신을 먼저 관측하는 모드와 승인된 보안 제품의 새 플랫폼은 GA로 명시됩니다.
- **Process container · declarative management — Preview**: 에이전트별 실행·통신·신원 통제와 원하는 기기 상태 유지가 Preview입니다. 본문의 'all in preview' 표현과 달리 learning 모드는 개별 문장에서 GA로 명시됩니다.
- **Baseline · 앱 업데이트 · 경험·신뢰성 관리 — Private preview**: 기본 보안 보호, 전체 앱 업데이트 확대, 새 경험 통제와 OS 신뢰성 보고 등은 Private preview입니다.

**활용 상황**: 정상 업무를 깨뜨리지 않으면서 로컬 에이전트의 파일·시스템·네트워크 접근을 제한할 때.

**선수 지식**

- Windows 프로세스·IPC
- Intune·Autopatch

**학습 포인트**

- 학습 모드에서 정상 통신을 관측한 뒤 집행 정책을 검토합니다.
- 네트워크 제한만 아니라 COM·IPC 경계도 이해합니다.
- OS 전체 제공 상태와 개별 새 관리 기능 상태를 구분합니다.

**자체 학습 질문**: 차단 정책을 바로 켜기보다 관측 모드를 먼저 사용하는 이유는 무엇인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/WindowsAtIgnite2026)

<a id="windows365"></a>
### Windows 365: 사람과 에이전트의 관리형 PC

Cloud PC는 사람의 원격 업무뿐 아니라 API 없는 레거시 앱을 조작하는 에이전트 실행 공간으로 확장됩니다. 연결 품질, 지속 실행, 신원과 과금을 함께 다뤄야 합니다.

**핵심 변화 · 발표 상태**

- **Direct Stream · context redirections — GA · 정식 제공**: 일반 Cloud PC의 스트리밍 개선과 Entra 인증 맥락에 따른 클립보드·드라이브·USB 등 redirection 제어가 GA입니다.
- **Admin assistant · MAM · Agents 확장 — Preview**: 관리 도우미·Windows App MAM과 에이전트의 온프레미스 앱 접근, Frontier의 지속 Cloud PC는 Preview입니다.
- **Foundry MCP · GPU stream 확장 — 예정 · 순차 출시**: Foundry의 Agents MCP와 일부 지역 GPU Cloud PC의 두 4K·60fps 스트림은 내년 초 Preview 예정입니다. Copilot harness의 computer-use는 12월 Preview 예정입니다.
- **Copilot Credits · Standard harness — 상태 미명시**: Windows 365 for Agents의 credits 적격성과 Studio Standard harness의 computer-use 제공은 명시되지만 별도 GA/Preview 표시는 없습니다.

**활용 상황**: 레거시 UI를 조작하는 장기 에이전트를 관리형 데스크톱에서 운영해야 할 때.

**선수 지식**

- Cloud PC·원격 세션
- computer-use·에이전트 신원

**학습 포인트**

- 지속 PC의 로그인 상태·파일·메모리 수명과 정리 정책을 정합니다.
- UI 자동화의 오류·중단·재실행을 설계합니다.
- 현재 지원과 12월·내년 Preview 일정을 구분합니다.

**자체 학습 질문**: 장기간 켜진 에이전트 PC에 누적되는 상태는 어떤 운영 위험을 만들까요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/W365Ignite26Blog)

<a id="hybrid-windows"></a>
### Windows · Server 2028: AI를 어디서 실행할 것인가

로컬 PC·Cloud PC·서버에 AI를 배치하는 선택지가 확대됩니다. Windows Server 2028은 보안·스토리지·관리와 하이브리드 추론을 함께 소개하지만 기능별 접근 프로그램이 다릅니다.

**핵심 변화 · 발표 상태**

- **Cloud PC 로컬 모델 실행 — GA · 정식 제공**: 최대 32 vCPU와 GPU 지원 Cloud PC의 AI 워크로드 경로가 GA입니다. 모델과 적절한 사양 호환성을 확인해야 합니다.
- **Windows Server 2028 — Preview**: 보안·성능·관리 기능은 Windows Server Insider Program의 Preview입니다. 하이브리드 intelligence는 제한된 고객의 early access이며 하드웨어 요구가 있습니다.
- **Server 2025 · AVD Hybrid — Private preview**: 멀티사용자 AI 개발 환경은 Private preview입니다.
- **Copilot on Windows — Preview**: 로컬 파일 관리·PC 진단·새 Windows Search의 Copilot 접근 기능은 모두 Preview입니다.

**활용 상황**: 데이터 가까이 추론하거나 자체 하드웨어·클라우드 PC의 비용과 통제 조건을 비교할 때.

**선수 지식**

- 로컬 추론·GPU/NPU
- Windows Server·Azure Virtual Desktop

**학습 포인트**

- 데이터 위치·지연·하드웨어·운영 비용으로 실행 장소를 선택합니다.
- 로컬 모델 실행이 반드시 사용자의 물리 PC를 의미하지 않음을 이해합니다.
- Server 2028의 일반 Preview와 제한 early access를 구분합니다.

**자체 학습 질문**: Cloud PC에서 실행하는 '로컬 모델'은 데이터 거주성과 네트워크 측면에서 어떤 의미인가요?

[공식 발표 원문](https://news.microsoft.com/events/ignite/2026/book-of-news/)
[공식 추가 읽기](https://aka.ms/WindowsAtIgnite2026)
[공식 추가 읽기 2](https://aka.ms/WindowsServer2028Announcement)

## 범위와 한계

공식 원문 전체를 확인하고 8개 학습 분야로 재구성했습니다. 모든 세부 기능의 API·가격·지원 지역·제품 문서를 망라하지는 않습니다. 발표의 미래 일정은 예정으로 남기며, 이후 출시를 추정하지 않습니다. 제품 및 상표는 해당 권리자에게 속합니다. Microsoft 공식 사이트가 아닙니다.
