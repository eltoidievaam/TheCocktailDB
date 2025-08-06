// const API_URL = "www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita"
// const foodDiv = document.getElementById("foods")
// const freeBtn = document.getElementById("free-btn")
// freeBtn.onclick = () => {
//     window.location.href = "api.html"
// }

// let foods = null

// function getFoods() {
//     fetch(API_URL)
//         .then(response => response.json())
//         .then(data => {
//             console.log(data.meals);
//             foods = data.meals
//             for (const f of data.meals) {
//                 foodDiv.innerHTML += `
//         <div class="card" style="width: 18rem;">
//   <img src="${f.strMealThumb}" class="card-img-top" alt="...">
//   <div class="card-body">
//     <h5 class="card-title text-center">${f.strMeal}</h5>
//   </div>
// </div>`
//             }
//         })
// }

// const cards = document.querySelectorAll()

// getFoods()





const API_URL = "https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a";

const foodDiv = document.getElementById("foods");
const freeBtn = document.getElementById("free-btn");

freeBtn.onclick = () => {
    window.location.href = "api.html";
};

function getFoods() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            console.log(data.drinks);
            const drinks = data.drinks;

            if (!drinks || drinks.length === 0) {
                foodDiv.innerHTML = "<p style='color:white;'>Коктейль табылган жок.</p>";
                return;
            }

            for (const drink of drinks) {
                foodDiv.innerHTML += `
                    <div class="card text-white bg-dark" style="width: 18rem;">
                        <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
                        <div class="card-body">
                            <h5 class="card-title text-center ">${drink.strDrink}</h5>
                        </div>
                    </div>`;
            }
        })
        .catch(error => {
            console.error("Маалыматты жүктөөдө ката:", error);
            foodDiv.innerHTML = "<p style='color:white;'>Сервер менен байланышууда ката кетти.</p>";
        });
}

getFoods();



