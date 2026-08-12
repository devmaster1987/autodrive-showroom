// =====================================
// Dynamic Car Detail Page
// =====================================


document.addEventListener(
"DOMContentLoaded",
()=>{


const params =
new URLSearchParams(
window.location.search
);



const carId =
params.get("id");




const cars =
getCars();



const car =
cars.find(
item =>
item.id == carId
);





if(!car){

document.querySelector(
".car-detail"
).innerHTML = `

<h2>
Car Not Found
</h2>

`;

return;

}






// Page Title

document.title =
`${car.name} | AutoDrive`;







// Main Image


const mainImage =
document.getElementById(
"mainCarImage"
);



if(mainImage){

mainImage.src =
car.image;

mainImage.alt =
car.name;

}








// Car Information


document.querySelector(
".car-info h1"
).textContent =
car.name;



document.querySelector(
".car-info h2"
).textContent =
"$" + car.price.toLocaleString();





document.querySelector(
".car-type"
).textContent =

`${car.year} • ${car.brand} • ${car.fuel}`;







const description =
document.querySelector(
".car-info > p"
);



if(description){

description.textContent =
car.description;

}








// Specs


const specs =
document.querySelectorAll(
".specs span"
);



if(specs.length >= 4){


specs[0].textContent =
car.engine;


specs[1].textContent =
car.fuel;


specs[2].textContent =
car.mileage;


specs[3].textContent =
car.transmission;


}






});