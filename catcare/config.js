/* 放上網址前，把 Google 後台拿到的「用戶端 ID」填進來。
 * 這個值本來就是公開的，不是密碼；真正的保護是 Google 後台「只准這個網址使用」。
 * 空著時：APP 照樣能用，資料只存在使用者自己的手機或電腦，不會出現登入按鈕。 */
window.CATCARE_CONFIG = {
  fbShared: false, // 大家共用的回饋板：有真的收件處以後才改成 true。關著時，回饋是複製起來自己傳
  pay: { on: false, url: '', price: 0, days: 30, from: '' }, // 收費版：還沒定價、沒開帳號，先不開。要開之前先問過
  shot: { on: false, url: '' }, // 拍了就填：會產生費用，先不開。要開之前先問過
  clientId: '810675914577-oush97g0ofpkc1kr9inindsuvm78c9up.apps.googleusercontent.com' // 用戶端 ID（Google 專案 mycat，12/30）
};
