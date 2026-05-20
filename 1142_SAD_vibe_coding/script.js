let currentUser = "";
let captchaPassed = false;

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("請輸入帳號密碼");
        return;
  if (!captchaPassed) {
    alert("請先完成圖片驗證");
    return;
}  
 
    currentUser = username;

    alert("登入成功：" + username);
}

function addPost() {
    if (currentUser === "") {
        alert("請先登入");
        return;
    }

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    const postList = document.getElementById("post-list");

    const postDiv = document.createElement("div");

    postDiv.className = "post";

    postDiv.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
        <small>發文者：${currentUser}</small>
        <br><br>
        <button onclick="likePost(this)">❤️ 按讚</button>
        <span>0</span>
    `;

    postList.prepend(postDiv);

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

    const span = button.nextElementSibling;

    let count = Number(span.innerText);
function likePost(button)
    count++;

    span.innerText = count;
}


function likePost(button) {

function checkCaptcha(isCat) {
    if (isCat) {
        captchaPassed = true;
        alert("驗證成功");
    } else {
        captchaPassed = false;
        alert("錯誤，這不是貓咪");
    }
}