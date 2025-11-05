var attempt = 3;
function validate() 
{
  var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    if (username == "admin" && password == "password") {
        alert("Login successfully");
        window.location = "index.html";
        return false;
    }
    else {
        attempt--;
        alert("You have left " + attempt + " attempt;");
        if (attempt == 0) {
            document.getElementById("username").disabled = true;
            document.getElementById("password").disabled = true;
            document.getElementById("submit").disabled = true;
            return false;
        }
    }
}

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
   // document.cookie  = new Array(time,value1,value2);
   // validate();

   var allcookies = document.cookie;

   var cookiearray = allcookies.split(";");
  
   // var name = cookiearray[0].split('=')[0];
    var value5 = cookiearray[0].split('=')[1];
    //var pwd = cookiearray[1].split('=')[0];
    var value6 = cookiearray[1].split('=')[1];
    alert(value5+value6);

}