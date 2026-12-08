const menuHTML = `
<nav class="nav nav-pills nav-fill flex-column flex-md-row mb-4">
    <a class="nav-link text-dark" data-page="home" href="mainpage.html">Главная</a>
    <a class="nav-link text-dark" data-page="shop" href="shop.html">Магазин</a>
    <a class="nav-link text-dark" data-page="educ" href="education.html">Образовательная программа</a>
    <a class="nav-link text-dark" data-page="form" href="forma.html">Форма</a>
</nav>
`;

const menuContainer = document.getElementById("menu");
menuContainer.innerHTML = menuHTML;

// Узнаем, какая страница открыта сейчас
const activePage = menuContainer.getAttribute("data-page");

// Находим нужную ссылку и включаем для неё темную подсветку
const activeLink = menuContainer.querySelector(`[data-page="${activePage}"]`);
if (activeLink) {
  activeLink.classList.remove("text-dark");
  activeLink.classList.add("active", "bg-dark", "text-white");
}

