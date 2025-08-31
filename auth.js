// تسجيل مستخدم جديد
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  // إنشاء حساب
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("registerName").value;
      const email = document.getElementById("registerEmail").value;
      const password = document.getElementById("registerPassword").value;

      const user = { name, email, password };
      localStorage.setItem("user", JSON.stringify(user));

      document.getElementById("registerMessage").innerText = "✅ تم التسجيل بنجاح!";
    });
  }

  // تسجيل الدخول
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (savedUser && savedUser.email === email && savedUser.password === password) {
        document.getElementById("loginMessage").innerText = "✅ تسجيل الدخول ناجح!";
        localStorage.setItem("loggedIn", "true");
        window.location.href = "index.html"; // يرجع للصفحة الرئيسية
      } else {
        document.getElementById("loginMessage").innerText = "❌ بيانات غير صحيحة";
      }
    });
  }
});
