// my-picks.js : 내가 고른 장르별 인생영화와 나의 평가(직접 적는 데이터, 저장소에 올림)
// 영화 한 편 = { id: TMDB 영화 번호, genre: 내가 붙인 장르, myRating: 내 별점(0.5~5, 0.5 단위), review: 나의 평가 }
// TMDB 영화 번호는 https://www.themoviedb.org/movie/번호 주소의 숫자입니다.
// TODO 인생영화: 별점(myRating)과 나의 평가(review)를 내 말로 채우고, 영화를 더 넣고 싶으면 한 줄씩 더합니다.
const MY_PICKS = [
  { id: 38,     genre: "로맨스", myRating: null, review: "" },   // 이터널 선샤인
  { id: 122906, genre: "로맨스", myRating: null, review: "" },   // 어바웃 타임
  { id: 37165,  genre: "드라마", myRating: null, review: "" },   // 트루먼 쇼
  { id: 278,    genre: "드라마", myRating: null, review: "" },   // 쇼생크 탈출
  { id: 640,    genre: "범죄",   myRating: null, review: "" },   // 캐치 미 이프 유 캔
  { id: 11104,  genre: "로맨스", myRating: null, review: "" }    // 중경삼림
];
