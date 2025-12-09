# IndoorGML-Editor React 버전

## React 프로젝트 설정

이 프로젝트는 React + Vite + DaisyUI + MongoDB로 구성되어 있습니다.

## 설치 및 실행

### 1. MongoDB 설치 및 실행

MongoDB가 설치되어 있어야 합니다. MongoDB를 설치하지 않은 경우:

- [MongoDB Community Edition 다운로드](https://www.mongodb.com/try/download/community)
- 또는 Docker를 사용: `docker run -d -p 27017:27017 --name mongodb mongo`

MongoDB가 실행 중인지 확인:

```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### 2. 환경 변수 설정 (선택사항)

`.env` 파일을 생성하여 MongoDB URI와 JWT 시크릿을 설정할 수 있습니다:

```env
MONGODB_URI=mongodb://localhost:27017/indoorgml-editor
JWT_SECRET=your-secret-key-change-in-production
```

기본값은 `mongodb://localhost:27017/indoorgml-editor`입니다.

### 3. 의존성 설치

```bash
npm install
```

### 4. 개발 서버 실행

**백엔드 서버 (Express + MongoDB):**

```bash
npm start
```

백엔드 서버는 `http://127.0.0.1:5757`에서 실행됩니다.

**프론트엔드 서버 (React + Vite):**

```bash
npm run dev
```

프론트엔드 서버는 `http://localhost:3000`에서 실행됩니다.

### 3. 프로덕션 빌드

```bash
npm run build
```

### 4. 빌드 미리보기

```bash
npm run preview
```

## 프로젝트 구조

```
프로젝트 루트/
├── src/
│   ├── pages/
│   │   ├── LoginPage.jsx      # 로그인 페이지
│   │   ├── RegisterPage.jsx   # 회원가입 페이지
│   │   └── Dashboard.jsx      # 대시보드 페이지
│   ├── components/
│   │   └── ProtectedRoute.jsx # 보호된 라우트 컴포넌트
│   ├── context/
│   │   └── AuthContext.jsx    # 인증 상태 관리
│   ├── App.jsx                # 메인 App 컴포넌트
│   ├── main.jsx               # React 진입점
│   └── index.css               # 전역 스타일 (Tailwind CSS)
├── config/
│   └── database.cjs            # MongoDB 연결 설정
├── models/
│   └── User.cjs                # 사용자 모델
├── routes/
│   └── auth.cjs                # 인증 라우트 (회원가입, 로그인)
└── app.cjs                      # Express 서버
```

## 기술 스택

### 프론트엔드

- **React 18**: UI 라이브러리
- **Vite**: 빌드 도구 및 개발 서버
- **React Router**: 라우팅
- **Tailwind CSS**: 유틸리티 CSS 프레임워크
- **DaisyUI**: Tailwind CSS 컴포넌트 라이브러리

### 백엔드

- **Express.js**: 웹 서버 프레임워크
- **MongoDB**: 데이터베이스
- **Mongoose**: MongoDB ODM
- **bcryptjs**: 비밀번호 해싱
- **jsonwebtoken**: JWT 토큰 생성 및 검증

## 주요 기능

### 인증 시스템

- ✅ 회원가입 (이메일, 비밀번호, 이름)
- ✅ 로그인 (이메일, 비밀번호)
- ✅ JWT 토큰 기반 인증
- ✅ 보호된 라우트 (ProtectedRoute)
- ✅ 인증 상태 관리 (Context API)
- ✅ 자동 로그인 (토큰 유효성 검사)

### 페이지

- **로그인 페이지**: 이메일/비밀번호로 로그인
- **회원가입 페이지**: 새 계정 생성
- **대시보드**: 로그인 후 접근 가능한 메인 페이지

### 보안 기능

- 비밀번호 해싱 (bcrypt)
- JWT 토큰 인증
- 입력 유효성 검사
- 에러 처리

## API 엔드포인트

### 인증 API (`/api/auth`)

- `POST /api/auth/register` - 회원가입

  ```json
  {
    "name": "사용자 이름",
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - 로그인

  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `GET /api/auth/me` - 현재 사용자 정보 조회 (인증 필요)
  - 헤더: `Authorization: Bearer <token>`

## 사용 방법

1. **회원가입**

   - `/register` 페이지에서 새 계정 생성
   - 이메일, 비밀번호(최소 6자), 이름 입력

2. **로그인**

   - `/login` 페이지에서 이메일과 비밀번호로 로그인
   - 로그인 성공 시 JWT 토큰이 localStorage에 저장됨

3. **대시보드 접근**
   - 로그인 후 `/dashboard` 페이지로 자동 이동
   - 보호된 라우트로, 로그인하지 않으면 접근 불가

## 다음 단계

1. ✅ 회원가입/로그인 기능 구현 완료
2. ✅ MongoDB 연동 완료
3. ✅ 인증 상태 관리 완료
4. ✅ 보호된 라우트 구현 완료
5. 기존 에디터 기능을 React 컴포넌트로 마이그레이션
6. 프로젝트 관리 기능 추가
