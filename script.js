

// ====== تغيير لون الزر عند المرور عليه بالماوس ======
const nextButtons = document.querySelectorAll(".next-button");
nextButtons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.backgroundColor = "#007bff";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.backgroundColor = "#28a745";
  });
});

// ====== تأثير على الصور عند المرور ======
const images = document.querySelectorAll("img");
images.forEach(img => {
  img.addEventListener("mouseenter", () => {
    img.style.transform = "scale(1.05)";
    img.style.transition = "transform 0.3s ease";
  });
  img.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
  });
});



// ====== تأثير عند الضغط على روابط التواصل ======
const links = document.querySelectorAll("a");
links.forEach(link => {
 
});

// ====== حركة على العنوان الرئيسي عند تحميل الصفحة ======
window.addEventListener("load", () => {
  const title = document.querySelector("h1");
  if (title) {
    title.style.opacity = "0";
    title.style.transform = "translateY(-20px)";
    title.style.transition = "all 1s ease";

    setTimeout(() => {
      title.style.opacity = "1";
      title.style.transform = "translateY(0)";
    }, 200);
  }
})