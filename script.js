const params = new URLSearchParams(window.location.search);
const category = params.get("cat");

document.getElementById("title").innerText = category;

const gallery = document.getElementById("gallery");

let images = [];
let current = 0;

for(let i=1;i<=50;i++){

let img = document.createElement("img");
img.src = "images/"+category+"/"+category+i+".jpg";

img.onerror = function(){this.remove();}

img.onclick = function(){
current = images.indexOf(img.src);
openViewer();
}

gallery.appendChild(img);

images.push(img.src);

}

const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewerImg");

function openViewer(){
viewer.style.display="block";
viewerImg.src = images[current];
}

document.getElementById("close").onclick = ()=> viewer.style.display="none";

document.getElementById("next").onclick = ()=>{
current = (current+1)%images.length;
viewerImg.src = images[current];
}

document.getElementById("prev").onclick = ()=>{
current = (current-1+images.length)%images.length;
viewerImg.src = images[current];
}

document.addEventListener("contextmenu", e => e.preventDefault());
