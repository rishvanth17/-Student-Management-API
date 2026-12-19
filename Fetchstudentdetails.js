//Fetch method 
async function GetStudentDetails(){
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        if(!response.ok){
            throw new Error("Student Details cannot be Fetched");
        }
        let data = await response.json();
        console.log("Data Fetched Sucessfully");
        data.forEach(values => {
            console.log(values.name);
        });
    }
    catch(error){
        console.log("Error :",error.message);
    }
}
GetStudentDetails();