# Star War System

이 프로젝트는 Netlify에서 호스팅되는 정적 웹 애플리케이션입니다.

## 🚀 배포 방법

### 1. GitHub에 업로드
```bash
git add .
git commit -m "Initial commit for Netlify deployment"
git push origin main
```

### 2. Netlify 배포
1. [Netlify](https://netlify.com)에 로그인
2. "New site from Git" 클릭
3. GitHub 저장소 선택
4. 빌드 설정:
   - **Build command**: (비워두기)
   - **Publish directory**: `.`
5. "Deploy site" 클릭

### 3. 도메인 설정
- Netlify에서 제공하는 기본 도메인 사용
- 또는 커스텀 도메인 설정 가능

## 📁 프로젝트 구조

```
/
├── index.html              # 메인 로그인 페이지
├── chapt.html              # 챕터 선택 페이지
├── main.html               # 메인 게임 페이지
├── indeX11.html            # 대체 로그인 페이지
├── assets/
│   ├── data/
│   │   └── students.json   # 학생 데이터
│   ├── audio/              # 오디오 파일들
│   ├── images/             # 이미지 파일들
│   ├── js/                 # JavaScript 파일들
│   └── picture/            # 이미지 파일들
├── netlify.toml            # Netlify 설정
├── _redirects              # 리다이렉트 규칙
└── README.md               # 이 파일
```

## 🔧 주요 기능

- **클라이언트 사이드 로그인**: 서버 없이 브라우저에서 로그인 처리
- **학생 데이터 관리**: JSON 파일에서 학생 정보 로드
- **활동 기록**: localStorage에 사용자 활동 저장
- **반응형 디자인**: 다양한 화면 크기에 대응

## 🛠️ 로컬 테스트

```bash
# Python 3
python -m http.server 8000

# 또는 Node.js
npx serve .

# 또는 PHP
php -S localhost:8000
```

그런 다음 브라우저에서 `http://localhost:8000`으로 접속하세요.

## 📝 로그인 정보

테스트용 학생 정보 (assets/data/students.json에서 확인 가능):
- ID: 옥혜리, Password: 0366
- ID: 한아란, Password: 5623
- ID: 고이담, Password: 5172

## 🔒 보안

- 모든 데이터는 클라이언트 사이드에서 처리
- 비밀번호는 평문으로 저장 (실제 운영 시 암호화 권장)
- HTTPS 자동 적용 (Netlify)

## 🚨 주의사항

- 이 프로젝트는 교육용으로 제작되었습니다
- 실제 운영 환경에서는 보안 강화가 필요합니다
- 학생 데이터는 로컬에만 저장되므로 서버 재시작 시 초기화됩니다 