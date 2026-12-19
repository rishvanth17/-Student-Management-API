//updateStudentDetails
async function updateStudent(){
    let student = {
    name: "Arun Kumar",
    email: "arunkumar@gmail.com",
    department: "ECE"
};
try{
    let response = await fetch("https://jsonplaceholder.typicode.com/users/2",{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(student)
    });
    if(!response.ok){
        throw new Error("Data Updation Failed");
    }
    let data = await response.json();
    console.log("Student Updation done Successfully");
    console.log(data);
}
catch(error){
    console.log("Error :",error.message);
}
}
updateStudent();