// =====================================
// Dynamic Car Filter System
// =====================================


document.addEventListener(
    "DOMContentLoaded",
    () => {


        const carList =
            document.getElementById(
                "carList"
            );



        if (!carList) return;




        const search =
            document.getElementById(
                "searchCar"
            );



        const brand =
            document.getElementById(
                "brandFilter"
            );



        const fuel =
            document.getElementById(
                "fuelFilter"
            );



        const price =
            document.getElementById(
                "priceFilter"
            );






        function renderCars(
            cars
        ) {



            carList.innerHTML = "";





            if (cars.length === 0) {


                carList.innerHTML = `

<h2>
No Cars Found
</h2>

`;

                return;


            }






            cars.forEach(
                car => {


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









        function filterCars() {



            let cars =
                getCars();





            const searchValue =
                search?.value
                    .toLowerCase()
                    .trim();




            const brandValue =
                brand?.value;



            const fuelValue =
                fuel?.value;



            const priceValue =
                price?.value;






            cars =
                cars.filter(
                    car => {



                        let show = true;





                        // Search


                        if (
                            searchValue &&
                            !car.name
                                .toLowerCase()
                                .includes(searchValue)

                        ) {

                            show = false;

                        }





                        // Brand


                        if (

                            brandValue &&
                            brandValue !== "all" &&
                            car.brand !== brandValue

                        ) {

                            show = false;

                        }





                        // Fuel


                        if (

                            fuelValue &&
                            fuelValue !== "all" &&
                            car.fuel !== fuelValue

                        ) {

                            show = false;

                        }





                        // Price


                        if (priceValue === "low") {

                            if (car.price > 40000) {

                                show = false;

                            }

                        }



                        if (priceValue === "medium") {

                            if (
                                car.price < 40000 ||
                                car.price > 70000
                            ) {

                                show = false;

                            }

                        }



                        if (priceValue === "high") {

                            if (car.price < 70000) {

                                show = false;

                            }

                        }





                        return show;



                    });






            renderCars(cars);



        }









        // Events


        if (search) {

            search.addEventListener(
                "input",
                filterCars
            );

        }



        if (brand) {

            brand.addEventListener(
                "change",
                filterCars
            );

        }



        if (fuel) {

            fuel.addEventListener(
                "change",
                filterCars
            );

        }



        if (price) {

            price.addEventListener(
                "change",
                filterCars
            );

        }






        // Initial Load


        filterCars();



    });