function login(userName, password) {
    const users = ["ram", "sita", "joshitha", "admin"]; 

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    }

    if (password !== "Emp@123") {
        return "Wrong Password....";
    }

    return "Login Successful...";
}

console.log(login("ram", "Emp@123"));      
console.log(login("ram", "wrongPass"));     
console.log(login("unknown", "Emp@123"));   
