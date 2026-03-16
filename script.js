const params = new URLSearchParams(window.location.search);
const category = params.get("cat");

document.getElementById("title").innerText = category;

const gallery = document.getElementById("gallery");

fetch(`images/${category}/`)
.then(res => res.text())
.then(text => {

const parser = new DOMParser();
const html = parser.parseFromString(text,"text/html");

const links = html.querySelectorAll("a");

links.forEach(link => {

if(link.href.match(/\.(jpg|jpeg|png|webp)$/)){

let img = document.createElement("img");

img.src = link.href;

gallery.appendChild(img);

}

});

});