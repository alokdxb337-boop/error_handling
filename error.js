function login(username,password){
    try{
        if(username==="" || password===""){
            console.log("username and password canot empty");
        }
        else if(username==="admin" && password==="admin123"){
            console.log("login successfull");
        }
        else{
            console.log("invalid username and password");
        }
    }
    catch(error){
        console.log("unexepted error");
        console.log(error.message);
    }
    finally{
        console.log("login process compleated");
    }
    

    
}
login("admin1","admin1234");

