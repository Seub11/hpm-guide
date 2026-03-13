var pptContentElement
var pptContentIndicator
var pptContentIndicatorText
var pptContentInner
var pptContentInnerText
var loadingFile
var loadAttempt

//Generate slideshow slides' HTML

function generateSlides(folder, slideName, numSlides){
    localStorage.setItem("loadAttempt",0);
    localStorage.setItem("folder",folder);
    localStorage.setItem("source",slideName);
    pptContentElement = document.getElementById('modal-slideshow');
    //Try load
    //... set the children of these elements
    pptContentIndicator = pptContentElement.querySelector('.carousel-indicators');
    pptContentInner = pptContentElement.querySelector('.carousel-inner');

    for (let i = 0; i < numSlides; i++){
        if (i==0){
            pptContentIndicatorText="<li data-bs-target='#modal-slideshow' data-bs-slide-to='0' class='active'></li>"
            pptContentInnerText = "<div class='carousel-item active'>"
                                    +"<img src='"+folder+"/"+slideName+"/Slide"+(i+1)+".SVG"+"' class='d-block h-100 carouselSlide'>"
                                +"</div>"
        }
        else{
            pptContentIndicatorText=pptContentIndicatorText+"<li data-bs-target='#modal-slideshow' data-bs-slide-to='"+i+"'></li>"
            pptContentInnerText = pptContentInnerText+"<div class='carousel-item'>"
            +"<img src='"+folder+"/"+slideName+"/Slide"+(i+1)+".SVG"+"' class='d-block h-100 carouselSlide'>"
        +"</div>"
        }
    }

    pptContentIndicator.innerHTML = pptContentIndicatorText;
    pptContentInner.innerHTML = pptContentInnerText;

    localStorage.setItem("loadingFile",true);
}