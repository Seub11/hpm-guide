var headerElement
var headerContent
var documentLevel
var parentString

//Load HTML file header

headerElement=document.head
documentLevel=headerElement.dataset.doclevel;
parentString="";
for(let i = 0; i <= documentLevel; i++){
    parentString=parentString+"../"
}

function makeScriptElement(pstring,source){
    var script = document.createElement("script");
    script.setAttribute("src", pstring+"js/"+source+".js");
    script.setAttribute("async","false");
    script.setAttribute("defer", "true");
    var head = document.head;
    head.insertAdjacentElement("beforeend",script);
    //head.insertBefore(script, head.firstChild);
}

//!!!!!!! IMPORTANT !!!!!!!
//Insert JS files here! Only if it does not work correctly, insert into the page headers.

makeScriptElement(parentString,"pdfTargeter");
makeScriptElement(parentString,"3DTargeter");
makeScriptElement(parentString,"slideshowGenerator");
makeScriptElement(parentString,"animation");
makeScriptElement(parentString,"x3dom");
makeScriptElement(parentString,"virtualFactoryTargeter");
makeScriptElement(parentString,"filter");
makeScriptElement(parentString,"masonry.pkgd.min");
makeScriptElement(parentString,"hpmMain");


//Insert CSS files here!
headerContent=`
<link rel="stylesheet" href="`+parentString+`css/bootstrap.min.css">
<link rel="stylesheet" href="`+parentString+`css/fadeInOut.css">
<link rel="stylesheet" href="`+parentString+`css/menuFormat.css">
<link rel="stylesheet" href="`+parentString+`css/x3dom.css">
<link rel="stylesheet" href="`+parentString+`css/flipCard.css">`
headerElement.insertAdjacentHTML("beforeend",headerContent);