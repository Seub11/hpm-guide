//Main Create Card Function
function createCard(comment,width,disabled,imgSrc,imgSize,altText,cardTitle,targetType,targetData1,targetData2,targetData3,toolTipName,delayedWrite) {
    headerElement=document.head
    documentLevel=headerElement.dataset.doclevel;
    var parentString="";
    for(let i = 0; i <= documentLevel; i++){ //get document level and create parent string (../ or ../../)
        parentString=parentString+"../";
    }
    var disablerString = "";
    if(disabled=="disabled"){ //if the card is disabled, make overlay
        disablerString=`<div class="card-overlay"></div>`
    }

    var cardImgSrc = "";
    var imgVidHtml = "";

    if(imgSrc.includes(".mp4") && targetType!="VID"){ //if it is a video loop but target is not the video itself
        if(targetType=="VF"){ //and if it is a virtual factory
            cardImgSrc=imgSrc; //then image source should be same as factory location
        }
        else{
            cardImgSrc=parentString+`lib/vid/`+imgSrc; //otherwise expand source location
        }
        imgVidHtml = `
        <video autoplay muted loop preload='auto' class='cardVidL'>
            <source src='`+cardImgSrc+`' type='video/mp4'>
        </video>`;
    }
    else if(targetType=="VID"){ //otherwise if target is a true video
        cardImgSrc=parentString+`lib/vid/`+imgSrc;
        imgVidHtml = `
        <video controls preload='auto' class='cardVid`+imgSize+`'>
            <source src='`+cardImgSrc+`' type='video/mp4'>
        </video>`;
    }
    else if(targetType=="PPT"){ //otherwise if the content is a slideshow
        if(imgSrc!=""){ //and if card image is specified
            cardImgSrc=parentString+`lib/img/`+imgSrc; //then expand source location
        }
        else{
            cardImgSrc=parentString+`lib/ppt/`+targetData1+`/`+targetData2+`/Slide1.SVG`; //otherwise assume first slide as card image
        }
        imgVidHtml = `<img src="`+cardImgSrc+`" class="img-fluid mt-2 cardImg`+imgSize+`" alt="`+altText+`">`;
    }
    else { //otherwise assume image
        cardImgSrc=parentString+`lib/img/`+imgSrc;
        imgVidHtml = `<img src="`+cardImgSrc+`" class="img-fluid mt-2 cardImg`+imgSize+`" alt="`+altText+`">`;
    }

    var dropDownDirection = "";
    if(targetType=="DROPDOWN"){ //dropup, dropend, dropstart
        if(targetData1!=""){
            dropDownDirection = targetData1; 
        }
        else{
            dropDownDirection = "";
        }
    }

    var parseCardTitle = cardTitle; //If it is a Virtual Factory card, the title gets passed as plain text
    var textCardTitle = ``;
    var VFID = ``;
    if(targetType=="VF"){
        parseCardTitle = ``;
        textCardTitle=cardTitle;
        VFID = ` data-vf-id="`+targetData2+`"`;
    }
    else if(!isNumber(cardTitle)){
        parseCardTitle = ``;
        textCardTitle=cardTitle;
    }
    
    //Assemble card HTML
    var cardHtml = `
    <!--`+comment+`-->
    <div class="col-`+width+`"`+VFID+`>
    <div class="card text-center card-wrapper `+dropDownDirection+`">
        `+disablerString+`
        `+imgVidHtml+`
        <div class="card-body" style="height:auto;">
            <h5 class="card-title" name="`+parseCardTitle+`">`+textCardTitle+`</h5>
        </div>`;
    var aElement = "";
    var standardFinisher = `</div></div>`;
    var dropDownFinisher = `<div class="dropdown-menu"><div class="row mx-2">`;
    if(targetType=="LINK"){
        if(disabled=="disabled"){
            aElement = `<a href="javascript:void(0)" class="btn mainAction" name="`+toolTipName+`" data-bs-toggletooltip="tooltip" data-bs-placement="bottom" title=""></a>`;
        }
        else{
            aElement = `<a href="`+targetData1+`" class="btn mainAction" name="`+toolTipName+`" data-bs-toggletooltip="tooltip" data-bs-placement="bottom" title=""></a>`;
        }
        cardHtml = cardHtml + aElement + standardFinisher;
    }
    else if(targetType=="PDF"){
        aElement = `<a class="btn mainAction" onclick="removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');insertPdfTarget('`+parentString+`lib/pdf/`+targetData1+`','`+targetData2+`');loadChecker();" data-bs-toggle="modal" data-bs-toggletooltip="tooltip" data-bs-placement="bottom" title="" data-bs-target="#modalPdf"></a>`;
        cardHtml = cardHtml + aElement + standardFinisher;
    }
    else if(targetType=="PDFbyPage"){
        aElement = `<a class="btn mainAction" onclick="removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');insertPdfTargetByPage('`+parentString+`lib/pdf/`+targetData1+`','`+targetData2+`');loadChecker();" data-bs-toggle="modal" data-bs-toggletooltip="tooltip" data-bs-placement="bottom" title="" data-bs-target="#modalPdf"></a>`;
        cardHtml = cardHtml + aElement + standardFinisher;
    }
    else if(targetType=="PPT"){
        aElement = `<a class="btn mainAction" onclick="removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');generateSlides('`+parentString+`lib/ppt/`+targetData1+`', '`+targetData2+`', `+targetData3+`);" data-bs-toggle="modal" data-bs-toggletooltip="tooltip" data-bs-placement="bottom" title="" data-bs-target="#modalPpt"></a>`;
        cardHtml = cardHtml + aElement + standardFinisher;
    }
    else if(targetType=="3D"){
        aElement = `<a class="btn mainAction" onclick="removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');insert3DTarget('`+parentString+`lib/3d/`+targetData1+`.html');" data-bs-toggle="modal" data-bs-toggletooltip="tooltip" data-bs-placement="bottom" title="" data-bs-target="#modal3d"></a>`;
        cardHtml = cardHtml + aElement + standardFinisher;
    }
    else if(targetType=="DROPDOWN"){
        aElement = `<a class="mainAction" style="cursor:pointer;" data-bs-toggle="dropdown" data-bs-auto-close="outside"></a>`;
        cardHtml = cardHtml + aElement + dropDownFinisher;
    }
    else if(targetType=="XLSX"){
        aElement = `<a class="btn mainAction" href="ms-excel:ofe|u|`+localStorage.getItem("rootFolderLocation")+`/lib/xlsx/`+targetData1+`.xlsx"></a>`;
        cardHtml = cardHtml + aElement + standardFinisher;
    }
    else if(targetType=="VF"){
        aElement = `<a class="btn mainAction" onclick="removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');insertVFTarget('`+targetData1+`');" data-bs-toggle="modal" data-bs-toggletooltip="tooltip" data-bs-placement="bottom" title="" data-bs-target="#modalVF"></a>`;
        var editButton = ``;
        if(targetData3==0){
            editButton=``;
        }
        else{
            editButton = `<a class="btn btn-primary editVF" onclick="insertEditVFTarget('`+targetData1+`','`+textCardTitle+`','`+targetData2+`');removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');" data-bs-toggle="modal" data-bs-toggletooltip="tooltip" data-bs-placement="bottom" title="" data-bs-target="#modalEditVF">
            <img src="`+parentString+`lib/img/icons/edit.svg" class="editIcon" alt="">
            </a>`;
        }
        cardHtml = cardHtml + aElement + editButton + standardFinisher;
    }
    else if(targetType=="VID"){
        aElement = "";
        cardHtml = cardHtml + aElement + standardFinisher;
    }
    else{
        aElement = `<a href="javascript:void(0)" class="btn mainAction" title=""></a>`;
        cardHtml = cardHtml + aElement + standardFinisher;
    }

    //If we do not want to delay adding the object into the DOM
    if(delayedWrite==0){
        document.currentScript.insertAdjacentHTML("afterend",cardHtml);
    }
    else{ //If we do want to delay adding it to the DOM
        if(targetType=="VF"){
            return cardHtml; //If target is Virtual Factory, we just return the complete card as text
        }
        else{
            if(!!localStorage.getItem("newDOMObjectHTML")){ //If we are continuing, we just append
                localStorage.setItem("newDOMObjectHTML",localStorage.getItem("newDOMObjectHTML")+cardHtml);
            }
            else{
                localStorage.setItem("newDOMObjectHTML",cardHtml); //If this is the first, we create
            }
        }
    }
}

//Close dropdown level
function closeDropdownLevel() {
    var newDOMObjectHTML = localStorage.getItem("newDOMObjectHTML");
    dropdownEndHTML=`</div></div></div></div>`;
    newDOMObjectHTML=newDOMObjectHTML+dropdownEndHTML;
    localStorage.setItem("newDOMObjectHTML",newDOMObjectHTML);
}

//Finish ENTIRE dropdown
function finishDropdown() {
    var newDOMObjectHTML = localStorage.getItem("newDOMObjectHTML");
    dropdownEndHTML=`</div></div></div></div>`;
    newDOMObjectHTML=newDOMObjectHTML+dropdownEndHTML;
    document.currentScript.insertAdjacentHTML("afterend",newDOMObjectHTML);
    localStorage.setItem("newDOMObjectHTML","");
}

function isNumber(n) { return !isNaN(parseFloat(n)) && !isNaN(n - 0) }