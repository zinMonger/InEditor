# 인증 서비스 설정 가이드

## 개요

현재 프론트엔드에서 localStorage를 사용하여 회원가입/로그인을 처리하고 있습니다. 백엔드가 준비되면 설정만 변경하여 API를 사용할 수 있습니다.

## 현재 모드: localStorage (프론트엔드 자체 처리)

회원정보는 브라우저의 localStorage에 저장됩니다:

- 키: `indoorgml_users` - 사용자 목록
- 키: `indoorgml_token` - 현재 사용자 토큰
- 키: `indoorgml_current_user` - 현재 사용자 정보

## 백엔드 연동 방법

### 방법 1: 환경변수 사용 (권장)

`.env` 파일을 생성하거나 수정:

```env
# API 기본 URL 설정
VITE_API_BASE_URL=http://localhost:5757/api

# localStorage 사용 안 함 (API 사용)
VITE_USE_LOCAL_STORAGE=false
```

### 방법 2: 코드에서 직접 변경

`src/services/authService.js` 파일을 열어서:

```javascript
// 이 부분을 수정
let USE_LOCAL_STORAGE = false; // true → false로 변경
```

### 방법 3: 런타임에 변경 (개발용)

```javascript
import { setAuthMode } from "./services/authService";

// API 모드로 변경
setAuthMode(false);

// localStorage 모드로 변경
setAuthMode(true);
```

## API 엔드포인트

백엔드가 준비되면 다음 엔드포인트를 구현해야 합니다:

- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `GET /api/auth/me` - 현재 사용자 정보 조회 (인증 필요)

## 주의사항

⚠️ **보안**: 현재 localStorage 모드에서는 비밀번호가 평문으로 저장됩니다. 이는 개발/테스트 목적으로만 사용해야 하며, 프로덕션 환경에서는 반드시 백엔드 API를 사용해야 합니다.

## 파일 구조

```
src/
├── services/
│   └── authService.js    # 인증 서비스 (로컬/API 모드 전환)
├── pages/
│   ├── LoginPage.jsx     # 로그인 페이지
│   └── RegisterPage.jsx  # 회원가입 페이지
└── context/
    └── AuthContext.jsx   # 인증 상태 관리
```

## 테스트

1. **회원가입 테스트**

   - `/register` 페이지에서 새 계정 생성
   - 브라우저 개발자 도구 → Application → Local Storage에서 `indoorgml_users` 확인

2. **로그인 테스트**

   - 생성한 계정으로 로그인
   - 대시보드 접근 확인

3. **API 모드 전환 테스트**
   - `.env` 파일에 `VITE_USE_LOCAL_STORAGE=false` 설정
   - 개발 서버 재시작
   - API 호출 확인
