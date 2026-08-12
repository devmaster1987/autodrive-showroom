// =====================================
// Customer Data Storage
// =====================================



function getBookings() {

    let data =
        localStorage.getItem(
            "autodrive_bookings"
        );


    return data
        ?
        JSON.parse(data)
        :
        [];

}





function saveBookings(bookings) {

    localStorage.setItem(
        "autodrive_bookings",
        JSON.stringify(bookings)
    );

}






function addBooking(booking) {


    const bookings =
        getBookings();



    booking.id =
        Date.now();



    bookings.push(
        booking
    );


    saveBookings(
        bookings
    );

}









function getInquiries() {


    let data =
        localStorage.getItem(
            "autodrive_inquiries"
        );


    return data
        ?
        JSON.parse(data)
        :
        [];

}





function saveInquiries(inquiries) {


    localStorage.setItem(
        "autodrive_inquiries",
        JSON.stringify(inquiries)
    );


}





function addInquiry(inquiry) {


    const inquiries =
        getInquiries();



    inquiry.id =
        Date.now();



    inquiries.push(
        inquiry
    );



    saveInquiries(
        inquiries
    );


}