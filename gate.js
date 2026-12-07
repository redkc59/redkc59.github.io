/*
  Haylynn의 작업실 — 비밀번호 잠금 화면
  각 페이지 <head>에 이렇게 넣어요:  <script src="../gate.js" data-key="english"></script>

  ▶ 비밀번호 바꾸는 법
    비밀번호는 그대로 적지 않고 '암호화한 값(hash)'으로 적어요. (페이지 소스를 열어도 비밀번호가 보이지 않게)
    1) 아무 페이지에서 잠금 화면을 연 뒤, 주소 끝에 #hash 를 붙여 열어요.  예: .../수업자료실/#hash
    2) 화면 아래 '암호값 만들기' 칸에 새 비밀번호를 넣으면 암호값이 나와요.
    3) 그 값을 아래 hash 자리에 붙여 넣어요. hint(힌트)도 바꿀 수 있어요.

  ※ 깃허브 홈페이지는 누구나 파일을 볼 수 있는 곳이라, 이 잠금은 '가벼운 문'이에요.
     정말 중요한 자료(개인정보 등)는 올리지 마세요.
*/
(function () {
  var GATES = {
    english:  { title: "영어 수업",   hint: "lasthost", hash: "24d32e4102b3501f3fe18b9d51960f7bfab4a9952dd78b28e4402615881e8f52" },
    class:    { title: "수업자료실",  hint: "최고숫자", hash: "db5751c26c907985f945c4230a37cee60836a26c57dde2fdbddca94802f5868d" },
    homework: { title: "과제 제출함", hint: "최고숫자", hash: "db5751c26c907985f945c4230a37cee60836a26c57dde2fdbddca94802f5868d" },
    work:     { title: "업무자료실",  hint: "lasthost", hash: "24d32e4102b3501f3fe18b9d51960f7bfab4a9952dd78b28e4402615881e8f52" }
  };

  var me = document.currentScript;
  var key = me && me.getAttribute("data-key");
  var gate = GATES[key];
  if (!gate) return;

  var STORE = "haylynn-gate-" + key;
  try { if (sessionStorage.getItem(STORE) === gate.hash) return; } catch (e) {}

  var root = document.documentElement;
  root.classList.add("gate-locked");

  var css = document.createElement("style");
  css.textContent =
    "html.gate-locked body > :not(#gate){display:none !important}" +
    "#gate{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#fff;" +
      "font-family:'Pretendard',-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:#1f2a33}" +
    "#gate .box{width:100%;max-width:430px;text-align:center}" +
    "#gate .lock{width:64px;height:72px;margin:0 auto}" +
    "#gate h1{margin:26px 0 0;font-size:24px;font-weight:800;letter-spacing:-0.01em}" +
    "#gate .where{margin:8px 0 0;color:#8b5a3c;font-size:15px;font-weight:600}" +
    "#gate .hint{margin:10px 0 0;color:#6b7680;font-size:15px}" +
    "#gate input{display:block;width:100%;margin:30px 0 0;padding:20px;font:inherit;font-size:20px;text-align:center;" +
      "border:2px solid #d9c3b1;border-radius:16px;outline:none;color:#1f2a33;background:#fff}" +
    "#gate input:focus{border-color:#a8704a;box-shadow:0 0 0 4px rgba(168,112,74,.12)}" +
    "#gate input.wrong{border-color:#e06c6c;animation:gshake .35s}" +
    "#gate button{display:block;width:100%;margin:16px 0 0;padding:17px;font:inherit;font-size:17px;font-weight:700;" +
      "color:#fff;background:#a8704a;border:0;border-radius:16px;cursor:pointer}" +
    "#gate button:hover{background:#8b5a3c}" +
    "#gate .msg{min-height:22px;margin:12px 0 0;color:#d05555;font-size:14.5px}" +
    "#gate .home{display:inline-block;margin:34px 0 0;color:#6b7680;font-weight:700;text-decoration:none;font-size:16px}" +
    "#gate .home:hover{color:#1f2a33}" +
    "#gate .maker{margin:28px 0 0;padding:16px;border-radius:14px;background:#f6faf8;font-size:13.5px;color:#48535c;text-align:left;word-break:break-all}" +
    "#gate .maker input{margin:8px 0 0;padding:10px;font-size:15px;border-width:1px}" +
    "@keyframes gshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}";
  document.head.appendChild(css);

  function sha256(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }

  function build() {
    var wrap = document.createElement("div");
    wrap.id = "gate";
    wrap.innerHTML =
      '<form class="box" autocomplete="off">' +
        '<svg class="lock" viewBox="0 0 64 72" aria-hidden="true">' +
          '<path d="M18 32 V22 a14 14 0 0 1 28 0 V32" fill="none" stroke="#a8704a" stroke-width="6" stroke-linecap="round"/>' +
          '<rect x="6" y="30" width="52" height="38" rx="9" fill="#f3e6da"/>' +
          '<circle cx="32" cy="46" r="5.5" fill="#a8704a"/>' +
          '<rect x="29.5" y="48" width="5" height="10" rx="2.5" fill="#a8704a"/>' +
        '</svg>' +
        '<h1>비밀번호를 입력하세요</h1>' +
        '<p class="where"></p>' +
        '<p class="hint"></p>' +
        '<input type="password" aria-label="비밀번호" autofocus>' +
        '<button type="submit">들어가기</button>' +
        '<p class="msg" role="alert"></p>' +
        '<a class="home" href="../">← 처음 화면으로 돌아가기</a>' +
      '</form>';
    wrap.querySelector(".where").textContent = gate.title;
    wrap.querySelector(".hint").textContent = "힌트: " + gate.hint;
    document.body.insertBefore(wrap, document.body.firstChild);

    var form = wrap.querySelector("form");
    var input = wrap.querySelector("input");
    var msg = wrap.querySelector(".msg");
    input.focus();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!window.crypto || !crypto.subtle) {
        msg.textContent = "이 브라우저에서는 열 수 없어요. 다른 브라우저로 열어 보세요.";
        return;
      }
      sha256(input.value.trim()).then(function (h) {
        if (h === gate.hash) {
          try { sessionStorage.setItem(STORE, h); } catch (e) {}
          root.classList.remove("gate-locked");
          wrap.remove();
        } else {
          msg.textContent = "비밀번호가 맞지 않아요. 다시 입력해 보세요.";
          input.classList.remove("wrong"); void input.offsetWidth; input.classList.add("wrong");
          input.select();
        }
      });
    });

    // 선생님용: 주소 끝에 #hash 를 붙이면 새 비밀번호의 암호값을 만들 수 있어요.
    if (location.hash === "#hash" && window.crypto && crypto.subtle) {
      var maker = document.createElement("div");
      maker.className = "maker";
      maker.innerHTML = '<b>암호값 만들기 (선생님용)</b><br>새 비밀번호를 넣으면 gate.js에 붙여 넣을 값이 나와요.' +
        '<input type="text" placeholder="새 비밀번호"><div class="out" style="margin-top:8px;font-family:monospace"></div>';
      form.appendChild(maker);
      var mi = maker.querySelector("input"), out = maker.querySelector(".out");
      mi.addEventListener("keydown", function (e) { if (e.key === "Enter") e.preventDefault(); });
      mi.addEventListener("input", function () {
        var v = mi.value.trim();
        if (!v) { out.textContent = ""; return; }
        sha256(v).then(function (h) { out.textContent = h; });
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
