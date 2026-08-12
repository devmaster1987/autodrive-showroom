// =====================================
// Test Drive Booking
// =====================================


document.addEventListener(
    "DOMContentLoaded",
    () => {


        const form =
            document.getElementById(
                "bookingForm"
            );



        if (!form) return;





        form.addEventListener(
            "submit",
            (e) => {


                e.preventDefault();




                const booking = {


                    name:
                        document.getElementById(
                            "customerName"
                        ).value,


                    email:
                        document.getElementById(
                            "customerEmail"
                        ).value,


                    phone:
                        document.getElementById(
                            "customerPhone"
                        ).value,


                    car:
                        document.getElementById(
                            "selectedCar"
                        ).value,


                    date:
                        document.getElementById(
                            "driveDate"
                        ).value,


                    time:
                        document.getElementById(
                            "driveTime"
                        ).value,


                    status:
                        "Pending"


                };





                addBooking(
                    booking
                );





                alert(
                    "Test Drive Booked Successfully!"
                );



                form.reset();



            });



    });