# 靑頭鴨 外傳 v4 — GitHub 운영

## 최초 설치
기존 cheongduap-gaiden 저장소의 루트에 이 업데이트 ZIP 안의 파일을 덮어쓰기. 기존 assets 폴더(로고, 수면 SVG, BGM), style.css는 보존한다. 최초에는 missions.json도 추가한다. 이후 업데이트에서 missions.json을 덮어쓰지 않는다. GitHub Desktop에서 Commit → Push origin. 공개 저장소 main / root 기준.

참가자: https://hoong436-web.github.io/cheongduap-gaiden/
관리자: https://hoong436-web.github.io/cheongduap-gaiden/admin.html

## 토큰 발급
https://github.com/settings/personal-access-tokens/new 에서 Fine-grained personal access token 생성. Token name: Cheongduap Admin. Resource owner: hoong436-web. Repository access: Only select repositories → cheongduap-gaiden. Repository permissions → Contents: Read and write. Metadata read는 자동 설정된다. 만료 기간을 지정한다. 토큰은 관리자 화면에만 직접 입력한다. 소스, 채팅, GitHub 저장소에 절대 게시하지 않는다. 토큰은 페이지 메모리에만 저장하며 탭 새로고침 시 다시 입력해야 한다. 공개 관리자 페이지의 HTML 자체는 누구나 열 수 있지만 실제 GitHub 저장은 쓰기 권한 있는 토큰만 가능하다.

## 운영
관리자에서 새 외전 → 문서 번호, 발신자, 문자, 제목, 개요, 본문 입력 → 저장 및 공개. 종료 / 기록은 종료 미션을 공개 아카이브에 남긴다. 공개 목록에서 제거는 최신 JSON에서 제거할 뿐 GitHub 이력은 남을 수 있다. 초안은 이 기기에만 저장하며 공개 저장소에 기록하지 않는다. 기존 로컬 체험용 미션이나 Supabase 데이터는 자동 이전하지 않는다. 공개 미션은 누구나 읽을 수 있다.

참가자 페이지는 raw.githubusercontent.com의 main/missions.json을 15초 간격, 탭 복귀 및 네트워크 복구 시 확인하며 실패하면 Pages의 missions.json을 조회한다. 새 공개 미션/수정이 발견되면 모든 참가자 화면 위에 형님 문자 알림을 표시한다. 상세 문서를 읽는 동안에도 내용 갱신과 알림이 가능하다. GitHub 캐시, 브라우저 백그라운드 제한 및 네트워크에 따라 더 늦을 수 있으며 완전한 실시간 푸시, 사이트 밖 OS 알림은 지원하지 않는다. 사운드는 브라우저 자동재생 정책에 따라 첫 사용자 조작 이후에만 재생될 수 있다.

관리자가 GitHub에서 저장하면 원격 main에 커밋이 추가된다. 이후 GitHub Desktop에서 Fetch/Pull origin을 먼저 하고 디자인 수정 파일을 커밋한다. 기존 missions.json을 덮어쓰지 않는다. 다른 관리자 동시 편집 시 충돌 오류가 표시된다. 목록 새로고침 후 다시 편집한다.

## 변경 사항
파일 형태의 문서 헤더, 상세 내용 타이핑, 헤더/영문 자간 개선, 수면 반사 한자 위치 고정 및 미세 굴절, 기존 안개/오리/문자/BGM 유지. JavaScript 문법 검증 완료. 브라우저 렌더링은 실행 환경 정책으로 차단되었고 실제 GitHub 토큰/원격 저장은 테스트하지 않았다.
