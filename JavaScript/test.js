function formValidation() {
    var uname = document.myform.username;
    var passid = document.myform.password;
    var uphone = document.myform.phone;
    var uemail = document.myform.email;
    if (allLetter(uname)) {
        if (allnumeric(uphone)) {
            if (ValidateEmail(uemail)) {
                if (passid_validation(passid, 7, 12)) {
                }

            }
        }
    }
    return false;
}
function allLetter(uname) {
    var letters = /^[A-Za-z]+$/;
    if (uname.value == "") {
        alert('please Enter Username...');
        return false;
    }
    if (uname.value.match(letters)) {
        return true;
    }
    else {
        alert('Username must have alphabet characters only');
        uname.focus();
        return false;
    }
}

function allnumeric(uphone) {

    if (uphone.value == "") {
        alert('Enter your phone number');
        return false;
    }
    var numbers = /^[0-9]+$/;
    if (uphone.value.match(numbers) && uphone.value.length == 10) {
        return true;
    }
    else {
        alert('Phone Number must have 10 digits only');
        uphone.focus();
        return false;
    }
}

function ValidateEmail(uemail) {
    var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (uemail.value == "") {
        alert("Enter your Email ID")
        return false;
    }
    if (uemail.value.match(mailformat)) {
        return true;
    }
    else {
        alert("You have entered an invalid email address!");
        uemail.focus();
        return false;
    }
}

function passid_validation(passid, mx, my) {
    var passid_len = passid.value.length;
    if (passid.value == "") {
        alert("please Enter your Password...")
        return false;
    }
    if (passid_len == 0 || passid_len >= my || passid_len < mx) {
        alert("Password should not be empty / length be between " + mx + " to " + my);
        passid.focus();
        return false;
    }
    return true;

}

function WriteCookie() {
    formValidation();
    var now = new Date();
    now.setMonth(now.getMonth() + 1);
    var time = "Expires:" + now.toUTCString();
    var value1 = "Name:" + document.myform.name.value;
    var value2 = "UserName:" + document.myform.username.value;
    var value3 = "Email:" + document.myform.email.value;
    var value4 = "Password:" + document.myform.password.value;
    //document.cookie = new Array(time, value1, value2, value3, value4);
    document.cookie = value1 + ";" + time + ";" ;
    document.cookie = value4 + ";" + time + ";" ;



}