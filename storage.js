// const age = 22;
// localStorage.setItem("myage",age);

// console.log(localStorage.setItem("myage"))


// const handleAddToStorage = () => {
//     const name = "Redoy Ghosh";
//     console.log(localStorage.setItem("antu", name));
// }


const handleAddToStorage = () => {
     const person = { 
        name : "Redoy Ghosh Antu",
        age : 22,
        friend: ["Tonim", "Sujon"]
     } 

     const convertedToStr = JSON.stringify(person);
    //  const convertIntoObj = JSON.parse(convertedToStr);
    //  console.log(convertIntoObj.name);
     localStorage.setItem("antu", convertedToStr)
}

const data = localStorage.getItem("antu");
// console.log(data.name)

const converted = JSON.parse(data)
console.log(converted.name)
