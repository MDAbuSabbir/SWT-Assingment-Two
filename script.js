
let allDrinks = []
fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
.then(res => res.json())
.then(data => {
    console.log(data)
    display(data.drinks)
    allDrinks = data.drinks
})
.catch(err => console.log(err))

let itemContainer = document.querySelector("#item-container")

function display (allItems){
    itemContainer.innerHTML = ""
    allItems.forEach(item => {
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

// Seacrch Bar Functions

const navForm = document.querySelector("#nav_form")
const navInut = document.querySelector("#nav_input") 
const navBtn = document.querySelector("#nav_btn")

navForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    const keyword = navInut.value.trim().toLowerCase()
    if(keyword == "")
    {
        return display(allDrinks)
    }
    const filterdedDrinks = allDrinks.filter(drink =>{
        return  drink.strDrink.toLowerCase().includes(keyword)
    })
    display(filterdedDrinks)
    if (filterdedDrinks.length === 0)
    {
        itemContainer.innerHTML = '<h2 class = "m-auto display-1 fw-bolder text-danger"> Not found  </h2>'
    }
})