function createCard(educate){ /* создание функции */
    return `  
        <div class="col-12 col-md-6 col-lg-4 mb-4"> 
            <div class="card h-100"> 
                <img src="${educate.img}"
                    class="card-img-top"
                    alt="${educate.name}">

                <div class="card-body text-center d-flex flex-column">
                    <h5 class="card-title">${educate.profession}</h5>
                    <h6 class="text">${educate.name}</h6>
                    <a href="mailto:${educate.email}">${educate.email}</a>
                    <a>${educate.site ? 
                        `<a href="${educate.site}" target="_blank">
                            Сайт на портале ВШЭ
                        </a>` : ""}</a>
                    <a>${educate.point1 ? 
                        `<a href="${educate.point1}" target="_blank">
                            Контрольная работа №1
                        </a>` : ""}</a>
                    <a>${educate.point2 ? 
                        `<a href="${educate.point2}" target="_blank">
                            Контрольная работа №2
                        </a>` : ""}</a>
                </div>
            </div>
        </div>
    `;
}

fetch("data/educate.json")
    .then(response => response.json())
    .then(data => {

        const educateList = document.getElementById("educate-list");

        function renderCards(educates) {
            educateList.innerHTML = "";

            educates.forEach(educate => {
                educateList.innerHTML += createCard(educate);
            });
        }

        renderCards(data);
    });
