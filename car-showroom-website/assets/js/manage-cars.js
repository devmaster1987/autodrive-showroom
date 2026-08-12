// =====================================
// Manage Cars Dynamic Table
// =====================================


document.addEventListener(
"DOMContentLoaded",
()=>{


const tableBody =
document.querySelector(
"#carsTable tbody"
);



if(!tableBody) return;





function loadCars(){


const cars =
getCars();



tableBody.innerHTML = "";



cars.forEach(
car=>{


const row =
document.createElement(
"tr"
);



row.innerHTML = `


<td>

<img 
src="${car.image}"
class="table-car-img">

</td>


<td>
${car.name}
</td>


<td>
${car.brand}
</td>


<td>
$${car.price.toLocaleString()}
</td>


<td>

<span class="status ${
car.status === "Available"
? "available"
: "sold"
}">

${car.status}

</span>

</td>



<td>


<a 
href="edit-car.html?id=${car.id}"
class="edit-btn">

Edit

</a>



<button 
class="delete-btn"
data-id="${car.id}">

Delete

</button>



</td>


`;



tableBody.appendChild(row);



});




}





// Delete Event

tableBody.addEventListener(
"click",
(e)=>{


if(
e.target.classList.contains(
"delete-btn"
)
){



const id =
e.target.dataset.id;



if(
confirm(
"Delete this car?"
)
){


deleteCar(id);


loadCars();


}



}


});






loadCars();



});