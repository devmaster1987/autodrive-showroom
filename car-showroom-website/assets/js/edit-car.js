// =====================================
// Edit Car Functionality
// =====================================


document.addEventListener(
    "DOMContentLoaded",
    () => {


        const form =
            document.getElementById(
                "editCarForm"
            );



        if (!form) return;





        // Get ID from URL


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





        if (!car) {

            alert(
                "Car not found"
            );

            return;

        }






        // Form Fields


        const inputs =
            form.querySelectorAll(
                "input, select, textarea"
            );







        inputs[0].value =
            car.name;



        inputs[1].value =
            car.brand;



        inputs[2].value =
            car.price;



        inputs[3].value =
            car.year;



        inputs[4].value =
            car.fuel;



        inputs[5].value =
            car.transmission;



        inputs[6].value =
            car.engine;



        inputs[7].value =
            car.mileage;



        inputs[8].value =
            car.image;



        inputs[9].value =
            car.description;



        inputs[10].value =
            car.status;







        // Image Preview


        const preview =
            document.getElementById(
                "imagePreview"
            );



        if (preview) {

            preview.src =
                car.image;

        }







        // Update Car


        form.addEventListener(
            "submit",
            (e) => {


                e.preventDefault();





                const updatedCar = {


                    id: Number(carId),


                    name:
                        inputs[0].value,


                    brand:
                        inputs[1].value,


                    price:
                        Number(inputs[2].value),


                    year:
                        Number(inputs[3].value),


                    fuel:
                        inputs[4].value,


                    transmission:
                        inputs[5].value,


                    engine:
                        inputs[6].value,


                    mileage:
                        inputs[7].value,


                    image:
                        inputs[8].value,


                    description:
                        inputs[9].value,


                    status:
                        inputs[10].value



                };







                updateCar(updatedCar);





                alert(
                    "Car Updated Successfully!"
                );





                window.location.href =
                    "manage-cars.html";



            });





    });