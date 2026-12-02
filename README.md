# 사이트 이름
<!-- TODO README: 맨 위 제목(사이트 이름), 아래 목록과 표를 내 사이트에 맞게 채우기 -->
- 한 줄 소개 : (나의 인생영화를 당신에게 소개합니다.)
- 만든 사람 : 정수혁(GitHub jungshyeok)
- 사이트 주소 : https://jungshyeok.github.io/web-final/
- 저장소 주소 : https://github.com/jungshyeok/web-final
- Velog 글 : https://velog.io/@jungshyeok/...
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 장르별 인생영화(내 별점, 나의 한 줄 평, 장르 선택), TMDB 지금 상영 중 영화 카드(포스터, 평점 배지), 검색, 정렬, 찜 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | KOBIS 어제 박스오피스 10편(순위, 순위 변동, 관객 수)과 TMDB에서 찾은 포스터 |
| 상세 | detail.html, detail.js, detail.css | 포스터, 개봉일, 장르, 상영시간, 태그라인, 평점, 줄거리, 인생영화면 나의 평가, 평론가 점수 비교로 가는 버튼 |
| 플러스원 | pages/jungshyeok/ | 평론가 점수 비교: 영화 제목으로 IMDb·로튼토마토·메타크리틱 점수와 TMDB 관객 평점을 막대로 비교하고 감독, 출연, 수상 내역 표시 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | TMDB(The Movie Database) | https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR&region=KR | TMDB_KEY | 보드, 상세, 박스오피스(포스터), 플러스원(영화 찾기) |
| KOBIS | 영화진흥위원회 | https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=20261201 | KOBIS_KEY | 박스오피스 |
| OMDb | OMDb(omdbapi.com) | https://www.omdbapi.com/?i=tt0111161&apikey=KEY | OMDB_KEY | 플러스원 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | 보드를 열면 "지금 상영 중"에 TMDB 상영 중 영화 카드가 나옴 |
| 2 요청을 바꾸는 검색 | 완성 | 검색창에 제목을 적고 Enter ⇒ TMDB search/movie로 다시 불러옴, 비우고 Enter면 상영 중으로 돌아감 |
| 3 정렬 2가지 | 완성 | 정렬 상자에서 평점순, 최신 개봉순, 제목 가나다순(3가지) |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 완성 | 카드를 누르면 detail.html?id=번호 ⇒ movie/{id}로 장르, 상영시간, 태그라인 표시 |
| 5 찜과 찜 모두 지우기 | 완성 | ♥를 누르면 찜 개수가 늘고 새로고침해도 남음(localStorage final-liked), "찜한 영화" 보기, "찜 모두 지우기" 버튼 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | 박스오피스 메뉴 ⇒ 어제 순위 10편, 영화명과 개봉 연도로 TMDB를 검색해 포스터를 채움(못 찾으면 대체 표지) |
| 플러스원 페이지(키가 필요한 API) | 완성 | 내 플러스원 ⇒ "올드보이" 입력 ⇒ OMDb 점수 막대 4줄과 감독, 출연, 수상 표시 |
| 도전 과제(정수혁) | (추가 기능: 장르별 인생영화와 나의 평가, config.js의 MY_PICKS) |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| | |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| | | |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
- 고친 것 1개 :

## 생성형 AI 사용 내역 (없으면 "없음")
- 사용한 도구 : Claude(Anthropic)
- 기획서 작성 도움 요청 / 사이트 컨셉(장르별 인생영화와 나의 평가), 플러스원 API(OMDb) 선정
- 오류 해결 질문 /git 저장소 연결과 push 방법 안내 