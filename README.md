# GYEOT App

휴대폰 화면에서 쓰는 GYEOT 웹앱입니다.

| 항목            | 내용                                        |
| --------------- | ------------------------------------------- |
| 패키지 매니저   | **pnpm** (`packageManager`: `pnpm@10.20.0`) |
| 빌드 도구       | Vite 8                                      |
| 언어            | TypeScript                                  |
| UI              | React 19                                    |
| 라우팅          | React Router 8 (`createBrowserRouter`)      |
| 스타일          | vanilla-extract                             |
| 서버 상태       | TanStack Query                              |
| 클라이언트 상태 | Zustand Vanilla Store (`createStore`)       |
| HTTP            | Axios                                       |
| 검증            | Zod                                         |

> npm / yarn 대신 **반드시 pnpm**을 사용하세요.

스타일 작성은 [vanilla-extract 가이드](./docs/vanilla-extract.md)를 따릅니다.

---

## 빠른 시작

```bash
pnpm install

# 환경 변수 (최초 1회)
cp .env.example .env   # Windows: copy .env.example .env

pnpm dev
```

기본 주소: `http://localhost:3000`

### 환경 변수

| 변수                | 설명         | 예시   |
| ------------------- | ------------ | ------ |
| `VITE_API_BASE_URL` | API Base URL | `/api` |

`/api` 요청은 Vite 프록시가 `http://localhost:8080`으로 넘깁니다. 서버 주소가 정해지면 `vite.config.ts`의 `server.proxy`를 바꿉니다.

---

## 스크립트

| 명령                 | 설명                            |
| -------------------- | ------------------------------- |
| `pnpm dev`           | Vite 개발 서버                  |
| `pnpm build`         | TypeScript 검사 + 프로덕션 빌드 |
| `pnpm preview`       | 빌드 결과 미리보기              |
| `pnpm lint`          | ESLint                          |
| `pnpm format`        | Prettier 포맷 적용              |
| `pnpm format:check`  | Prettier 검사만                 |
| `pnpm test`          | Vitest 한 번 실행               |
| `pnpm test:watch`    | Vitest watch 모드               |
| `pnpm test:coverage` | 커버리지 리포트                 |

---

## 프로젝트 형태

소규모~중소규모를 가정한 **기능 중심 구조**입니다.  
Feature-Sliced Design은 사용하지 않습니다.

```text
src/
├── app/                 # 앱 진입 조립
│   ├── App.tsx
│   ├── router.tsx
│   └── providers.tsx    # QueryClient, ErrorBoundary, Toaster
├── pages/               # URL 단위 화면 (조합만)
├── features/            # 도메인 기능 (필요할 때 추가)
├── components/
│   ├── ui/              # Button, ErrorState …
│   └── layout/          # AppLayout, BottomNavigation
├── api/                 # Axios 인스턴스, 공통 오류, QueryClient
├── stores/              # Zustand Vanilla Store (필요할 때 추가)
├── hooks/
├── styles/              # tokens, reset, typography
├── utils/
├── constants/
├── test/                # setup, MSW handlers, renderWithProviders
└── main.tsx
```

### 계층 역할

| 영역         | 역할                                                                          |
| ------------ | ----------------------------------------------------------------------------- |
| `pages`      | 라우트 화면. API/복잡한 상태 로직을 직접 두지 않고 features·components를 조합 |
| `features`   | 실제 기능. 필요할 때만 `api.ts` / `hooks.ts` / `components/` 분리             |
| `components` | 도메인에 종속되지 않는 공통 UI·레이아웃                                       |
| `api`        | Axios, interceptor, 공통 `ApiError`, QueryClient                              |
| `stores`     | 여러 화면이 공유하는 클라이언트 상태만                                        |

### 의존성 규칙

1. `pages` → features, components, hooks, stores 사용 가능
2. `features` → 공통 components, api, hooks, stores, utils 사용 가능
3. 공통 `components`는 특정 feature를 import하지 않음
4. feature 간 직접 import는 최소화
5. 서버 데이터는 **TanStack Query**, 공유 클라이언트 상태만 **Zustand**
6. 순환 참조 금지 · 불필요한 `index.ts` 남발 금지

### 라우트 (현재)

| 경로 | 페이지 |
| ---- | ------ |
| `/`  | 홈     |
| `*`  | 404    |

하단 탭은 `BottomNavigation`의 `items`와 `constants`의 `ROUTES`에 항목을 추가하면 늘어납니다.  
서브 화면은 라우트 `handle`에 `hideNav: true`를 주면 하단 탭이 숨겨집니다.

### 화면

- 뷰포트는 `width=device-width, initial-scale=1`
- 셸이 화면을 채우고 본문만 스크롤
- 하단 탭, 최소 터치 44px, 본문 최대 너비 720px
- iOS Safari 하단 여백은 `safe-area-inset`

화면을 추가할 때: `pages/...` 컴포넌트 → `constants` `ROUTES` → `app/router.tsx` 등록.

---

## 개발 팁

- 경로 alias: `@/` → `src/`
- 패키지 추가: `pnpm add <pkg>` / 개발 의존성: `pnpm add -D <pkg>`
- 스타일 파일은 `./Foo.css.ts`로 import (Vite `*.css` 모듈 선언과 충돌 방지)
- 색·간격은 `colors` / `vars` 토큰만 사용

---

## PR 올리기 전 필수 사항

1. 본인 브랜치에 **develop**(기본 브랜치)을 Pull 받은 뒤 작업한다.
2. **Push 전** 로컬에서 빌드·테스트가 통과하는지 확인한다.
   - `pnpm build`, `pnpm test`, `pnpm lint`
   - 확인 결과(스크린샷)를 PR에 첨부한다.
3. Merge 시 컨플릭트가 나면 **자체 해결**한다. 리뷰가 끝나면 **self Merge**한다.

### 브랜치 만들 때 필수 사항

**브랜치 룰**

- `develop` 직접 push 금지
- 리뷰어는 **0~1명** 지정하며, 지정한 경우 리뷰를 완료한 후 Merge

**순서**

1. 이슈 생성 후 브랜치 생성
2. `develop` 브랜치 Pull
3. **작업 브랜치가 아닌 `develop`에서** 새 브랜치를 만든다.

### 금지 사항

- `-force` / 강제 푸시 금지
- `develop`으로 직접 Push 금지
- 깃이 꼬이면 담당자와 상의한다. 강제 푸시 대신 재클론·재연결을 우선한다.

### 시크릿 / 환경 파일

다음 파일은 **절대 커밋하지 않는다.**

- `.env`, `.env.local`, `.env.*.local`
- API 키, 토큰, 자격 증명이 들어간 설정 파일

---

## Branch Convention

| 브랜치                   | 역할                             |
| ------------------------ | -------------------------------- |
| `main`                   | 배포 브랜치                      |
| `develop`                | 개발 기본 브랜치 (default)       |
| `{type}/#{Issue Number}` | `develop`에서 파생한 작업 브랜치 |

```
feat/#1
fix/#2
docs/#10
refactor/#6
```

이슈·PR 템플릿은 `.github/`에 있습니다.

---

## 커밋 컨벤션

[Conventional Commits](https://www.conventionalcommits.org/)를 기반으로 한 팀 규칙을 따릅니다.

| Type       | 설명                                             |
| ---------- | ------------------------------------------------ |
| `Feat`     | 새로운 기능 구현                                 |
| `Delete`   | 불필요한 코드나 파일 삭제                        |
| `Mod`      | 코드 및 내부 파일 수정                           |
| `Add`      | feat 이외의 부수적인 코드, 파일, 라이브러리 추가 |
| `Fix`      | 버그 및 오류 해결                                |
| `Chore`    | 버전, 패키지 구조, 함수·변수명 변경 등 작은 작업 |
| `HOTFIX`   | 배포본 긴급 수정                                 |
| `Rename`   | 파일·폴더명 수정                                 |
| `Docs`     | README, Wiki 등 문서 작업                        |
| `Refactor` | 코드 리팩토링                                    |
| `Comment`  | 주석 추가 및 변경                                |
| `Test`     | 테스트 추가·수정                                 |
| `Style`    | 포맷팅만 변경, 로직 변경 없음                    |

```
[type] #Issue Number 제목(작업 내용)

본문 (한 줄로 설명이 가능하면 생략)
```

예시:

```
[Feat] #12 홈 화면 인사말 추가
[Fix] #12 하단 탭 터치 영역 수정
[Chore] #1 Vite React 웹앱 기초 세팅
```

이슈 번호는 있으면 `#12`처럼 붙이고, 없으면 `[Feat] 제목`만 써도 됩니다.

### 커밋 시 자동 검사

`git commit`을 하면 Husky가 두 단계로 검사합니다. 하나라도 실패하면 커밋이 만들어지지 않습니다. 테스트, 타입 검사, 저장소 전체 린트는 이 훅에 없습니다.

**1. 커밋 직전 (`pre-commit`)**

`pnpm lint-staged`가 스테이징된 파일만 검사합니다. 스테이징된 파일이 없으면 통과합니다. 고친 파일은 다시 스테이징합니다.

| 대상              | 검사                            |
| ----------------- | ------------------------------- |
| `*.{ts,tsx}`      | ESLint `--fix`, 이어서 Prettier |
| `*.{json,md,css}` | Prettier                        |

**2. 커밋 메시지 (`commit-msg`)**

`pnpm exec commitlint --edit`가 제목을 검사합니다.

- 형식은 `[Feat] 제목` 또는 `[Feat] #12 제목`입니다.
- 타입은 위 표의 `Feat`, `Delete`, `Mod`, `Add`, `Fix`, `Chore`, `HOTFIX`, `Rename`, `Docs`, `Refactor`, `Comment`, `Test`, `Style`만 됩니다.
- 제목은 100자 이내여야 합니다.
- `bad message`처럼 형식이 다르면 커밋이 중단됩니다.

---

## 라이선스

Private (`package.json` `private: true`)
