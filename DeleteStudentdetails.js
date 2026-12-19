//Delete Student Details

async function deleteStudent(){
    try{
let response = await fetch("https://jsonplaceholder.typicode.com/users/5",{
    method:"DELETE"
});
if(!response.ok){
    throw new Error("Deletion Failed");
}
console.log("Student Details Deleted Successfully");
    }
catch(error){
    console.log("Error :",error.msg);
}
}
deleteStudent();
