# 홍콩 디즈니랜드 가족 여행수첩

[현장 가이드 열기](https://01chungee10.github.io/hkdl-fieldguide/)

첫 화면에서 사진으로 8개 구역을 고른다. 고정 메뉴에서 일정, 구역 지도, 북스탬프 16곳, 할리우드 호텔 생활 안내를 연다. 호텔 안내에는 객실 식수와 파크 급수대, 세면도구, 식사, 짐 보관, 셔틀 이용법을 담았다. 태블릿 가로 화면에서는 장소 목록, 지리 좌표가 있는 지도와 선택한 시설을 함께 본다. 2026년 겨울 운영 공지를 기준으로 작성했다.

## 데이터와 출처

| 경로 | 내용 |
|---|---|
| data/catalog.json | 영문·국문 공식 목록의 고유 항목, 구역, 조건, 공식 사진·메뉴 링크 |
| research/coverage.json, amenities.json, calendar.json | 모집단·중복 처리 기준, 서비스 하위 지점, 날짜별 공식 운영 상태 |
| data/topics.json, checklist.json | 출처가 있는 주제별 이용 절차와 인쇄용 수령·준비 목록 |
| data/videos.json, channels.json | 실제 영상을 판독한 시각, 관찰 내용, 게시·촬영일 및 커뮤니티 접근 기록 |
| data/routes.json, maps/ | 추천 순서, 상황별 대안, 공개 지도의 보행로와 시설 좌표, 인쇄 지도 |
| media/, assets/ | 이용허락이 확인된 사진과 저작자 표시, 공식 정보 및 영상 QR |
| research/ | 메뉴·시설 목록 대조, 확인 방법, 링크 및 검증 결과 |
| scripts/build.py, print.html, pdf/ | 같은 데이터에서 만들어지는 A4 문서 네 종류 |

데이터의 확인일은 항목별로 표시한다. 출처에 게시일·촬영일이 없으면 미확인으로 둔다. 공식 페이지의 시설 중심 표식과 실제 문·보드의 위치는 차이가 있을 수 있다. 하루의 운영 상태, 대기, 스탬프 재고는 공식 앱과 현장 안내에서 확인한다.

## 실행과 갱신

Python 3.10 이상 환경에서 저장소 루트로 이동한다. 웹만 열려면 다음 명령을 실행하고 표시된 주소를 브라우저에서 연다.

```sh
python3 -m http.server 8000
```

시설 조건·출처·확인일을 해당 JSON에 수정한다. 도보 코스를 바꾸면 지도 폴더의 경로 데이터와 인쇄 SVG도 바꾼다. 한국어 글꼴 **Noto Sans CJK KR** 및 **Noto Serif CJK KR** 설치를 권장한다. 최초 1회 설치한 뒤 하나의 명령으로 웹에서 참조하는 QR 및 PDF 전체를 갱신할 수 있다. 사이트 본문은 JSON을 직접 읽는다.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m playwright install chromium
python scripts/build.py
```

기존 Chromium을 쓰려면 환경변수 `CHROMIUM_PATH`에 실행 파일 경로를 설정한다. 출력은 `pdf/full.pdf`, `pocket.pdf`, `maps.pdf`, `check.pdf`이다. 웹 인쇄 화면에서도 같은 내용을 출력할 수 있다. 사진 및 지도와 QR을 살리려면 A4·배율 기본값·브라우저의 기본 머리글 및 바닥글 끄기로 저장한다. 지도는 가로 방향이다.

## 가족 일정

개인 일정은 저장소 바깥에 둔다. 가족용 JSON의 `title`은 제목, `lines`는 공통 메모 배열, `days`는 `title`과 `lines`를 가진 날짜별 항목 배열이다. 개인 일정은 인쇄 시 브라우저 메모리로만 전달한다. 가족용 PDF 출력 경로를 공개 저장소 안으로 지정하면 생성기가 중단된다.

```sh
python scripts/build.py --private /path/outside-repo/family.json --out /path/outside-repo/print --only pocket
```

## 테스트와 GitHub Pages

아래 명령은 10개 화면 폭에서 19개 화면의 탐색·검색·지도 조작·날짜별 공연 시각·영상 장면 표시를 검사하고 스크린샷을 저장한다. 개발 도구 설치 이후 실행한다.

```sh
python tests/check.py ../hkdl-qa
```

공개 데이터와 재생성된 PDF를 함께 커밋한다. GitHub의 **Settings → Pages → Deploy from a branch → main / (root)** 설정에서 배포한다. GitHub Pages에서 홈과 네 PDF의 HTTP 응답을 확인한다. 계정·예약·결제·데이터베이스는 사용하지 않는다. 최초 온라인 방문 뒤 핵심 일정과 지도를 같은 기기에서 다시 볼 수 있다.

## 이용 조건

시설명과 운영 근거의 원 출처는 각 항목에 연결했다. 장면 해설에는 원본 시각을 확인한 저해상도 정지화면과 해당 시각의 원본 링크를 함께 싣는다. 영상 저작자는 각 장면에 표시한다. 외부 사진·영상·메뉴판은 해당 권리자의 조건을 따른다. 직접 배포한 사진의 저자 및 라이선스는 사진 옆과 `assets/CREDITS.md`, `media/manifest.json`에 있다. OSM 배경과 파생 지오데이터에는 [OpenStreetMap 기여자 및 ODbL](https://www.openstreetmap.org/copyright)을 표시한다. 디즈니 공식 지도에서 확인한 시설 지점과 OSM 보행망은 출처 필드를 따로 제공한다.
