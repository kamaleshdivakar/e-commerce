function WriteCookie() {
    var now = new Date();
    now.setMonth(now.getMonth() + 1);

    if (document.myform.username.value == "") {
        alert("please Enter UserName !");
        return;
    }
    if (document.myform.password.value == "") {
        alert("please Enter the password !");
        return;
    }

    var time   = "Expires:" + now.toUTCString();
    var value1 = "UserName:" + document.myform.username.value;
    var value2 = "Password:" + document.myform.password.value;
    document.cookie  = new Array(time,value1,value2);

}