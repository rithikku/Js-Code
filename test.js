const promise = new Promise(function (resolve, reject)){
    setTimeout(() => {
        console.log("Async task is complete");
    }, 1000);
}