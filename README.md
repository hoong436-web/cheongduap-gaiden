# 靑頭鴨 — 外傳

청두압 외전 전용 미션 웹사이트. 검은 배경과 더스티 퍼플, 안개·새 실루엣·타이포그래피 오프닝, 수신음, 미션지, 상세 문서, 이전 외전 기록, 관리자 화면을 제공합니다. 외부 이미지나 폰트, 빌드 도구가 필요 없습니다.

## 1. GitHub Pages에 올리기
1. ZIP 압축을 풉니다.
2. GitHub에서 새 저장소(예: `cheongduap-gaiden`)를 만듭니다. 무료 Pages를 이용하려면 공개 저장소로 설정합니다.
3. 압축을 푼 폴더 **안의 파일들**을 저장소 최상위에 업로드하고 Commit 합니다. `index.html`이 최상위에 있어야 합니다.
4. 저장소 Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save.
5. 배포 완료 후 Settings → Pages에 표시되는 주소로 접속합니다. 일반적으로 `https://사용자명.github.io/cheongduap-gaiden/` 형태입니다.

## 2. 즉시 사용 가능한 체험 모드
`config.js`가 비어 있으면 로컬 체험 모드입니다. ADMIN을 눌러 미션 이름, 요약, 상세 설명, 날짜 및 상태를 입력합니다. 상태를 공개로 설정하고 저장합니다. 초안은 일반 화면에서 숨겨지고, 종료는 이전 외전 기록에 나타납니다. 브라우저의 localStorage만 사용하므로 **다른 참가자에게 공유되지 않으며 관리자 인증도 없습니다.** 실제 운영 전 반드시 다음 단계를 완료하세요. 예시 문서는 체험용입니다.

## 3. 실제 운영: Supabase 연동
1. Supabase(https://supabase.com/)에서 새 프로젝트를 생성합니다. 기존 테이블명과 충돌하지 않는 전용 프로젝트를 권장합니다.
2. SQL Editor에서 `supabase.sql`의 내용을 실행합니다.
3. Authentication → Users에서 관리자 이메일과 비밀번호로 사용자를 생성합니다. 해당 사용자의 UUID를 복사합니다. 공개 회원가입은 필요 없으므로 Auth 설정에서 신규 가입을 비활성화하는 것을 권장합니다.
4. SQL Editor에서 아래 SQL의 UUID를 실제 값으로 바꾸어 실행합니다.

   ```sql
   insert into public.gaiden_admins(user_id) values ('관리자의-실제-UUID');
   ```

5. 프로젝트의 Project URL과 publishable key(또는 기존 anon key)를 복사합니다. `config.js`를 아래처럼 수정합니다.

   ```js
   window.GAIDEN_CONFIG = {
     supabaseUrl: "https://YOUR_PROJECT.supabase.co",
     supabaseKey: "YOUR_PUBLISHABLE_OR_ANON_KEY"
   };
   ```

   **service_role 또는 secret key, 관리자 비밀번호는 GitHub에 올리면 안 됩니다.** publishable/anon key는 공개용이며 접근 통제는 SQL의 RLS 정책이 담당합니다.
6. 수정된 `config.js`를 GitHub에 커밋합니다. 다시 배포되면 ADMIN에서 계정으로 로그인하고 첫 실제 미션을 작성해 공개로 저장합니다.
7. 시크릿 창 또는 다른 기기에서 공개 미션이 보이는지, 초안은 안 보이는지, 관리자 로그인 없이 수정할 수 없는지 확인합니다. 공개/종료 문서는 로그인하지 않은 누구나 읽을 수 있습니다. 참가자 전용 비공개 사이트가 필요하다면 별도의 참가자 인증과 읽기 정책을 추가해야 합니다.

공개된 데이터는 접속 시 조회되며, 페이지가 열려 있는 동안 30초마다 갱신됩니다. 현재 최신 공개 미션은 수정 시간 기준입니다. 날짜는 표시용이며 예약 공개나 자동 종료 기능은 포함하지 않습니다. 기존 확인 미션은 재접속 시 수신 연출을 생략할 수 있습니다. 알림음은 브라우저 정책에 따라 사용자가 터치한 뒤 재생됩니다. 관리자 세션은 페이지를 닫거나 새로고침하면 종료되며 장시간 사용 후 토큰 만료 시 다시 로그인해야 합니다.

## 파일 구조
- `index.html`: 화면 구조
- `style.css`: 색상, 반응형 레이아웃, CSS/SVG 애니메이션
- `app.js`: 인터랙션, 음향, 관리자 등록, 공개 조회
- `config.js`: Supabase 공개 연결 정보
- `supabase.sql`: 테이블 및 접근 제어 정책
- `.nojekyll`: GitHub Pages 정적 파일 처리

## 디자인 색상
배경 `#111113`, 외전 `#9985AD`, 본문 `#E8E5DF`, 보조 `#858589`, 구분선 `#303034`.
