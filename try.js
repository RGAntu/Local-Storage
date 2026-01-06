const name = "Redoy's";


try{
    // write code
    console.log("I will play cricket");
    // console.log(num);
    // console.log("I will play Football")

    if(name === "Redoy"){
        console.log("Yes " + name + " is here");
    }
    else{
        throw "Can not find the name"
    }

}

catch(error){
    // console.log(error);
    // console.log(error.name)
    // console.log(error.message)
    console.error(error)
}

finally{
    console.log("I will play Football")
}