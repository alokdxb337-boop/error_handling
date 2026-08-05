function login(username,password){
    try{
        if(username===""||password===""){
            console.log("username and password can't be empty");
        }
        else if(username==="admin" && password==="admin123"){
            console.log("log in succesfull");
        }
        else{
            console.log("invalid username and password");
        }
    }
        catch(error){
            console.log("unexpted error");
            console.log("error.massage");
        }
        finally{
            console.log("log in process compleated");

        }
    
}
login("admin" , "admin123");
