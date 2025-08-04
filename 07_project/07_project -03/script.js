const clock = document.getElementById('clock')
// const clock = document.querySelector('#clock') // Same

// Baar baar run karega -- Har second
setInterval(function(){
    let date = new Date();
    clock.innerHTML = date.toLocaleTimeString();
}, 1000);