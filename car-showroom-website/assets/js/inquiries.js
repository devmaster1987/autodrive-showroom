// =====================================
// Admin Inquiry Management
// =====================================


document.addEventListener(
    "DOMContentLoaded",
    () => {


        const tableBody =
            document.querySelector(
                ".panel table tbody"
            );



        if (!tableBody) return;





        function loadInquiries() {


            const inquiries =
                getInquiries();



            tableBody.innerHTML = "";





            if (inquiries.length === 0) {


                tableBody.innerHTML = `

<tr>

<td colspan="6">

No inquiries found

</td>

</tr>

`;


                return;


            }






            inquiries.forEach(
                (item) => {


                    const row =
                        document.createElement(
                            "tr"
                        );



                    row.innerHTML = `


<td>

<div class="customer">

<strong>
${item.name}
</strong>


<p>
Customer
</p>


</div>

</td>





<td>


<p>
${item.email}
</p>


<p>
${item.phone}
</p>


</td>






<td>

${item.message}

</td>






<td>

${item.date}

</td>






<td>


<span class="status ${item.status.toLowerCase()}">

${item.status}

</span>


</td>






<td>


<button

class="reply-btn"

data-id="${item.id}">

Reply

</button>



<button

class="delete-btn"

data-id="${item.id}">

Delete

</button>



</td>



`;




                    tableBody.appendChild(
                        row
                    );



                });



        }









        // Actions


        tableBody.addEventListener(
            "click",
            (e) => {


                const id =
                    e.target.dataset.id;



                if (!id) return;





                let inquiries =
                    getInquiries();






                // Reply


                if (
                    e.target.classList.contains(
                        "reply-btn"
                    )
                ) {



                    inquiries =
                        inquiries.map(
                            item => {


                                if (item.id == id) {

                                    item.status =
                                        "Replied";

                                }


                                return item;


                            });



                    saveInquiries(
                        inquiries
                    );


                    loadInquiries();



                }






                // Delete


                if (
                    e.target.classList.contains(
                        "delete-btn"
                    )
                ) {



                    inquiries =
                        inquiries.filter(
                            item =>
                                item.id != id
                        );



                    saveInquiries(
                        inquiries
                    );



                    loadInquiries();



                }



            });







        loadInquiries();



    });