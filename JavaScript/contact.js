function formValidation() 
{
    var uname = document.registration.username;
    var lname = document.registration.lastname;
    var umess = document.registration.address;
    var uphone = document.registration.phone;
    var uemail = document.registration.email;
    if (allLetter(uname)) {
        if (alphanumeric(umess)) {
                if (allnumeric(uphone)) {
                    if (ValidateEmail(uemail)) {
                        if(allLetter(lname))
                        {

                        }
                    }
                }
        }
    }
    return false;
}
function allLetter(uname) {
    var letters = /^[A-Za-z]+$/;
    if(uname.value=="")
    {
        alert('Enter Some Data');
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

function alphanumeric(umess) {
    var letters = /^[0-9a-zA-Z]+$/;
    if(umess.value=="")
    {
        alert("Enter Some message");
        return false;
    }
    if (umess.value.match(letters)) {
        return true;
    }
    else {
        alert('Message must have alphanumeric characters only');
        umess.focus();
        return false;
    }
}


function allnumeric(uphone) {

    if(uphone.value=="")
    {
        alert('Enter your phone number');
        return false;
    }
    var numbers = /^[0-9]+$/;
    if (uphone.value.match(numbers)&&uphone.value.length==10) 
    {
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
    if(uemail.value=="")
    {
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