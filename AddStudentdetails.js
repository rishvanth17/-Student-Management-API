//PostMethod
async function addStudent(){
    let student = {
    name: "Arun",
    email: "arun@gmail.com",
    department: "CSE"
};
try{
    let response = await fetch("https://jsonplaceholder.typicode.com/users",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(student)
    });
    if(!response.ok){
        throw new Error("Add the student Operation is Failed");
    }
    let data = await  response.json();
    console.log("Student Details Added Sucessfully");
    console.log(data);
}
catch(error){
    console.log("Error :" ,error.message);
}
}
addStudent();