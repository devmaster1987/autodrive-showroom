// =====================================
// AutoDrive Car Database
// LocalStorage CRUD
// =====================================


const defaultCars = [

{
id:1,

name:"BMW X5",

brand:"BMW",

price:65000,

year:2025,

fuel:"Petrol",

engine:"3.0L Turbo",

mileage:"12 km/l",

transmission:"Automatic",

status:"Available",

image:
"https://images.unsplash.com/photo-1555215695-3004980ad54e",

description:
"Luxury SUV with premium comfort and advanced technology."

},



{
id:2,

name:"Toyota Camry",

brand:"Toyota",

price:35000,

year:2025,

fuel:"Hybrid",

engine:"2.5L Hybrid",

mileage:"18 km/l",

transmission:"Automatic",

status:"Available",

image:
"https://images.unsplash.com/photo-1623869675781-80aa31012a5a",

description:
"Reliable hybrid sedan with excellent fuel efficiency."

},



{
id:3,

name:"Mercedes C-Class",

brand:"Mercedes",

price:85000,

year:2025,

fuel:"Petrol",

engine:"2.0L Turbo",

mileage:"14 km/l",

transmission:"Automatic",

status:"Available",

image:
"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8",

description:
"Premium luxury sedan with modern technology."

}


];





// Get Cars

function getCars(){

let cars =
localStorage.getItem(
"autodrive_cars"
);


if(!cars){


localStorage.setItem(
"autodrive_cars",
JSON.stringify(defaultCars)
);


return defaultCars;


}


return JSON.parse(cars);


}






// Save Cars

function saveCars(cars){


localStorage.setItem(

"autodrive_cars",

JSON.stringify(cars)

);


}




// Add Car

function addCar(car){


const cars =
getCars();


car.id =
Date.now();



cars.push(car);



saveCars(cars);


}





// Delete Car

function deleteCar(id){


let cars =
getCars();



cars =
cars.filter(
car=>car.id != id
);



saveCars(cars);


}





// Update Car

function updateCar(updatedCar){


let cars =
getCars();



cars =
cars.map(
car=>{

if(car.id == updatedCar.id){

return updatedCar;

}


return car;


}
);



saveCars(cars);


}