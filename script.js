let main = document.getElementById("main");
let s ="";
let arr = 
["https://i.pinimg.com/1200x/76/7b/92/767b9273bbabaa5fdd364e68fc23c237.jpg",
"https://i.pinimg.com/1200x/55/2f/c0/552fc03f233c9a6a1ee64287a677607a.jpg",
"https://i.pinimg.com/736x/9e/52/61/9e5261d7972145b1eb43a6e8e8ead2c5.jpg",
"https://i.pinimg.com/1200x/99/07/ae/9907aedd9304541322f66efb466bd8f5.jpg",
"https://i.pinimg.com/736x/4a/c4/58/4ac458b8bc53756a40af5c1c947e4a5d.jpg",
"https://i.pinimg.com/736x/cc/4c/a3/cc4ca304b69b13ef94aec1c6183eb8b9.jpg"];
for(let i=1; i<=65; i++){
    let r = Math.floor(Math.random()*arr.length);
    s +=`<div class="card"><img src=${arr[r]}></div>`;
}
main.innerHTML = s;

/*



*/