# 평론가 점수 비교
- 한 줄 소개 : 영화 제목을 적으면 IMDb, 로튼토마토, 메타크리틱 점수와 TMDB 관객 평점을 막대로 비교하고 감독, 출연, 수상 내역을 보여 주는 페이지로, 볼 영화를 고르는 누구나 씁니다
- 만든 사람 : jungshyeok

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| OMDb API | OMDb(omdbapi.com) | https://www.omdbapi.com/?i=tt0111161&apikey=KEY | OMDB_KEY | omdbapi.com/apikey.aspx에서 FREE 신청, 메일의 활성화 링크를 누르면 바로(하루 1,000번) |
| TMDB(영화 찾기, IMDb 번호) | TMDB | https://api.themoviedb.org/3/movie/278?api_key=KEY&language=ko-KR | TMDB_KEY | themoviedb.org 설정 ⇒ API, 바로 발급 |

## 가져가는 법(받는 사람이 할 일)
1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
2. 내 config.js의 PAGES에 한 줄을 더합니다:<br>{ id: "jungshyeok", name: "평론가 점수 비교" },
3. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.

## 출처
- 평론가 점수, 감독, 출연, 수상 내역 : OMDb API(https://www.omdbapi.com), 이용 조건 CC BY-NC 4.0(비상업 이용)
- 영화 찾기, 한국어 제목, 포스터, 관객 평점 : This product uses the TMDB API but is not endorsed or certified by TMDB.
- 포스터는 TMDB 이미지 주소(image.tmdb.org)로 불러오며 저장하지 않습니다.
