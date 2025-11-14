function signup(userName) {
    const users = ["joshitha", "ram", "sita", "admin"];  
    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

console.log(signup("ram"));     
console.log(signup("kavya"));    
