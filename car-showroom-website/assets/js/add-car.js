// =====================================
// Add Car Functionality
// =====================================


document.addEventListener(
    "DOMContentLoaded",
    () => {


        const form =
            document.getElementById(
                "addCarForm"
            );



        if (!form) return;




        form.addEventListener(
            "submit",
            (e) => {


                e.preventDefault();




                const inputs =
                    form.querySelectorAll(
                        "input, select, textarea"
                    );





                const newCar = {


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







                addCar(newCar);





                alert(
                    "Car Added Successfully!"
                );





                form.reset();





                window.location.href =
                    "manage-cars.html";



            });


    });