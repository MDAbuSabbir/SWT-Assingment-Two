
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
                            <button onclick="addToCart('${item.idDrink}') " class="add_to_cart card-link btn btn-outline-success  fw-bold">Add to Group</button>
                            <button  
                            type="button" data-bs-toggle="modal"
                            data-bs-target="#myModal"
                            onclick="seeDetails('${item.idDrink}') " 
                            class="card-link btn btn-outline-info fw-bold">Details</button>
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

// Add to Group section

let cartItemContainer = document.getElementById("cart_list_container")
let itemCount = document.getElementById("item-count")
function addToCart (id)
{
    const cartArray = Array.from(cartItemContainer.children)
    const count = cartArray.length
    console.log(count)
    if(count +1>7)
    {
        alert("You cannot Add More than 7 items")
        return
    }
    
    const clickBtn = event.target
    clickBtn.classList.add('disabled')


    const slctDrink = allDrinks.find(drink => drink.idDrink === id)
    const div = document.createElement('div')
    const li = document.createElement("li")
    li.classList.add("list-group-item")
    div.classList.add('d-flex','justify-content-center','align-items-center','hstack','gap-2' )
    div.innerHTML = `
    <span class="fw-bold fs-6">${count+1}</span>
    <img src="${slctDrink.strDrinkThumb}" alt="" class="w-25 m-3 rounded-circle">
    <span class="fw-bold">${slctDrink.strDrink}</span>
    `
    const crsBtn = document.createElement("button")
    crsBtn.classList.add('btn','ms-auto','fw-bold','border-0')
    crsBtn.textContent = '❌'

    crsBtn.onclick = function()
    {
        removeItem(clickBtn)
    }

    div.appendChild(crsBtn)
    li.appendChild(div)
    cartItemContainer.appendChild(li)
    itemCount.innerText=''
    itemCount.textContent = count + 1
}

function seeDetails(id)
{
    const slctDrink = allDrinks.find(drink => drink.idDrink === id)

    // Modal Start From Here
    const div = document.createElement("div")
    const modTitle = document.getElementById("modTitle")
    const modBody = document.getElementById("modBody")
    modTitle.textContent = slctDrink.strDrink
    modBody.innerHTML = `
    <img src="${slctDrink.strDrinkThumb}" alt="" class="w-100 mb-3">
    <h4>Cagegory : ${slctDrink.strCategory}</h4>
    <h3>Present in : ${slctDrink.strGlass}</h3>
    <p>  Instruction : ${slctDrink.strInstructions}</p>
    `
    

    // Modal End Here
}

function removeItem(clickBtn)
{
    clickBtn.classList.remove("disabled")
    event.target.closest("li").remove()
    const cartArray = Array.from(cartItemContainer.children)
    const count = cartArray.length 
    itemCount.innerText=''
    itemCount.textContent = count

}