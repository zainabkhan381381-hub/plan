function showMessage(){
    alert("🎉 Surprise!!! You are 21 year  older 😂🎂");
}

function randomJoke(){

     jokes = [
        "😂 You’re not old… you’re vintage!",
        "🎂 Age is just a number… a VERY BIG number.",
        "🤣 Another year closer to free back pain!",
        "🎉 You shine brighter than birthday candles!"
    ];

    const random = Math.floor(Math.random() * jokes.length);

    document.getElementById("joke").innerText = jokes[random];
}

function addWish(){

    const input = document.getElementById("wishInput");

    const li = document.createElement("li");
     li.innerText = input.value;

    document.getElementById("wishList").appendChild(li);

    input.value = "";
}