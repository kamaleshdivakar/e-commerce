
function WriteCookie() {
    var now = new Date();
    now.setMonth(now.getMonth() + 1);
    if (document.myform.name.value == "") {
        alert("please Enter the Name !");
        return;
    }
    if (document.myform.username.value == "") {
        alert("please Enter UserName !");
        return;
    }
    if (document.myform.email.value == "") {
        alert("please Enter the email !");
        return;
    }
    if (document.myform.phone.value == "") {
        alert("please Enter the Phone Number !");
        return;
    }
    if (document.myform.password.value == "") {
        alert("please Enter the password !");
        return;
    }
    var time   = "Expires:" + now.toUTCString();
    var value1 = "Name:" + document.myform.name.value;
    var value2 = "UserName:" + document.myform.username.value;
    var value3 = "Email:" + document.myform.email.value;
    var value4 = "Password:" + document.myform.password.value;
    document.cookie  = new Array(time,value1,value2,value3,value4);

}