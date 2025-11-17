// تأثير دخول الصفحة
document.addEventListener("DOMContentLoaded", () => {
    document.body.style.opacity = 0;
    setTimeout(() => {
        document.body.style.transition = "opacity 1s";
        document.body.style.opacity = 1;
    }, 200);
});


// Start Product
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("search");
  const categoryFilter = document.getElementById("categoryFilter");
  const products = document.querySelectorAll(".product-card");
  
  // دالة لتنظيف النصوص (عربي وإنجليزي)
  function normalize(text) {
      return text
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/[إأآا]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي");
  }
  
  function filterProducts() {
      const searchValue = normalize(searchInput.value.trim());
      const selectedCategory = normalize(categoryFilter.value.trim());
      
      products.forEach((product) => {
          const title = normalize(product.querySelector(".product-title").textContent);
          const category = normalize(product.querySelector(".product-meta").textContent);

          const matchesSearch = title.includes(searchValue) || category.includes(searchValue);
          const matchesCategory = !selectedCategory || category.includes(selectedCategory);
          
          if (matchesSearch && matchesCategory) {
              product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    }
    
    // تشغيل الفلترة عند الكتابة أو تغيير الفئة
    searchInput.addEventListener("input", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);
});
// End Product



