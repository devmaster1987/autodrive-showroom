// =====================================
// Contact Form Validation
// =====================================


document.addEventListener(
    "DOMContentLoaded",
    () => {


        const form =
            document.getElementById(
                "contactForm"
            );



        if (!form) return;



        const message =
            document.getElementById(
                "formMessage"
            );





        form.addEventListener(
            "submit",
            (e) => {


                e.preventDefault();




                const name =
                    document.getElementById(
                        "name"
                    ).value.trim();



                const email =
                    document.getElementById(
                        "email"
                    ).value.trim();



                const phone =
                    document.getElementById(
                        "phone"
                    ).value.trim();



                const car =
                    document.getElementById(
                        "car"
                    ).value;



                const userMessage =
                    document.getElementById(
                        "message"
                    ).value.trim();





                // Empty Check

                if (
                    name === "" ||
                    email === "" ||
                    phone === "" ||
                    car === "" ||
                    userMessage === ""
                ) {

                    message.textContent =
                        "Please fill all fields.";

                    message.style.color =
                        "red";

                    return;

                }







                // Email Validation

                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



                if (
                    !emailPattern.test(email)
                ) {

                    message.textContent =
                        "Please enter a valid email.";

                    message.style.color =
                        "red";

                    return;

                }







                // Phone Validation

                if (
                    phone.length < 8
                ) {

                    message.textContent =
                        "Please enter valid phone number.";

                    message.style.color =
                        "red";

                    return;

                }







                // Success


                message.textContent =
                    "Thank you! Your inquiry has been submitted.";

                message.style.color =
                    "green";



                form.reset();



            }

        );



    });

















// =====================================
// Test Drive Booking Validation
// =====================================


const bookingForm =
    document.getElementById(
        "bookingForm"
    );



if (bookingForm) {


    bookingForm.addEventListener(
        "submit",
        (e) => {


            e.preventDefault();



            const name =
                document.getElementById(
                    "customerName"
                ).value.trim();



            const email =
                document.getElementById(
                    "customerEmail"
                ).value.trim();



            const phone =
                document.getElementById(
                    "customerPhone"
                ).value.trim();



            const car =
                document.getElementById(
                    "selectedCar"
                ).value;



            const date =
                document.getElementById(
                    "driveDate"
                ).value;



            const time =
                document.getElementById(
                    "driveTime"
                ).value;



            const msg =
                document.getElementById(
                    "bookingMessage"
                );





            if (
                !name ||
                !email ||
                !phone ||
                !car ||
                !date ||
                !time
            ) {

                msg.textContent =
                    "Please complete all required fields.";

                msg.style.color =
                    "red";

                return;

            }




            msg.textContent =
                "Your test drive has been booked successfully!";

            msg.style.color =
                "green";



            bookingForm.reset();



        }

    );


}