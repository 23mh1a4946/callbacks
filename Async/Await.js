function getUserDetails(id){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve({userroll: "678"})
        }, 2000);
    })
};
const myfun = async() =>