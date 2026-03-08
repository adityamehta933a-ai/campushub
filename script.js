let rides=JSON.parse(localStorage.getItem("rides")||"[]")

function addRide(){

let driver=document.getElementById("driver").value
let from=document.getElementById("from").value
let to=document.getElementById("to").value
let price=document.getElementById("price").value
let seats=document.getElementById("seats").value

rides.push({driver,from,to,price,seats})

localStorage.setItem("rides",JSON.stringify(rides))

renderRides()

}

function renderRides(){

let list=document.getElementById("ridesList")

if(!list) return

list.innerHTML=""

rides.forEach((r,i)=>{

list.innerHTML+=`
<div>
${r.driver} : ${r.from} → ${r.to}
<br>Price ₹${r.price}
<br>Seats ${r.seats}
<br>
<button onclick="bookRide(${i})">Book</button>
</div>
`

})

}

function bookRide(i){

if(rides[i].seats<=0){
alert("No seats")
return
}

rides[i].seats--

let earnings=parseInt(localStorage.getItem("earnings")||0)
earnings+=5

localStorage.setItem("earnings",earnings)

localStorage.setItem("rides",JSON.stringify(rides))

renderRides()

}

function loadUser(){

let user=JSON.parse(localStorage.getItem("currentUser"))

if(user){
document.getElementById("username").innerText="Welcome "+user.name
}

let earn=localStorage.getItem("earnings")||0
document.getElementById("earnings").innerText=earn

}

function addItem(){

let name=document.getElementById("itemName").value
let price=document.getElementById("itemPrice").value

let items=JSON.parse(localStorage.getItem("items")||"[]")

items.push({name,price})

localStorage.setItem("items",JSON.stringify(items))

renderItems()

}

function renderItems(){

let items=JSON.parse(localStorage.getItem("items")||"[]")

let list=document.getElementById("itemsList")

if(!list) return

list.innerHTML=""

items.forEach(i=>{

list.innerHTML+=`<div>${i.name} - ₹${i.price}</div>`

})

}

function addResource(){

let name=document.getElementById("resourceName").value
let link=document.getElementById("resourceLink").value

let r=JSON.parse(localStorage.getItem("resources")||"[]")

r.push({name,link})

localStorage.setItem("resources",JSON.stringify(r))

renderResources()

}

function renderResources(){

let r=JSON.parse(localStorage.getItem("resources")||"[]")

let list=document.getElementById("resourceList")

if(!list) return

list.innerHTML=""

r.forEach(i=>{

list.innerHTML+=`<div><a href="${i.link}" target="_blank">${i.name}</a></div>`

})

}

function addLost(){

let item=document.getElementById("lostItem").value
let contact=document.getElementById("contact").value

let lost=JSON.parse(localStorage.getItem("lost")||"[]")

lost.push({item,contact})

localStorage.setItem("lost",JSON.stringify(lost))

renderLost()

}

function renderLost(){

let lost=JSON.parse(localStorage.getItem("lost")||"[]")

let list=document.getElementById("lostList")

if(!list) return

list.innerHTML=""

lost.forEach(l=>{

list.innerHTML+=`<div>${l.item} - ${l.contact}</div>`

})

}

function sendMessage(){

let msg=document.getElementById("message").value

let chats=JSON.parse(localStorage.getItem("chats")||"[]")

chats.push(msg)

localStorage.setItem("chats",JSON.stringify(chats))

renderChat()

}

function renderChat(){

let chats=JSON.parse(localStorage.getItem("chats")||"[]")

let box=document.getElementById("chatBox")

if(!box) return

box.innerHTML=""

chats.forEach(c=>{
box.innerHTML+=`<div>${c}</div>`
})

}