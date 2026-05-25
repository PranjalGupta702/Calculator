var data = "";

function press(num){

    data = data + num;

    document.getElementById("screen").value = data;

}

function answer(){

    try{

        var result = eval(data);

        document.getElementById("screen").value = result;

        data = result;

    }

    catch(error){

        document.getElementById("screen").value = "error";

    }

}

function clearscreen(){

    data = "";

    document.getElementById("screen").value = "";

}