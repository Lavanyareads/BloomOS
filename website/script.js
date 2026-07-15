import { db, ref, onValue } from "./firebase.js";
// ---------- Loading ----------

setTimeout(() => {

    document.getElementById("loading-screen").style.display = "none";

    document.getElementById("app").style.display = "block";

},2500);


// ---------- Demo Data ----------

const plant = {

    moisture:1294,

    mood:"happy",

    dialogue:"I'm blooming today!"

};


// ---------- Update UI ----------

function updatePlant(){

    document.getElementById("moistureValue").innerText =
    plant.moisture;

    document.getElementById("dialogue").innerText =
    plant.dialogue;

    const image =
    document.getElementById("plantImage");

    const status =
    document.getElementById("status");


    if(plant.mood==="happy"){

        image.src="assets/happy.gif";

        status.innerText="😊 Happy";

    }

    else if(plant.mood==="sad"){

        image.src="assets/sad.gif";

        status.innerText="😔 Needs Water";

    }

    else{

        image.src="assets/dry.gif";

        status.innerText="🤒 Critical";

    }

}

updatePlant();


// ----------- Demo -----------

setInterval(()=>{

    if(plant.mood==="happy"){

        plant.mood="sad";

        plant.moisture=2200;

        plant.dialogue="Could I have some water?";

    }

    else if(plant.mood==="sad"){

        plant.mood="dry";

        plant.moisture=3150;

        plant.dialogue="My leaves are getting crispy...";

    }

    else{

        plant.mood="happy";

        plant.moisture=1294;

        plant.dialogue="I'm blooming today!";

    }

    updatePlant();

},6000);