function showToast(message, type = "error") {
  const toast = document.getElementById("toast");
  const text = document.getElementById("toastText");
  const icon = toast.querySelector(".toast-icon");

  text.innerText = message;

  toast.className = "toast show";
  if (type === "success") {
    toast.classList.add("success");
    icon.innerText = "✅";
  } else {
    icon.innerText = "⚠️";
  }

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function register() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  if (!username || !password || !confirm) {
    showToast("กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  if (password.length < 4) {
    showToast("รหัสผ่านต้องมีอย่างน้อย 4 ตัว");
    return;
  }

  if (password !== confirm) {
    showToast("รหัสผ่านไม่ตรงกัน");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.some(u => u.username === username)) {
    showToast("Username นี้ถูกใช้แล้ว");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  showToast("สมัครสมาชิกสำเร็จ 🎉", "success");

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
}
