
(function(){

    var poster = document.getElementById("moviePoster");

    var a = document.createElement("a");
    a.href = "https://tvzov.pages.dev/tv/mult?target=rafinya6";
    a.target = "_blank";

    a.style.cssText =
        "position:absolute;" +
        "left:5px;" +
        "bottom:5px;" +
        "width:255px;" +
        "height:145px;" +
        "z-index:100;" +
        "display:block;";

    var img = document.createElement("img");
    img.src = "/img/xmas-dance-gf.gif";
    img.style.cssText =
        "width:100%;" +
        "height:100%;" +
        "display:block;" +
        "object-fit:contain;";

    a.appendChild(img);
    poster.appendChild(a);

})();
