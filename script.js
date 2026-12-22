fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
.then(res => res.json())
.then(data => {
    console.log(data)
    display(data)
})
.catch(err => console.log(err))

let itemContainer = document.querySelector("#item-container")


function display (allItems){
    allItems.drinks.forEach(item => {
        const div = document.createElement("div")
        div.classList.add('card')
        div.innerHTML = `
        <img src="${item.strDrinkThumb}" class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">Name: ${item.strDrink}</h5>
                            <h5 class="card-title">Category : ${item.strCategory}</h5>
                            <p class="card-text">Instruction ${item.strInstructions.slice(0,15)}...</p>
                        </div>

                        <div class="card-body">
                            <a href="#" class="card-link btn btn-outline-success  fw-bold">Add to Card</a>
                            <a href="#" class="card-link btn btn-outline-info fw-bold">Details</a>
                        </div>
                        `
        itemContainer.appendChild(div)
    });
}