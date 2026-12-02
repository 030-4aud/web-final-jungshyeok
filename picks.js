/* 페이지: 보드(index.html)의 "장르별 인생영화" 칸   만든 사람: 정수혁(jungshyeok)
   맡은 기능: my-picks.js의 내 인생영화를 TMDB로 불러와 내 별점, 나의 평가와 함께 장르별로 보여 주기
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / README.md의 생성형 AI 사용 내역에 */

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

// fillGenreOptions : 없음 ⇒ my-picks.js에 있는 장르로 장르 상자의 선택지를 만듦(반환값 없음)
function fillGenreOptions() {
  const select = document.getElementById("pickGenre");
  const genres = [];
  for (const p of MY_PICKS) {
    if (!genres.includes(p.genre)) {
      genres.push(p.genre);
    }
  }
  for (const g of genres) {
    select.insertAdjacentHTML("beforeend", `<option value="${escapeHTML(g)}">${escapeHTML(g)}</option>`);
  }
}

// loadPicks : 없음 ⇒ my-picks.js의 영화마다 TMDB movie/{id}를 불러와 그림(반환값 없음)
// 영화가 몇 편 안 되어 for...of 안에서 한 편씩 await합니다. 못 불러온 영화는 건너뜁니다.
async function loadPicks() {
  const box = document.getElementById("picks");
  setState(box, "loading", "인생영화를 불러오는 중입니다.");
  const loaded = [];
  for (const p of MY_PICKS) {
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
  if (loaded.length === 0 && MY_PICKS.length > 0) {
    setState(box, "error", "인생영화를 불러오지 못했습니다(샘플 모드이거나 TMDB 연결 실패)");
    return;
  }
  renderPicks(pickView());
}

// ===== 이벤트 =====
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
