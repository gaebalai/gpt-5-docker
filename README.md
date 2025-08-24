# Mini CRM (gpt-5-docker)

사내 미니CRM(영업리드, 프로젝트, 활동관리)

- 프론트엔드: Next.js(App Router, TypeScript, Tailwind CSS)
- API: hono.js (TypeScript)
- DB/ORM: MySQL 8 + Prisma
- 인증: email/password (bcrypt) + JWT(HttpOnly Cookie, SameSite=Lax)

## 퀵스타트

전제조건: Docker/Docker Compose 설치완료상태

1) 환경변수 확인(선택사항)

```
cp .env.example .env
```

2) 기동(최초 실행시 DB스카마 생성과 시드 데이터투입까지 자동 실행됨)

```
docker compose up --build -d
```

최초 실행 시 `api` 서비스 기동 과정에서 아래 순서가 자동으로 실행됩니다:

1. `prisma generate`
2. `migrate deploy` (만약, 마이그레이션이 없다면 `db push`)
3. `seed` 실행

3) 접속방법

- Web: http://localhost:3000
- API: http://localhost:8787

로그인예시 (seed 데이터 기준):

- Email: `admin@example.com`
- Password: `password123`

로그아웃은 화면 우측 상단의 'Logout'버튼을 클릭하면 됩니다.

## 테스트

- API 테스트: Vitest + supertest
- E2E 테스트: Playwright

### API 테스트

```
docker compose up -d db
cd apps/api
npm install
npx prisma generate
npx prisma migrate deploy || npx prisma db push
npm run prisma:seed
npm test
```

### E2E 테스트(Web + API시작 후)

```
docker compose up -d --build
cd apps/web
npm install
npx playwright install --with-deps
npm test
```

### 스크린샷 얻기

```
cd apps/web
npx playwright test screenshots.spec.ts
# 출력: docs/screenshots/*.png
```

## 디렉토리

```
gpt-5-docker/
  apps/
    api/  # Hono + Prisma + Vitest(supertest) + seed
    web/  # Next.js (App Router) + Tailwind + Playwright
  docker-compose.yml
```

자세한 것은 `apps/*/README`(나중에 추가)를 봐 주세요.
