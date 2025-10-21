# 오은주 퍼스널 브랜딩 웹사이트

> "데이터로 학습을 이해하고, AI로 성장을 설계한다"  
> Learn Smarter, Grow Deeper — AI-Powered Education Designer

## 📋 프로젝트 개요

오은주님의 AI 교육 전문성을 감성적으로 전달하는 퍼스널 브랜딩 웹사이트입니다. Modern Artistic Softness 컨셉으로 세련되고 아티스틱하며 부드러운 느낌을 구현했습니다.

### 🎯 핵심 특징

- **Modern Artistic Softness**: 세련되고 아티스틱한 디자인
- **AI 교육 전문성**: DKT, MLOps, 개인화 학습 경험 강조
- **감성적 전달**: 데이터와 감성이 조화된 브랜드 메시지
- **인터랙티브 경험**: 패럴랙스, 타이핑 애니메이션, 커서 효과

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: Soft Navy (#2E3A59)
- **Secondary**: Mauve Purple (#A695BF)
- **Accent**: Pale Gold (#E2CFA9)
- **Base**: Vanilla Beige (#F7F3ED)
- **Highlight**: Warm White (#FAF8F3)

### 타이포그래피
- **Title**: Montserrat (깔끔하고 모던한 산세리프)
- **Body**: Noto Sans KR (한글 가독성이 뛰어난 고딕체)
- **Korean**: Noto Sans KR (한글 최적화 고딕 폰트)

## 🚀 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: CSS Variables, Grid, Flexbox, 애니메이션
- **Vanilla JavaScript**: ES6+, 모듈화된 코드
- **반응형 디자인**: Mobile-first 접근법

## 📱 주요 기능

### 🎭 인터랙션
- **타이핑 애니메이션**: Hero 섹션 이름 타이핑 효과
- **패럴랙스 스크롤**: 배경과 콘텐츠의 깊이감 연출
- **커스텀 커서**: 마우스 이동 시 따라오는 그라데이션 효과
- **스크롤 애니메이션**: 섹션별 부드러운 등장 효과
- **다크/라이트 모드**: 사용자 선호도에 따른 테마 전환

### 📊 콘텐츠 섹션
1. **Hero**: 개인 브랜드 소개 및 타이핑 애니메이션
2. **About**: 프로필, 자기소개, 핵심 가치
3. **Projects**: AI/ML 프로젝트 포트폴리오 (필터링 기능)
4. **Skills**: 전문 기술 및 역량 (6개 카테고리)
5. **Philosophy**: 교육 철학 및 인사이트
6. **Contact**: 연락처 폼 및 방문자 메시지

### 🎵 추가 기능
- **BGM 토글**: 배경음악 재생/정지
- **방문자 메시지**: LocalStorage 기반 메시지 저장
- **프로젝트 필터링**: 카테고리별 프로젝트 필터
- **스크롤 진행률**: 상단 진행률 바
- **모바일 메뉴**: 반응형 네비게이션

## 🛠️ 설치 및 실행

### 1. 프로젝트 클론
```bash
git clone [repository-url]
cd vibe_hello2
```

### 2. 로컬 서버 실행
```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server

# VS Code Live Server 확장 사용
```

### 3. 브라우저에서 확인
```
http://localhost:8000
```

## 📁 프로젝트 구조

```
vibe_hello2/
├── index.html          # 메인 HTML 파일
├── styles.css          # CSS 스타일시트
├── script.js           # JavaScript 기능
└── README.md           # 프로젝트 문서
```

## 🎯 주요 섹션 설명

### Hero Section
- 이름 타이핑 애니메이션
- 직업 타이틀 및 태그라인
- 패럴랙스 배경 효과
- 스크롤 인디케이터

### About Section
- 프로필 이미지 (원형/세로 배치)
- 자기소개 텍스트
- 핵심 가치 3개 (Data-Driven, AI-Powered, Learner-Centered)

### Projects Section
- 프로젝트 카드 그리드
- 필터링 기능 (All, AI/ML, EdTech, Data, Research)
- 기술 스택 뱃지
- 호버 효과

### Skills Section
- 6개 카테고리 그리드
- AI/ML, MLOps, Data, Tech Stack, Education, Research
- 아이콘과 함께한 시각적 표현

### Philosophy Section
- 중앙 인용구
- 3개 인사이트 카드
- 교육 철학 메시지

### Contact Section
- 연락처 폼 (유효성 검사 포함)
- 소셜 링크
- 방문자 메시지 저장 기능

## 🎨 디자인 원칙

### 1. Modern Artistic Softness
- 부드러운 그라데이션과 그림자
- 세련된 색상 조합
- 아티스틱한 타이포그래피

### 2. 사용자 경험
- 직관적인 네비게이션
- 부드러운 애니메이션
- 반응형 디자인

### 3. 브랜드 일관성
- 일관된 색상 시스템
- 통일된 타이포그래피
- 브랜드 메시지 강조

## 📱 반응형 디자인

### 브레이크포인트
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: ~479px

### 모바일 최적화
- 터치 친화적 인터페이스
- 모바일 메뉴
- 최적화된 폰트 크기
- 간소화된 레이아웃

## 🔧 커스터마이징

### 색상 변경
```css
:root {
  --primary-color: #2E3A59;
  --secondary-color: #A695BF;
  --accent-color: #E2CFA9;
  /* 원하는 색상으로 변경 */
}
```

### 폰트 변경
```css
:root {
  --font-title: 'Your Font', serif;
  --font-body: 'Your Font', sans-serif;
}
```

### 애니메이션 조정
```css
:root {
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  /* 원하는 타이밍으로 조정 */
}
```

## 🚀 배포

### GitHub Pages
1. Repository를 GitHub에 푸시
2. Settings > Pages에서 소스 선택
3. 자동 배포 완료

### Netlify
1. Netlify에 GitHub 연결
2. 자동 빌드 설정
3. 커스텀 도메인 연결 가능

### Vercel
1. Vercel에 GitHub 연결
2. 자동 배포 및 CDN 제공
3. Analytics 기능 포함

## 📈 성능 최적화

### 이미지 최적화
- WebP 포맷 사용 권장
- Lazy Loading 적용
- 적절한 이미지 크기

### 폰트 최적화
- WOFF2 포맷 사용
- Subset 적용
- Preload 적용

### 코드 최적화
- CSS/JS 압축
- 불필요한 코드 제거
- 효율적인 애니메이션

## 🎯 향후 계획

### Phase 2 (3개월 후)
- [ ] 블로그 시스템 (Markdown 기반)
- [ ] 다국어 지원 (한국어/영어)
- [ ] Google Analytics 연동
- [ ] SEO 최적화

### Phase 3 (6개월 후)
- [ ] AI 챗봇 기능 (LLM 통합)
- [ ] 포트폴리오 자동화 (Notion/Airtable 연동)
- [ ] 학습 콘텐츠 갤러리
- [ ] DKT 시각화 데모

## 📞 연락처

- **이메일**: contact@eunju-oh.com
- **LinkedIn**: [오은주 프로필]
- **GitHub**: [GitHub 프로필]
- **Blog**: [개인 블로그]

## 📄 라이선스

이 프로젝트는 개인 포트폴리오 목적으로 제작되었습니다.

---

**Made with ❤️ for better education**

