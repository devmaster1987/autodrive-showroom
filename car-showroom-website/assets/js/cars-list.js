// =====================================
// Frontend Cars Listing
// =====================================


document.addEventListener(
"DOMContentLoaded",
()=>{


const carList =
document.getElementById(
"carList"
);



if(!carList) return;





function loadFrontendCars(){


const cars =
getCars();



carList.innerHTML = "";





cars.forEach(
car=>{



const card =
document.createElement(
"div"
);



card.className =
"car-card";





card.innerHTML = `


<img 
src="${car.image}"
alt="${car.name}">



<h3>
${car.name}
</h3>



<p>
${car.brand} • ${car.fuel}
</p>



<strong>
$${car.price.toLocaleString()}
</strong>




<a 
href="car-detail.html?id=${car.id}"
class="btn">

View Details

</a>



`;





carList.appendChild(card);



});



}



loadFrontendCars();




});