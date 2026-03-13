var currentLang
var pdfContentElement
var prevSource
var prevFolder
var loadingFile
var loadAttempt

//IFrame load checker
function loadChecker(){
    setTimeout(timeOutFunction,100);
}

//Timeout function of IFrame load checker
function timeOutFunction(){
    if(JSON.parse(localStorage.getItem("loadingFile"))){ //If we are trying to load a file
        //console.log("Checking load...");
        var iframeWindow = window.frames['pdf-content'];
        var didItLoad = iframeWindow.contentWindow.window.length;
        var loadAttempt = parseInt(localStorage.getItem("loadAttempt"));
        //console.log(didItLoad);
        if (didItLoad!=1 && loadAttempt<1){ //if load not successful
            insertStandardPdfTarget();
            localStorage.setItem("loadAttempt",loadAttempt+1);
        }
        localStorage.setItem("loadingFile",false);
    }
    
}

//Insert PDF target into IFrame
function insertPdfTarget(folder, source){
    //Get (or set & get) language
    if (!localStorage.getItem("lang")){
        localStorage.setItem("lang","EN");
        currentLang="EN";
    }
    else {
        currentLang=localStorage.getItem("lang")
    }

    //Try load
    localStorage.setItem("loadAttempt",0);
    //console.log(folder, source);
    localStorage.setItem("source",source);
    localStorage.setItem("folder",folder);
    pdfContentElement = document.getElementById('pdf-content');
    pdfContentElement.setAttribute("src",folder+"/"+currentLang+"/"+source+currentLang+".pdf");
    localStorage.setItem("loadingFile",true);
    
};

//If preferred language PDF not found
function insertStandardPdfTarget(){
    prevSource=localStorage.getItem("source");
    prevFolder=localStorage.getItem("folder");
    //console.log(prevFolder, prevSource);
    pdfContentElement = document.getElementById('pdf-content');
    pdfContentElement.src = prevFolder+"/EN/"+prevSource+"EN.pdf";
    localStorage.setItem("loadingFile",true);
}

//Insert PDF target by page into IFrame
function insertPdfTargetByPage(source, page){
    pdfContentElement = document.getElementById('pdf-content');
    pdfContentElement.setAttribute("src",source+".pdf#page="+page);
};

//Insert Comparison PDF targets into IFrames
function insertComparisonTargets(target1, target2){
    comparisonContentElement1 = document.getElementById('comparison-content-1');
    comparisonContentElement1.setAttribute("src",target1+".pdf");
    comparisonContentElement2 = document.getElementById('comparison-content-2');
    comparisonContentElement2.setAttribute("src",target2+".pdf");
}