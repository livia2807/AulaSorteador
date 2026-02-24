    const auto = setInterval(()=> {
    const obj = document.createElement("div");

    obj.style.width = "50px";
    obj.style.height = "50px";
    obj.style.backgroundColor = "pink";
    obj.style.position = "absolute";
    obj.style.left = "100px";

    let x = Math.random()* window.innerWidth -5;
    let y = Math.random()*window.innerHeight -20;

    obj.style.left = x + "px";
    obj.style.top = y + "px";

    document.body.appendChild(obj);

    setInterval(() => {
        obj.remove();
    }, 2000);
});