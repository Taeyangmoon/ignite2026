# Ignite 2026 한국어 학습 사이트

[Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/)를 바탕으로 독립적으로 작성한 한국어 학습 자료와 정적 사이트입니다. 공식 발표는 2026년 11월 17~20일 행사 기준, 원문 확인일은 2026년 11월 30일입니다.

## 자료

- [전체 한국어 학습 가이드](docs/study-guide.md): 핵심 변화, 기능별 GA·Preview·Frontier·예정 상태, 활용 상황, 선수 지식, 학습 포인트와 자체 학습 질문
- [콘텐츠 원본](content/lessons.json): 8개 분야, 역할별 학습 순서, 용어와 공식 근거 링크
- 사이트: 기술 분야·발표 상태·키워드 검색, 브라우저 내 진행률 저장, 직접 링크, Markdown 다운로드와 인쇄/PDF 페이지

자료와 사이트는 같은 JSON으로 생성됩니다. JavaScript가 없어도 전체 자료를 읽을 수 있으며 검색과 진행률 저장만 비활성화됩니다. 외부 폰트·분석·추적 서비스는 사용하지 않습니다. 진행률은 서버로 보내지 않고 해당 브라우저의 localStorage에만 저장합니다.

## 로컬 실행

Node.js 22 이상과 Python 3이 있으면 추가 패키지 설치 없이 실행합니다.

```sh
npm test
npm run build
python3 -m http.server 8000 --directory _site
```

`http://localhost:8000`을 엽니다. `_site/index.html`을 `file://`로 직접 열면 브라우저의 fetch 제한 때문에 검색을 쓸 수 없습니다.

`content/lessons.json` 수정 후 `npm run build`로 `docs/study-guide.md`도 갱신하고 함께 커밋합니다. 생성된 `_site/`는 커밋하지 않습니다.

```sh
npm run check:links
```

이 명령은 공식 근거 URL의 HTTP 응답과 리다이렉트를 검사합니다. 로그인·봇 차단으로 확인하지 못한 링크도 실패로 보고하므로 원문 링크 자체와 접근 제한을 구분해 검토합니다.

## GitHub Pages 배포

[Pages 워크플로](.github/workflows/pages.yml)는 `main`의 push와 수동 실행으로 테스트·빌드 후 `_site/`를 배포합니다. 작업 브랜치에서 커밋한 결과를 보호되지 않은 `main`에 fast-forward로 업로드할 수 있으며, 원격 이력이 바뀌면 강제 덮어쓰지 않습니다.

1. 저장소 Settings → Pages → Build and deployment에서 **GitHub Actions**를 선택합니다.
2. `github-pages` environment의 배포 브랜치 정책에서 배포하려는 브랜치를 허용합니다.
3. Actions에서 워크플로의 성공과 Pages 설정의 실제 URL을 확인합니다.

비공개 저장소는 Pages를 지원하는 요금제가 필요합니다. 지원하지 않는 경우에는 권한 있는 사용자의 공개 전환 승인 또는 요금제 변경이 필요하며 워크플로만 추가해도 게시되지는 않습니다. 배포 전에는 예상 주소를 성공한 URL로 간주하지 않습니다.

현재 저장소는 사용자 승인에 따라 공개로 전환했습니다. 이후 `main`에 콘텐츠·사이트 변경을 업로드하면 같은 워크플로로 갱신됩니다.

- [게시된 학습 사이트](https://taeyangmoon.github.io/ignite2026/)
- [인쇄/PDF용 학습 자료](https://taeyangmoon.github.io/ignite2026/guide.html)
- [배포 워크플로 실행 기록](https://github.com/Taeyangmoon/ignite2026/actions/workflows/pages.yml)

## 콘텐츠 정책과 한계

원문 전체를 확인하고 Azure, 데이터·Fabric, Foundry, GitHub, Copilot, Microsoft IQ, 보안, Windows·Edge의 학습 흐름으로 재구성했습니다. 모든 세부 기능의 API·가격·지역·라이선스를 망라하지 않습니다. 원문은 그대로 복제하지 않고 한국어 설명과 자체 학습 질문을 작성했으며 항목마다 원문에 수록된 공식 링크를 연결합니다.

각 항목의 **공식 발표 원문**은 Book of News로 연결합니다. 원문에 실린 일부 단축 링크는 다른 기사나 일반 제품 페이지로 이동해 해당 항목에서 제외하고 주의를 기록했습니다. Fabric Community의 2개 추가 읽기는 자동 HTTP 검증에서 403 또는 본문 미표시가 발생했습니다. 이 추가 링크를 읽지 못해도 Book of News의 해당 발표 본문으로 학습 내용을 확인할 수 있습니다.

상태는 제품 전체가 아닌 개별 기능에 적용합니다. 넓은 소개의 GA 표현과 세부 기능의 Preview가 충돌하면 세부 설명을 우선하고 그 차이를 기록합니다. 발표의 예정 일정과 실제 제공을 구분하며, 상태가 없는 항목은 추정하지 않습니다. 실제 도입 전 해당 제품의 최신 문서·테넌트·지역·라이선스·참여 프로그램·과금을 확인하세요.

Microsoft와 제휴하지 않은 비공식 자료입니다. 제품명·상표는 해당 권리자에게 속합니다.
