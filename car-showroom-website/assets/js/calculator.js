// ======================================
// EMI Calculator
// ======================================


document.addEventListener(
    "DOMContentLoaded",
    () => {


        const form =
            document.getElementById(
                "emiForm"
            );



        if (!form) return;




        form.addEventListener(
            "submit",
            (e) => {


                e.preventDefault();




                const price =
                    Number(
                        document.getElementById(
                            "carPrice"
                        ).value
                    );



                const down =
                    Number(
                        document.getElementById(
                            "downPayment"
                        ).value
                    );



                const rate =
                    Number(
                        document.getElementById(
                            "interestRate"
                        ).value
                    );



                const years =
                    Number(
                        document.getElementById(
                            "loanYears"
                        ).value
                    );






                // Loan Amount

                const loanAmount =
                    price - down;





                // Monthly interest

                const monthlyRate =
                    rate / 12 / 100;




                const months =
                    years * 12;





                // EMI Formula

                const emi =

                    loanAmount *
                    monthlyRate *
                    Math.pow(
                        1 + monthlyRate,
                        months
                    )
                    /
                    (
                        Math.pow(
                            1 + monthlyRate,
                            months
                        )
                        -
                        1
                    );






                const monthly =
                    Math.round(emi);





                const total =
                    monthly * months;






                document.getElementById(
                    "monthlyPayment"
                )
                    .textContent =
                    monthly.toLocaleString();





                document.getElementById(
                    "loanAmount"
                )
                    .textContent =
                    loanAmount.toLocaleString();





                document.getElementById(
                    "totalPayment"
                )
                    .textContent =
                    total.toLocaleString();




            }

        );


    });