# 지도 자료와 검증

정보 확인일 2026-12-04. 좌표는 WGS84 경도·위도 순이며 각 GeoJSON의 지점 속성에 자료 출처와 좌표 성격을 담았다.

| 자료 | 확인한 내용 | 이용 범위 |
|---|---|---|
| [홍콩 디즈니랜드 지도](https://www.hongkongdisneyland.com/maps/)와 [공식 앱](https://www.hongkongdisneyland.com/en/mobile-app/) | 시설 대표점과 서비스별 개별 지점, 공식 명칭 | 위치·명칭 같은 사실과 공식 페이지 링크. 공식 그림지도와 타일 이미지를 배포하지 않는다. |
| [OpenStreetMap 리조트 지역](https://www.openstreetmap.org/#map=17/22.3125/114.0414), [OSM 지도 API](https://api.openstreetmap.org/api/0.6/map?bbox=114.0330,22.3040,114.0498,22.3228) | 보행로, 건물, 녹지, 수역, 철도, 개찰구, 쉼터 | 사용자 지도·PDF의 벡터 바탕. 좌표가 갱신될 수 있다. |
| [Geofabrik Hong Kong](https://download.geofabrik.de/asia/china/hong-kong.html) | 2026-12-03 홍콩 지역 OSM 도로·해안선·철도 | 공항 이동도의 벡터 배경. |
| [OSRM](https://project-osrm.org/)과 [디즈니 공항 교통](https://www.hongkongdisneyland.com/guest-services/from-airport/) | T1 란타우 택시 승차 지점 주변부터 할리우드 호텔 택시 승하차장 주변까지 15.3km 차량 도로 사례 | 실제 택시 배차·운행시간·요금은 현장 확인. 도로 스냅 차이 공항 약 31m, 호텔 약 5m. |
| [Esri World Imagery](https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer) | 파크 광장·메인 스트리트·강·트랙의 배치와 방향 대조 | 읽기 전용 대조. 사진에 공사 중인 구역이 보이고 촬영 기준일은 미확인이다. 지도에 위성사진을 복제하지 않았다. |
| [공식 매직 패스포트](https://www.hongkongdisneyland.com/guest-services/magic-passport/) | 키오스크 7개와 수동 기기 9개 지도 지점 | 판타지랜드 상품 카트 2개는 공식 명칭이 같지만 다른 ID와 좌표를 가진다. 수집해야 할 도장 수는 구입하는 판본과 대조한다. |
| [핀 교환 보드와 안내판](https://www.youtube.com/watch?v=XCM16du9U48&t=8s), [픽사판 패스포트 보도](https://hkmsg.blogspot.com/2026/06/pixar-summer-fest.html) | 과거 안내판에 있었던 교환처와 보상 문의처 위치 | 과거 경험과 공식 행사·상점 판매 정보를 다른 표식으로 구분한다. |
| [저작자 표시](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) | © OpenStreetMap contributors | OSM에서 파생한 공간 데이터는 ODbL 1.0. 공개 GeoJSON 원자료를 함께 제공한다. |

## 시설과 경로

공식 시설과 공연 185개 전부의 대표 좌표를 확인했다. 공식 서비스에 포함된 별도 POI 247개는 중복 ID를 제거하고 개별 좌표를 표시했다. 지도에는 이 밖에도 OSM의 쉼터, 방향을 가늠할 테마 구역 대표점, 수집 활동 위치가 있다. 지도 마커 수에는 시설·같은 건물의 세부 활동이 함께 들어가므로 시설 전수조사 건수와 구분한다.

구역 지도는 공식 시설의 소속 구역, 공식 개별 지점 이름에 들어 있는 매장·명소, 활동이 열리는 시설을 기준으로 분류한다. 구역을 확인할 수 없는 정류장·쉼터 등은 전체 지도에서 볼 수 있다. 북스탬프 레이어는 픽사 패스포트 기기 16곳만 표시한다. 같은 이름으로 등록된 판타지랜드 상품 카트 두 곳에는 지도에서 구분할 수 있도록 A와 B를 붙였다. 메달 수령 문의처는 미션·기념품 레이어에 있다.

경로의 시작과 끝은 해당 좌표와 가장 가까운 연결된 OSM 보행로의 정점이다. **운영자 지정 대기열이나 출입문까지의 마지막 거리, 보안검색·놀이기구 대기·사진·식사·관람 시간은 도보시간에서 제외한다.** 지점별 연결 오차를 경로 자료의 `fromOffset`·`toOffset`에 m 단위로 넣었다. 동선 전체에서 최대 33m이다. 셔틀은 공식 개별 승강장을 사용한다. 공사, 퍼레이드 통제, 운영 중단, 휠체어·유모차 우회는 공식 앱과 현장 직원에게 확인한다. 계단이 포함될 수 있다.

OSM의 보행자도로·보도·길·계단·생활도로 중 개방 보행망을 이용했다. 서비스 도로, 출입 금지·사유·직원 전용 태그, 실내통로와 면으로만 표시된 광장 내부를 지나는 임의 직선은 제외했다. 경로는 노드가 연결된 구간만 따라가며 시설 대표점으로 별도 직선을 그리지 않는다. 분당 40–70m를 어린이 동반 여행의 **계획용 가정**으로 사용했다. 현장에서 측정한 시간이 아니다.

12월 18일의 파크 도보 경로는 오후 선택지인 라이온 킹 극장과 정글 리버 크루즈를 모두 거치는 경우다. 19일 경로는 판타지 가든과 스토리북 극장을 거쳐 타운 스퀘어의 퍼레이드 관람 예시 지점, 트리 점등 장소, 성 앞 광장을 연결한다. 각 경로는 입구로 돌아오는 파크 내부 구간만 계산한다. 셔틀·공항 이동은 별도 지도에서 확인한다.

패스포트 순회는 공식 스탬프 16곳을 모두 포함한다. 센터 스트리트 기기에서 출발하고 메인 스트리트 컬렉터블스 부근에서 끝나는 조건으로 각 지점 사이의 OSM 최단 보행거리를 계산하고 Held–Karp 알고리즘으로 총거리를 최소화했다. 판매·보상 수령과 운영시간을 구매 당시 안내와 대조한다.

## 재생성

웹과 인쇄에는 같은 `places.geojson`, `routes.geojson`, `routes.json`을 사용한다. 외부 지도·폰트 서버에 의존하지 않는다. 생성된 `*.svg`와 자료를 사이트에 포함했으므로 기본 웹/PDF 빌드는 지도 API를 다시 호출하지 않아도 된다.

```sh
curl -fLsS 'https://api.openstreetmap.org/api/0.6/map?bbox=114.0330,22.3040,114.0498,22.3228' -o /tmp/hkdl-resort.osm
python3 maps/build_maps.py /tmp/hkdl-resort.osm
python3 maps/draw_maps.py
python3 maps/test_map_data.py
```

공식 좌표를 갱신할 때는 프로젝트 시설·편의시설 스냅샷이 들어 있는 폴더를 `python3 maps/update_catalogue.py DIRECTORY`에 전달한다. 공식 상세 페이지 원문 사본을 보유한 경우 `read_official_maps.py HTML_DIRECTORY maps`로 먼저 단일 시설 지도 중심점과 서비스 명칭을 읽을 수 있다. 공식 개별 위치와 시설 대표 위치를 우선한다. 지점이 하나뿐인 공식 상세지도에서 좌표 메타데이터가 빠진 경우 지도 중심을 근사점으로 표시한다. 검증용 116곳에서 단일지도 중심 좌표와 공식 메타데이터 차이가 1m 이내였다.

공항 지도를 갱신하려면 `osmium`과 `shapely`가 설치된 Python에서 `python3 maps/build_airport.py hong-kong.osm.pbf route.json`을 실행한다. 차량 경로 원문 주소는 `airport.geojson`의 source 속성에 있다. OSM 자료는 Geofabrik에서 제공한다.
