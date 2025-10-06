import {createToast} from "../lib/utility.js";  

function initListeners( ) {
    $("form button").on("click", (e) => {
        e.preventDefault();
        console.log("Button clicked");
        const un = $("#username").val().trim();
        let unl = un.length;
        if (un == "") {
            alert("Username cannot be empty");
        } else if (unl < 4) {
            alert("Username must be at least 4 characters long");
        }else if (unl > 25) {
            alert("Username must be less than 25 characters long");
        }else if (un.includes(" ")) {
            alert("Username cannot contain spaces");
        }else if (un === "&, %, $, #, @") {
            alert("Username cannot contain special characters");
        }
        let pw = $("#message").val().trim();
        let pwl = pw.length;
        if (pw == "") {
            alert("Password cannot be empty");
        } else if (pwl < 6) {
            alert("Password must be at least 6 characters long");
        }else if (pwl > 20) {
            alert("Password must be less than 20 characters long");
        }else if (pw.includes(" ")) {
            alert("Password cannot contain spaces");  
        }else {
            createToast({ message: `You have successfully signed in`});
        }
    });
}

    $(document).ready(function (){
        initListeners();
    });
