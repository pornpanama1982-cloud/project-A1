function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    alert("กรุณากรอก Email และ Password");
    return;
  }

 
  if (email === "test@gmail.com" && password === "1234") {
    alert("Login สำเร็จ");
    
  } else {
    alert("Email หรือ Password ไม่ถูกต้อง");
  }
}
