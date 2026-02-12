function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("กรุณากรอก Username และ Password");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  // หา user ที่สมัครไว้
  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    alert("Username หรือ Password ไม่ถูกต้อง");
    return;
  }

  // ✅ ตรงนี้คือจุดสำคัญที่สุด
  localStorage.setItem("currentUser", username);

  // ไปหน้า Home
  window.location.href = "home.html";
}
