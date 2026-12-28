/* RM 업무지원 워크숍 페이지 공통 설정 */
const ENDPOINT = "https://script.google.com/macros/s/AKfycbya78xr_AXvFy2mKXPf6yAVi3-n8LW-wgY7LV3lXlD-2U7Ht-eLkCKQ-r1UlhYhmvkwPw/exec";
const TEAMS = 10;        // Code.gs의 TEAMS와 같게
const MAX_PHOTOS = 3;    // Code.gs의 MAX_PHOTOS와 같게
const SITE = "https://richncohckim-bot.github.io/rm/";

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem("rm:" + key);
    if (value === null) localStorage.removeItem("rm:" + key);
    else localStorage.setItem("rm:" + key, value);
  } catch (e) {}
  return null;
}
/* 주소 끝 #k=열쇠를 읽어 이 브라우저에 기억. 열쇠는 이 파일이나 저장소에 적지 않음 */
function takeKey(name) {
  const m = location.hash.match(/k=([\w-]+)/);
  if (m) { store(name, m[1]); return m[1]; }
  return store(name) || "";
}
async function api(payload) {
  const res = await fetch(ENDPOINT, { method: "POST", body: JSON.stringify(payload) });
  return res.json();
}
async function apiGet(params) {
  const res = await fetch(ENDPOINT + "?" + new URLSearchParams(params));
  return res.json();
}
