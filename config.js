/* RM 업무지원 워크숍 페이지 공통 설정 */
const ENDPOINT = "https://script.google.com/macros/s/AKfycbya78xr_AXvFy2mKXPf6yAVi3-n8LW-wgY7LV3lXlD-2U7Ht-eLkCKQ-r1UlhYhmvkwPw/exec";
const TEAMS = 10;        // Code.gs의 TEAMS와 같게
const MAX_PHOTOS = 3;    // Code.gs의 MAX_PHOTOS와 같게
const PLAN_KEY = "f74a0f0ffd";    // 타임테이블을 읽고 고칠 때 씀 (시트 현황 탭의 타임테이블 열쇠와 같게)
const SHEET = "https://docs.google.com/spreadsheets/d/1Z_4e0sqAjwuAL2TKQ4f7UzQq3Yy20yROH9CwN-H7LiM/edit";
const SITE = "https://richncohckim-bot.github.io/rm/";

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem("rm:" + key);
    if (value === null) localStorage.removeItem("rm:" + key);
    else localStorage.setItem("rm:" + key, value);
  } catch (e) {}
  return null;
}
async function api(payload) {
  const res = await fetch(ENDPOINT, { method: "POST", body: JSON.stringify(payload) });
  return res.json();
}
async function apiGet(params) {
  const res = await fetch(ENDPOINT + "?" + new URLSearchParams(params));
  return res.json();
}
