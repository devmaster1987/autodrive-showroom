// =================================
// Admin Panel JavaScript
// =================================


document.addEventListener(
"DOMContentLoaded",
()=>{


const loginForm =
document.getElementById(
"loginForm"
);



if(!loginForm) return;




loginForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();



const email =
loginForm
.querySelector(
'input[type="email"]'
)
.value.trim();



const password =
loginForm
.querySelector(
'input[type="password"]'
)
.value.trim();





// Demo Login

const adminEmail =
"admin@autodrive.com";


const adminPassword =
"123456";
















// =================================
// Admin Dashboard Functions
// =================================



document.addEventListener(
"DOMContentLoaded",
()=>{



// ===============================
// Protect Dashboard Pages
// ===============================


const isAdminPage =
window.location.pathname.includes("/admin/");



const isLoginPage =
window.location.pathname.endsWith("index.html");



if(
isAdminPage &&
!isLoginPage
){


const loggedIn =
localStorage.getItem(
"adminLogin"
);



if(loggedIn !== "true"){


window.location.href =
"index.html";


}


}







// ===============================
// Delete Buttons
// ===============================


const deleteButtons =
document.querySelectorAll(
".delete-btn"
);



deleteButtons.forEach(
button=>{


button.addEventListener(
"click",
()=>{


const confirmDelete =
confirm(
"Are you sure you want to delete?"
);



if(confirmDelete){


button
.closest("tr")
.remove();


alert(
"Deleted Successfully"
);


}



});


});







// ===============================
// Logout
// ===============================


window.logout = function(){


localStorage.removeItem(
"adminLogin"
);


window.location.href =
"index.html";


}







// ===============================
// Image Preview Edit Page
// ===============================


const imageInput =
document.getElementById(
"carImageInput"
);



const imagePreview =
document.getElementById(
"imagePreview"
);



if(
imageInput &&
imagePreview
){


imageInput.addEventListener(
"input",
()=>{


imagePreview.src =
imageInput.value;


});


}





// ===============================
// Add Car Demo Submit
// ===============================


const addCarForm =
document.getElementById(
"addCarForm"
);



if(addCarForm){


addCarForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();


alert(
"Car Added Successfully!"
);



addCarForm.reset();


});


}







// ===============================
// Edit Car Demo Submit
// ===============================


const editCarForm =
document.getElementById(
"editCarForm"
);



if(editCarForm){


editCarForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();


alert(
"Car Updated Successfully!"
);



});


}





});





if(
email === adminEmail &&
password === adminPassword
){



localStorage.setItem(
"adminLogin",
"true"
);



alert(
"Login Successful!"
);



window.location.href =
"dashboard.html";



}

else{


alert(
"Invalid Email or Password"
);



}



});


});