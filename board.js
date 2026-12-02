/* 페이지: 보드(index.html)   만든 사람: 정수혁(jungshyeok)
   맡은 기능: 필수 1 실시간 목록, 2 요청을 바꾸는 검색, 3 정렬 3가지, 5 찜과 찜 모두 지우기, 장르별 인생영화(config.js의 MY_PICKS)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / README.md의 생성형 AI 사용 내역에 */

// board.js : 실습과제 #3(web-hw3 app.js)의 sortBy, getView, renderCards, 찜 코드를 TMDB 보드로 옮긴 것입니다.
// STARTER.md 7절 "바꿔야 하는 4 곳"을 고친 줄에는 "바꿀 곳 1~4" 주석을 달았습니다.

let movies = [];               // 지금 보드에 올라온 영화들(TMDB 응답 ⇒ toMovie). 처음엔 상영 중, 검색하면 검색 결과
const liked = loadLiked();     // 바꿀 곳 2 : 찜한 영화 id 배열(localStorage의 final-liked, common.js)

// ===== 함수 =====

// sortBy : 영화 배열, 기준 이름("rating", "date", "title"), 큰 값 먼저 여부 ⇒ 정렬한 새 배열(원본은 그대로) (#3 그대로)
function sortBy(list, key, desc) {
  const copy = list.slice();
  copy.sort(function (a, b) {
    let diff;
    if (typeof a[key] === "string") {
      diff = a[key].localeCompare(b[key], "ko");
    } else {
      diff = a[key] - b[key];
    }
    return desc ? -diff : diff;
  });
  return copy;
}

// getView : 없음 ⇒ 보기(전체, 찜한 영화) ⇒ 정렬을 차례로 적용한 영화 배열
// (#3의 제목 거르기는 검색이 TMDB 요청으로 바뀌어 뺐습니다. 필수 2)
function getView() {
  const key = document.getElementById("sort").value;
  const view = document.querySelector('input[name="view"]:checked').value;

  let list = movies;
  if (view === "liked") {
    list = list.filter(m => liked.includes(m.id));          // 바꿀 곳 3 : 제목 대신 id
  }
  return sortBy(list, key, key !== "title");
}

// renderCards : 영화 배열 ⇒ 보드에 카드를 그림(반환값 없음) (#3 renderCards)
function renderCards(list) {
  const board = document.getElementById("board");
  let html = "";
  for (const m of list) {
    // 포스터가 없으면 대체 표지(제목 첫 글자)
    let poster = `<div class="poster-fallback">${escapeHTML(m.title[0])}</div>`;
    if (m.poster !== null) {
      poster = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${escapeHTML(m.title)} 포스터" loading="lazy">`;
    }
    // 평가가 하나도 없는 영화(평점 0)는 숫자 대신 "평점 없음"
    let rating = "평점 없음";
    if (m.rating > 0) {
      rating = m.rating.toFixed(1);
    }
    let hot = "";
    if (m.rating >= 8) {
      hot = " hot";
    }
    let likeClass = "like";
    if (liked.includes(m.id)) {                              // 바꿀 곳 3 : 제목 대신 id
      likeClass = "like liked";
    }
    // 바꿀 곳 4 : 카드를 누르면 <dialog> 대신 detail.html?id=영화번호로 이동(보드 클릭 리스너에서 location.href)
    html += `
      <article class="card${hot}" data-id="${m.id}">
        ${poster}
        <span class="badge">${rating}</span>
        <button type="button" class="${likeClass}" aria-label="${escapeHTML(m.title)} 찜">♥</button>
        <h2>${escapeHTML(m.title)}</h2>
        <p class="year">${m.date || "개봉일 미정"}</p>
      </article>`;
  }
  board.innerHTML = html;

  document.getElementById("count").textContent = list.length + "편";
  document.getElementById("likeCount").textContent = liked.length;

  // 0건이면 빈 결과 문구(#3의 .is-empty 대신 스타터의 setState)
  if (list.length === 0) {
    setState(board, "empty", "조건에 맞는 영화가 없습니다.");
  } else {
    setState(board, "done", "");
  }
}

// refresh : 없음 ⇒ 지금 조건(보기, 정렬)으로 보드를 다시 그림(반환값 없음) (#3 그대로)
function refresh() {
  renderCards(getView());
}

// loadMovies : TMDB 경로, 추가 값, 불러오는 중 문구 ⇒ 받아 온 영화로 movies를 바꾸고 다시 그림(반환값 없음)
// 상영 중 목록(필수 1)과 검색(필수 2)이 함께 씁니다.
async function loadMovies(path, params, loadingText) {
  const board = document.getElementById("board");
  board.innerHTML = "";
  setState(board, "loading", loadingText);
  try {
    const data = await fetchJSON(tmdbUrl(path, params));
    movies = data.results.map(toMovie);                     // 바꿀 곳 1 : #3의 movies 대신 TMDB 응답
    refresh();                                              // 0건이면 renderCards가 빈 결과 문구
  } catch (err) {
    setState(board, "error", "목록을 불러오지 못했습니다(" + err.message + ")");
  }
}

// toggleLike : 영화 id(숫자) ⇒ 찜 배열에 넣거나 빼고 저장한 뒤 다시 그림(반환값 없음) (#3 그대로, 저장만 saveLiked(liked))
function toggleLike(id) {
  const i = liked.indexOf(id);
  if (i === -1) {
    liked.push(id);
  } else {
    liked.splice(i, 1);
  }
  saveLiked(liked);                                         // 바꿀 곳 2 : final-liked에 저장
  refresh();
}

// clearLiked : 없음 ⇒ 찜을 모두 지우고 저장한 뒤 다시 그림(반환값 없음) (필수 5)
function clearLiked() {
  liked.length = 0;          // const 배열은 다시 만들 수 없어 길이를 0으로 비움
  saveLiked(liked);
  refresh();
}

// ===== 이벤트(모두 여기에서 한 번씩) =====

// 필수 2 : 검색창에서 Enter ⇒ 검색어로 TMDB search/movie를 다시 부름. 검색어를 지우고 Enter면 상영 중 목록으로
document.getElementById("q").addEventListener("keydown", function (e) {
  if (e.key !== "Enter") {
    return;
  }
  const word = e.target.value.trim();
  if (word === "") {
    document.getElementById("boardTitle").textContent = "지금 상영 중";
    loadMovies("movie/now_playing", { region: "KR" }, "영화 목록을 불러오는 중입니다.");
  } else {
    document.getElementById("boardTitle").textContent = "'" + word + "' 검색 결과";
    loadMovies("search/movie", { query: word }, "'" + word + "'을(를) 찾는 중입니다.");
  }
});

// 필수 3 : 정렬, 보기가 바뀌면 다시 그림
document.getElementById("sort").addEventListener("change", refresh);
document.getElementById("viewFilter").addEventListener("change", refresh);

// 필수 5 : 찜 모두 지우기
document.getElementById("clearLiked").addEventListener("click", clearLiked);

// 보드 클릭 하나로 모든 카드 처리(이벤트 위임) : ♥이면 찜, 아니면 상세 페이지로
document.getElementById("board").addEventListener("click", function (e) {
  const card = e.target.closest(".card");
  if (!card) {
    return;
  }
  const id = Number(card.getAttribute("data-id"));          // 바꿀 곳 3 : 속성값은 글자라 Number()
  if (e.target.closest(".like")) {
    toggleLike(id);
    return;
  }
  let url = "detail.html?id=" + id;                         // 바꿀 곳 4
  if (getParam("sample") === "1") {
    url += "&sample=1";                                     // 샘플 모드로 열었으면 상세도 샘플 모드로
  }
  location.href = url;
});

// 필수 1 : 첫 화면은 TMDB 상영 중 목록
loadMovies("movie/now_playing", { region: "KR" }, "영화 목록을 불러오는 중입니다.");


// ===== 장르별 인생영화 : config.js의 MY_PICKS를 TMDB로 불러와 내 별점, 나의 평가와 함께 =====

let pickMovies = [];   // TMDB에서 불러온 인생영화(toMovie 모양 + myRating, review, genre)

// starText : 내 별점(0.5~5 또는 null) ⇒ "★★★★☆ 4.5" 같은 글자(null이면 "별점 준비 중")
function starText(score) {
  if (score === null || score === undefined) {
    return "별점 준비 중";
  }
  const full = Math.round(score);
  return "★".repeat(full) + "☆".repeat(5 - full) + " " + score.toFixed(1);
}

// renderPicks : 인생영화 배열 ⇒ #picks에 카드를 그림(반환값 없음)
function renderPicks(list) {
  const box = document.getElementById("picks");
  let html = "";
  for (const m of list) {
    let poster = `<div class="poster-fallback">${escapeHTML(m.title[0])}</div>`;
    if (m.poster !== null) {
      poster = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${escapeHTML(m.title)} 포스터" loading="lazy">`;
    }
    let review = "나의 평가를 준비 중입니다.";
    if (m.review) {
      review = m.review;
    }
    html += `
      <article class="card pick" data-id="${m.id}">
        ${poster}
        <span class="genre-tag">${escapeHTML(m.genre)}</span>
        <h2>${escapeHTML(m.title)}</h2>
        <p class="my-star">내 별점 ${starText(m.myRating)}</p>
        <p class="my-review">${escapeHTML(review)}</p>
      </article>`;
  }
  box.innerHTML = html;
  if (list.length === 0) {
    setState(box, "empty", "이 장르의 인생영화가 아직 없습니다.");
  } else {
    setState(box, "done", "");
  }
}

// pickView : 없음 ⇒ 고른 장르의 인생영화만, 내 별점이 높은 순으로
function pickView() {
  const genre = document.getElementById("pickGenre").value;
  let list = pickMovies;
  if (genre !== "all") {
    list = list.filter(m => m.genre === genre);
  }
  return list.slice().sort((a, b) => (b.myRating || 0) - (a.myRating || 0));
}

// fillGenreOptions : 없음 ⇒ config.js MY_PICKS에 있는 장르로 장르 상자의 선택지를 만듦(반환값 없음)
function fillGenreOptions() {
  const select = document.getElementById("pickGenre");
  const genres = [];
  for (const p of CONFIG.MY_PICKS) {
    if (!genres.includes(p.genre)) {
      genres.push(p.genre);
    }
  }
  for (const g of genres) {
    select.insertAdjacentHTML("beforeend", `<option value="${escapeHTML(g)}">${escapeHTML(g)}</option>`);
  }
}

// loadPicks : 없음 ⇒ config.js MY_PICKS의 영화마다 TMDB movie/{id}를 불러와 그림(반환값 없음)
// 영화가 몇 편 안 되어 for...of 안에서 한 편씩 await합니다. 못 불러온 영화는 건너뜁니다.
async function loadPicks() {
  const box = document.getElementById("picks");
  setState(box, "loading", "인생영화를 불러오는 중입니다.");
  const loaded = [];
  for (const p of CONFIG.MY_PICKS) {
    try {
      const data = await fetchJSON(tmdbUrl("movie/" + p.id));
      const m = toMovie(data);
      m.genre = p.genre;
      m.myRating = p.myRating;
      m.review = p.review;
      loaded.push(m);
    } catch (err) {
      // 이 영화는 건너뜀(샘플 모드에는 없는 영화라 모두 건너뛸 수 있음)
    }
  }
  pickMovies = loaded;
  if (loaded.length === 0 && CONFIG.MY_PICKS.length > 0) {
    if (isSampleMode("tmdb")) {
      // 샘플 모드의 가상 영화 12편에는 내 인생영화가 없음
      setState(box, "empty", "샘플 모드에서는 인생영화가 보이지 않습니다. keys.js에 TMDB 키를 넣으면 보입니다.");
    } else {
      setState(box, "error", "인생영화를 불러오지 못했습니다(TMDB 연결 실패)");
    }
    return;
  }
  renderPicks(pickView());
}

// 인생영화 칸 이벤트
document.getElementById("pickGenre").addEventListener("change", function () {
  renderPicks(pickView());
});

// 인생영화 카드를 누르면 상세로(이벤트 위임)
document.getElementById("picks").addEventListener("click", function (e) {
  const card = e.target.closest(".card");
  if (!card) {
    return;
  }
  let url = "detail.html?id=" + card.getAttribute("data-id");
  if (getParam("sample") === "1") {
    url += "&sample=1";
  }
  location.href = url;
});

fillGenreOptions();
loadPicks();
