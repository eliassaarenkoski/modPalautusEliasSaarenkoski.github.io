
const form = document.querySelector("form");
const results = document.querySelector("#results");
form.addEventListener("submit", async function (evt) {

    evt.preventDefault();

    const value = document.querySelector("#query").value;

    const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${value}`
    );

    const data = await response.json();

    console.log(data);

    results.innerHTML = '';

    data.forEach(function(tvShow) {

        const article = document.createElement("article");

        article.innerHTML = `
            <h2>${tvShow.show.name}</h2>

            <a href="${tvShow.show.url}" target="_blank">
                Lisätietoja
            </a>

            <div>
                <img
                    src="${tvShow.show.image?.medium || ''}"
                    alt="${tvShow.show.name}"
                >
            </div>

            <div>
                ${tvShow.show.summary || 'Tiivistelmää ei saatavilla.'}
            </div>
        `;

        results.appendChild(article);

    });

});
