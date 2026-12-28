/* 所有設定集中在這一個檔案。以後搬到別的網址，只要改這裡（和 Google 後台的兩個網址）。
 * 這兩個值本來就是公開的，不是密碼：真正的保護是 Google 後台「只准這個網址使用」。 */
window.BOOK_CONFIG = {
  clientId: '787937704394-cbcbcjaggvaqtjp6t11cp1hpabuk8ohs.apps.googleusercontent.com', // 用戶端 ID：xxxxxxxx.apps.googleusercontent.com
  apiKey: '',   // API 金鑰：只給「選檔視窗」用
  // 功能開關：true＝大家都能用。之後可以改成依「家庭」決定，由主要負責人一人代表整個家庭。
  // 看舊帳、匯出、回報問題不在這裡，永遠開著。
  features: { family: true, qr: true, invoiceCsv: true, importApp: true, photo: true, stats: true }
};
