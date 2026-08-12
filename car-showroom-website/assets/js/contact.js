// =====================================
// Contact Inquiry System
// =====================================


document.addEventListener(
    "DOMContentLoaded",
    () => {


        const form =
            document.getElementById(
                "contactForm"
            );



        if (!form) return;





        form.addEventListener(
            "submit",
            (e) => {


                e.preventDefault();




                const inquiry = {


                    name:
                        document.getElementById(
                            "contactName"
                        ).value,


                    email:
                        document.getElementById(
                            "contactEmail"
                        ).value,


                    phone:
                        document.getElementById(
                            "contactPhone"
                        ).value,


                    message:
                        document.getElementById(
                            "contactMessage"
                        ).value,


                    date:
                        new Date()
                            .toLocaleDateString(),


                    status:
                        "New"


                };






                addInquiry(
                    inquiry
                );






                alert(
                    "Message Sent Successfully!"
                );



                form.reset();



            });


    });
