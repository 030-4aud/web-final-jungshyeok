/* 페이지: 플러스원(pages/jungshyeok/index.html)   만든 사람: 정수혁(jungshyeok)
   맡은 기능: 플러스원 페이지(쓰는 API: OMDb API OMDB_KEY, 영화 찾기용 TMDB TMDB_KEY)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / 내 사이트 README.md의 생성형 AI 사용 내역에 */

// app.js : 영화 제목(또는 TMDB 번호) ⇒ TMDB로 IMDb 번호 찾기 ⇒ OMDb로 평론가 점수 ⇒ 점수 막대로 비교

// omdbUrl : IMDb 번호(예: "tt0111161"), 키 ⇒ OMDb 요청 주소
function omdbUrl(imdbId, key) {
  return "https://www.omdbapi.com/?i=" + encodeURIComponent(imdbId) + "&apikey=" + encodeURIComponent(key);
}

// toPercent : OMDb 점수 글자("8.7/10", "91%", "82/100") ⇒ 100점 만점 숫자(읽지 못하면 null)
function toPercent(value) {
  if (value.endsWith("%")) {
    return Number(value.replace("%", ""));
  }
  const parts = value.split("/");
  if (parts.length === 2) {
    return Math.round(Number(parts[0]) / Number(parts[1]) * 100);
  }
  return null;
}

// SOURCE_NAME : OMDb의 점수 출처 이름 ⇒ 화면에 쓸 이름
const SOURCE_NAME = {
  "Internet Movie Database": "IMDb 관객",
  "Rotten Tomatoes": "로튼토마토 평론가",
  "Metacritic": "메타크리틱 평론가"
};

// scoreRows : OMDb 응답, TMDB 상세 응답 ⇒ [{ name, text, percent }] 점수 줄 배열(TMDB 관객 평점 포함)
function scoreRows(omdb, tmdb) {
  const rows = [];
  for (const r of omdb.Ratings || []) {
    const percent = toPercent(r.Value);
    if (percent !== null) {
      rows.push({ name: SOURCE_NAME[r.Source] || r.Source, text: r.Value, percent: percent });
    }
  }
  if (tmdb.vote_count > 0) {
    rows.push({ name: "TMDB 관객", text: tmdb.vote_average.toFixed(1) + "/10", percent: Math.round(tmdb.vote_average * 10) });
  }
  return rows;
}

// infoText : OMDb 값 ⇒ "N/A"(정보 없음)이면 "정보 없음", 아니면 그대로
function infoText(value) {
  if (!value || value === "N/A") {
    return "정보 없음";
  }
  return value;
}

// renderCompare : TMDB 상세 응답, OMDb 응답 ⇒ 결과 칸에 포스터, 점수 막대, 감독, 출연, 수상을 그림(반환값 없음)
function renderCompare(tmdb, omdb) {
  const result = document.getElementById("result");
  let poster = `<div class="poster-fallback">${escapeHTML(tmdb.title[0])}</div>`;
  if (tmdb.poster_path) {
    poster = `<img class="poster" src="${posterUrl(tmdb.poster_path, "w342")}" alt="${escapeHTML(tmdb.title)} 포스터">`;
  }
  const rows = scoreRows(omdb, tmdb);
  let bars = "";
  for (const row of rows) {
    bars += `
      <li>
        <span class="score-name">${escapeHTML(row.name)}</span>
        <span class="score-bar"><span style="width: ${row.percent}%"></span></span>
        <span class="score-num">${escapeHTML(row.text)}</span>
      </li>`;
  }
  if (bars === "") {
    bars = "<li>평론가 점수가 아직 없습니다.</li>";
  }
  result.innerHTML = `
    <article class="compare">
      ${poster}
      <div class="compare-info">
        <h2>${escapeHTML(tmdb.title)} <span>${escapeHTML(infoText(omdb.Title))}, ${escapeHTML(infoText(omdb.Year))}</span></h2>
        <ul class="scores">${bars}</ul>
        <dl>
          <dt>감독</dt>
          <dd>${escapeHTML(infoText(omdb.Director))}</dd>
          <dt>출연</dt>
          <dd>${escapeHTML(infoText(omdb.Actors))}</dd>
          <dt>수상</dt>
          <dd>${escapeHTML(infoText(omdb.Awards))}</dd>
        </dl>
      </div>
    </article>`;
}

// loadCompare : 영화 제목 또는 TMDB 영화 번호(글자) ⇒ 점수 비교를 불러와 그림(반환값 없음)
async function loadCompare(input) {
  const result = document.getElementById("result");
  result.innerHTML = "";
  const key = getKey("OMDB_KEY");      // 내 폴더 keys.js의 키
  if (key === "") {
    setState(result, "error", "이 폴더의 keys.js에 OMDB_KEY가 없습니다");
    return;
  }
  if (getKey("TMDB_KEY") === "") {
    setState(result, "error", "이 폴더의 keys.js에 TMDB_KEY가 없습니다");
    return;
  }
  if (input === "") {
    setState(result, "empty", "영화 제목을 적고 점수 보기를 누르세요.");
    return;
  }
  setState(result, "loading", "점수를 찾는 중입니다.");
  try {
    // 1. TMDB 영화 번호 : 상세 페이지에서 ?id=로 오면 그 번호, 아니면 제목으로 검색한 첫 영화
    let id = input;
    if (isNaN(input)) {
      const found = await fetchJSON(tmdbUrl("search/movie", { query: input }));
      if (found.results.length === 0) {
        setState(result, "empty", "'" + input + "' 영화를 찾지 못했습니다. 제목을 다시 확인해 주세요.");
        return;
      }
      id = found.results[0].id;
    }
    // 2. TMDB 상세 : 한국어 제목, 포스터, 관객 평점, IMDb 번호(imdb_id)
    const tmdb = await fetchJSON(tmdbUrl("movie/" + id));
    if (!tmdb.imdb_id) {
      setState(result, "empty", "'" + tmdb.title + "'은(는) IMDb 번호가 없어 평론가 점수를 찾을 수 없습니다.");
      return;
    }
    // 3. OMDb : IMDb 번호로 평론가 점수, 감독, 출연, 수상
    const omdb = await fetchJSON(omdbUrl(tmdb.imdb_id, key));
    if (omdb.Response === "False") {
      throw new Error(omdb.Error);     // 예: Movie not found!, Invalid API key!
    }
    setState(result, "done", "");
    renderCompare(tmdb, omdb);
  } catch (err) {
    let why = "";
    if (err.message.includes("401")) {
      why = " OMDb 키가 맞는지, 메일로 온 활성화 링크를 눌렀는지, 하루 1,000번을 넘지 않았는지 확인하세요.";
    }
    setState(result, "error", "점수를 불러오지 못했습니다(" + err.message + ")." + why);
  }
}

// ===== 이벤트 =====

// 점수 보기 버튼이나 Enter
document.getElementById("searchForm").addEventListener("submit", function (e) {
  e.preventDefault();   // 폼이 페이지를 새로 고치지 않게
  loadCompare(document.getElementById("q").value.trim());
});

// 첫 화면 : 상세 페이지에서 ?id=영화번호로 들어오면 그 영화로 바로, 아니면 안내 문구
const firstId = (getParam("id") || "").trim();
if (firstId !== "") {
  loadCompare(firstId);
} else {
  setState(document.getElementById("result"), "empty", "영화 제목을 적고 점수 보기를 누르세요.");
}
