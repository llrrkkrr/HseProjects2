function createCard(coffee){ /* создание функции */
    return `  
        <div class="col-12 col-md-6 col-lg-3 mb-4"> 
            <div class="card h-100"> 
                <img src="${coffee.img}"
                    class="card-img-top"
                    alt="${coffee.name}">

                <div class="card-body text-center d-flex flex-column">
                    <h5 class="card-title">${coffee.name}</h5>
                    <p class="card-text">${coffee.describtion}</p>
                    <p>${coffee.volume} мл </p>
                    <p>${coffee.price} рублей</p>
                    <div class="mt-auto">
                        <label>
                            <input type="checkbox"
                                class="form-check-input"
                                    name="coffee"
                                    value="${coffee.name}">
                                    Заказать
                        </label>
                    </div>
                </div>
            </div>
        </div>
    `;
}


fetch("data/coffee.json")
    .then(response => response.json())
    .then(data => {

        const coffeeList = document.getElementById("coffee-list");
        const sortSelect = document.getElementById("sort");

        function renderCards(coffees) {
            coffeeList.innerHTML = "";

            coffees.forEach(coffee => {
                coffeeList.innerHTML += createCard(coffee);
            });
        }

        renderCards(data);

        sortSelect.addEventListener("change", function() {

            let sortedCoffee = [...data];

            if (sortSelect.value === "price-asc") {
                sortedCoffee.sort((a, b) => a.price - b.price);
            }

            if (sortSelect.value === "price-desc") {
                sortedCoffee.sort((a, b) => b.price - a.price);
            }

            if (sortSelect.value === "name-asc") {
                sortedCoffee.sort((a, b) => a.name.localeCompare(b.name, "ru"));
            }

            if (sortSelect.value === "name-desc") {
                sortedCoffee.sort((a, b) => b.name.localeCompare(a.name, "ru"));
            }

            renderCards(sortedCoffee);
        });
    });