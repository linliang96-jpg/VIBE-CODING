let count = 0;

function showMessage() {
    count++;

    if (count >= 5) {
    document.getElementById("message").innerText =
        "Chúc mừng! Bạn đã nhấn đủ 5 lần!";

    document.getElementById("message").classList.add("success-message");

    } else {
    document.getElementById("message").innerText =
        "Bạn đã nhấn " + count + " lần. Hãy nhấn tiếp nhé!";

    document.getElementById("message").classList.remove("success-message");
    }
}

function resetCount() {
    count = 0;

    document.getElementById("message").classList.remove("success-message");

    document.getElementById("message").innerText =
        "Số lần nhấn đã được đặt lại về 0!";
}

function sayHello() {
    let name = document.getElementById("userName").value.trim();

    if (name === "") {
        document.getElementById("greeting").innerText =
            "Bạn chưa nhập tên! Vui lòng nhập tên nhé.";
    } else {
        document.getElementById("greeting").innerText =
            "Xin chào " + name + "! Rất vui được gặp bạn.";
    }
}

document.getElementById("helloButton")
    .addEventListener("click", sayHello);