document.getElementById("calc").addEventListener("submit",
    e. preventDefaultO):
    var 1 = document.getElementById("left").value.trim();
    var r = document.getElementById("right").value. trim();
    var op = document.getElementById("op").value;

    if (!/^\d+s/.test(1) ll !/^ld+s/.test(r)) {
        alert ("Error : (");
        return;
    }
    var parseInt (1, 10），b = parseInt (r, 10), result;

    if ((op === "/" ll op === "%")
         alert ("It's over 9000!");
         console.log("It's over 9000!) ;
         return;
    }
    switch (op) {
       case “+": result = a + b; break;
       case "-": result = a - b; break;
       case "*": result = a * b; break;
       case "/": result = a / b; break;
       case "%": result = a % b; break;
    }
    alert (result);
    console. log (result);
});

setInterval(function () {
    alert ("Please, use me...");
}, 30000);
