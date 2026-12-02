/* 페이지: 상세(detail.html)   만든 사람: 정수혁(jungshyeok)
   맡은 기능: 필수 4 상세(두 번째 호출, 목록에 없던 정보 2개 이상) + 인생영화면 나의 평가 + 플러스원(평론가 점수)으로 가는 버튼
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / README.md의 생성형 AI 사용 내역에 */

// runtimeText : 상영시간(분, 숫자) ⇒ "2시간 1분" 같은 글자(0이거나 없으면 "정보 없음")
function runtimeText(min) {
  if (!min) {
    return "정보 없음";
  }
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) {
    return m + "분";
  }
  return h + "시간 " + m + "분";
}

// compareLink : 영화 번호 ⇒ 내 플러스원(평론가 점수 비교)으로 가는 주소(MY_ID가 없으면 "")
function compareLink(id) {
  const myId = String(CONFIG.MY_ID || "").trim().toLowerCase();
  if (myId === "") {
    return "";
  }
  return "pages/" + myId + "/index.html?id=" + encodeURIComponent(id);
}

// myPickBox : 영화 번호(숫자) ⇒ config.js의 MY_PICKS에 있으면 "나의 평가" 상자 HTML, 없으면 ""
function myPickBox(id) {
  const pick = (CONFIG.MY_PICKS || []).find(p => p.id === id);
  if (!pick) {
    return "";
  }
  let star = "별점 준비 중";
  if (pick.myRating !== null) {
    star = "★".repeat(Math.round(pick.myRating)) + "☆".repeat(5 - Math.round(pick.myRating)) + " " + pick.myRating.toFixed(1) + " / 5";
  }
  return `
    <section class="my-box">
      <h2>나의 평가 · ${escapeHTML(pick.genre)} 인생영화</h2>
      <p><strong>${star}</strong></p>
      <p>${escapeHTML(pick.review || "나의 평가를 준비 중입니다.")}</p>
    </section>`;
}

// detail.js : 주소의 id로 영화 한 편 불러오기(두 번째 호출, board.js의 기본형과 같은 짜임)
async function loadDetail() {
  const detail = document.getElementById("detail");
  const id = getParam("id");   // detail.html?id=영화번호 의 번호(글자)
  if (!id) {
    setState(detail, "error", "영화 번호가 없습니다(보드에서 카드를 눌러 들어오세요)");
    return;
  }
  setState(detail, "loading", "영화 정보를 불러오는 중입니다.");
  try {
    const data = await fetchJSON(tmdbUrl("movie/" + id));
    setState(detail, "done", "");
    const movie = toMovie(data);   // #3 영화 객체 모양(title, poster, rating, overview 등)
    document.title = movie.title;  // 브라우저 탭 제목
    // 포스터가 없으면 대체 표지(제목 첫 글자)
    let poster = `<div class="poster-fallback">${escapeHTML(movie.title[0])}</div>`;
    if (movie.poster !== null) {
      poster = `<img class="poster" src="${posterUrl(movie.poster, "w500")}" alt="${escapeHTML(movie.title)} 포스터">`;
    }

    // 필수 4 : 목록에 없던 정보(장르, 상영시간, 태그라인)
    const genres = (data.genres || []).map(g => g.name);
    let genreText = "정보 없음";
    if (genres.length > 0) {
      genreText = genres.join(", ");
    }
    let rating = "평점 없음";
    if (movie.rating > 0) {
      rating = movie.rating.toFixed(1) + " / 10 (" + data.vote_count + "명)";
    }
    let tagline = "";
    if (data.tagline) {
      tagline = `<p class="tagline">“${escapeHTML(data.tagline)}”</p>`;
    }

    // 플러스원으로 가는 버튼 : 이 영화의 평론가 점수와 비교
    let compareButton = "";
    const link = compareLink(movie.id);
    if (link !== "") {
      compareButton = `<p><a class="compare-btn" href="${escapeHTML(link)}">평론가 점수와 비교하기</a></p>`;
    }

    detail.innerHTML = `
      ${poster}
      <div class="info">
        <h1>${escapeHTML(movie.title)}</h1>
        ${tagline}
        <dl>
          <dt>개봉일</dt>
          <dd>${escapeHTML(movie.date || "개봉일 미정")}</dd>
          <dt>장르</dt>
          <dd>${escapeHTML(genreText)}</dd>
          <dt>상영시간</dt>
          <dd>${runtimeText(data.runtime)}</dd>
          <dt>평점</dt>
          <dd>${rating}</dd>
          <dt>줄거리</dt>
          <dd>${escapeHTML(movie.overview)}</dd>
        </dl>
        ${myPickBox(movie.id)}
        ${compareButton}
      </div>`;
  } catch (err) {
    setState(detail, "error", "영화 정보를 불러오지 못했습니다(" + err.message + ")");
  }
}
loadDetail();
