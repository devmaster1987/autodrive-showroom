// =====================================
// Admin Bookings Management
// =====================================


document.addEventListener(
"DOMContentLoaded",
()=>{


const tableBody =
document.querySelector(
".panel table tbody"
);



if(!tableBody) return;





function loadBookings(){


const bookings =
getBookings();



tableBody.innerHTML = "";





if(bookings.length === 0){


tableBody.innerHTML = `

<tr>

<td colspan="6">

No bookings found

</td>

</tr>

`;


return;


}







bookings.forEach(
booking=>{


const row =
document.createElement(
"tr"
);



row.innerHTML = `


<td>

<div class="customer">

<strong>
${booking.name}
</strong>

<p>
${booking.email}
</p>

</div>

</td>



<td>
${booking.car}
</td>



<td>
${booking.date}
</td>



<td>
${booking.time}
</td>



<td>


<span class="status ${booking.status.toLowerCase()}">

${booking.status}

</span>


</td>



<td>


<button 
class="approve-btn"
data-id="${booking.id}">

Approve

</button>



<button 
class="cancel-btn"
data-id="${booking.id}">

Cancel

</button>



</td>


`;




tableBody.appendChild(
row
);



});



}









// Update Status


tableBody.addEventListener(
"click",
(e)=>{


const id =
e.target.dataset.id;



if(!id) return;





let bookings =
getBookings();





if(
e.target.classList.contains(
"approve-btn"
)
){



bookings =
bookings.map(
item=>{


if(item.id == id){

item.status =
"Approved";

}


return item;


});



saveBookings(
bookings
);


loadBookings();


}







if(
e.target.classList.contains(
"cancel-btn"
)
){



bookings =
bookings.map(
item=>{


if(item.id == id){

item.status =
"Cancelled";

}


return item;


});



saveBookings(
bookings
);


loadBookings();


}



});






loadBookings();



});