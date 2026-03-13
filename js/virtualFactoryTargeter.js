var VFContentElement
var VFEditElement

//Register a new Virtual Factory Card
function registerVF(){
    var VFlocation = fetchInput('VF-input-location'); //get input field value
    if(VFlocation!='undefined' && VFlocation!=''){ //if input is valid
      var [cardName, ...discard] = reverseString(VFlocation).split('/'); //get last folder name to use as card name
      cardName = reverseString(cardName);
      if(!localStorage.getItem('VFlocs')){ //if virtual factory locations have not been saved yet
        localStorage.setItem('VFlocs',VFlocation + `;`); //save this virtual factory location into new local variable
        localStorage.setItem('VFnames',cardName + `;`); //save this virtual factory name into new local variable
        localStorage.setItem('VFnum',1); //save number of virtual factories into new local variable
      }
      else{
        localStorage.setItem('VFlocs', localStorage.getItem('VFlocs') + VFlocation + `;`); //otherwise append location to VF locations
        localStorage.setItem('VFnames', localStorage.getItem('VFnames') + cardName + `;`); //and append name to VF names
        localStorage.setItem('VFnum',parseInt(localStorage.getItem('VFnum'))+1); //and increase number of VF by 1
      }
      //add new card before registering VF card!
      var idNum = parseInt(localStorage.getItem('VFnum')) //get ID number of VF card
      var cardHtml = createCard(cardName,4,"",VFlocation+'/movie/card.mp4',"L","...",cardName,"VF",VFlocation,idNum-1,viewType,"",1); //create a new card for the VF
      document.getElementById('existingVF').insertAdjacentHTML("beforebegin",cardHtml); //insert into the HTML at the correct location
    }
  
    if(!!localStorage.getItem('VFnum') && parseInt(localStorage.getItem('VFnum'))!=0){ //if number of VF-s exists and it is not zero
      document.getElementById("usageInstructions").setAttribute("hidden","hidden"); //hide usage instruction card
    }
    else if(!!document.getElementById("usageInstructions").getAttribute("hidden")){ //otherwise if usage instruction card hidden attribute exists
      document.getElementById("usageInstructions").removeAttribute("hidden"); //then remove hidden attribute and show card
    }
  
  }

//Insert VF target into IFrame
function insertVFTarget(source){
    //Try load
    localStorage.setItem("loadAttempt",0);
    localStorage.setItem("source",source);
    VFContentElement = document.getElementById('VF-content');
    VFContentElement.setAttribute("src",source+"/index.html");
    localStorage.setItem("loadingFile",true);
    
};

//Insert Edit VF target into Modal Edit
function insertEditVFTarget(path,name,num){
    VFEditElement = document.getElementById('modalEditVF');
    VFEditElement.setAttribute("data-vf-path",path);
    VFEditElement.setAttribute("data-vf-name",name);
    VFEditElement.setAttribute("data-vf-num",num);
    document.getElementById('editVFLocation').placeholder=path;
    document.getElementById('editVFLocation').value=path;
    document.getElementById('editVFName').placeholder=name;
    document.getElementById('editVFName').value=name;
};

//Delete a Virtual Factory Card
function deleteVF(){
    if(confirm("Are you sure you want to delete this Virtual Factory?")){ //if Delete is confirmed
        VFEditElement = document.getElementById('modalEditVF'); //get the VF editor element
        var path = VFEditElement.getAttribute("data-vf-path"); //get the path of VF to be deleted
        var name = VFEditElement.getAttribute("data-vf-name"); //get the name of VF to be deleted
        var num = VFEditElement.getAttribute("data-vf-num"); //get the number of VF to be deleted
        console.log("Deleting "+name+" from "+path+" with ID number: "+num);

        //Update VF locations variable
        var locations = localStorage.getItem("VFlocs").split(';');
        var locationsText = "";
        if(locations.length>1){
            locations.splice(num,1);
            locations.length=locations.length-1;
    
            for (let i = 0; i < locations.length; i++){
                locationsText = locationsText+locations[i]+";";
            }
        }
        else {
            locations.length=0;
        }
        localStorage.setItem("VFlocs",locationsText);

        //Update VF names variable
        var names = localStorage.getItem("VFnames").split(';');
        var namesText = "";
        if(names.length>1){
            names.splice(num,1);
            names.length=names.length-1;
            for (let i = 0; i < names.length; i++){
                namesText = namesText+names[i]+";";
            }
        }
        else {
            names.length=0;
        }
        localStorage.setItem("VFnames",namesText);
        
        //Decrease VF number by 1
        localStorage.setItem("VFnum",parseInt(localStorage.getItem("VFnum"))-1);

        //Remove object from HTML DOM
        var toDeleteObject = document.querySelector('[data-vf-id="'+num+'"]');
        var parentObject = toDeleteObject.parentNode;
        parentObject.removeChild(toDeleteObject);
        for(let i=0; i<document.querySelectorAll('[data-vf-id]').length; i++){ //All other VF ID-s that are larger than the deleted one's need to be updated
            var iterateObject = document.querySelectorAll('[data-vf-id]')[i]
            if(parseInt(iterateObject.getAttribute("data-vf-id"))>num){
                var newId = parseInt(iterateObject.getAttribute("data-vf-id"))-1;
                iterateObject.setAttribute("data-vf-id",newId);
                var nameOfObject = iterateObject.querySelector('.card-title').innerText;
                var pathOfObject = localStorage.getItem("VFlocs").split(';')[newId]; //Finally, Edit VF Target needs to be updated with the correct information
                iterateObject.querySelector('.editVF').setAttribute('onclick',`insertEditVFTarget('`+pathOfObject+`','`+nameOfObject+`','`+newId+`');removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');`);
            }
        }

        if(!!localStorage.getItem('VFnum') && parseInt(localStorage.getItem('VFnum'))!=0){ //if number of VF-s exists and it is not zero 
            document.getElementById("usageInstructions").setAttribute("hidden","hidden"); //hide usage instruction card
        }
        else if(!!document.getElementById("usageInstructions").getAttribute("hidden")){ //otherwise if usage instruction card hidden attribute exists
          document.getElementById("usageInstructions").removeAttribute("hidden"); //then remove hidden attribute and show card
        }
    }
    else { //if Cancel is pressed, end function
        return;
    }
    
};

//Update/Modify a Virtual Factory Card
function updateVF(){
    if(confirm("Are you sure you want to update this Virtual Factory?")){ //if Modify is confirmed
        VFEditElement = document.getElementById('modalEditVF'); //get the VF editor element
        var path = VFEditElement.getAttribute("data-vf-path"); //get the path of VF to be modified
        var name = VFEditElement.getAttribute("data-vf-name"); //get the name of VF to be modified
        var num = VFEditElement.getAttribute("data-vf-num"); //get the number of VF to be modified
        var numVFs = parseInt(localStorage.getItem("VFnum")); //get total number of registered VFs
        var newPath = document.getElementById('editVFLocation').value; //get the new path for VF
        newPath = newPath.replaceAll('\\', '/');
        var newName = document.getElementById('editVFName').value; //get the new name for VF
        console.log("Renaming "+name+" to "+newName+" and relocating it from "+path+" to "+newPath);

        //Replace location of VF to be modified
        var locations = localStorage.getItem("VFlocs").split(';');
        locations.length=numVFs;
        locations[num]=newPath;
        var locationsText = "";
        for (let i = 0; i < locations.length; i++){
            locationsText = locationsText+locations[i]+";";
        }
        localStorage.setItem("VFlocs",locationsText);

        //Replace name of VF to be modified
        var names = localStorage.getItem("VFnames").split(';');
        names.length=numVFs;
        names[num]=newName;
        var namesText = "";
        for (let i = 0; i < names.length; i++){
            namesText = namesText+names[i]+";";
        }
        localStorage.setItem("VFnames",namesText);

        //Change object in HTML DOM
        var toChangeObject = document.querySelector('[data-vf-id="'+num+'"]');
        toChangeObject.querySelector('.card-title').innerText=newName;
        toChangeObject.querySelector("[type='video/mp4']").src=newPath+"/movie/card.mp4";
        toChangeObject.querySelector("video").load();
        toChangeObject.querySelector('.mainAction').setAttribute('onclick',`removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');insertVFTarget('`+newPath+`');`);
        toChangeObject.querySelector('.editVF').setAttribute('onclick',`insertEditVFTarget('`+newPath+`','`+newName+`','`+num+`');removeClass(document.body,'overflow-auto');addClass(document.body,'overflow-hidden');`);
    }
    else{ //if Cancel is pressed, end function
        return;
    }
};