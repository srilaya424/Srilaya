var allForms=document.forms
console.log(allForms);

allForms[0].elements[0].type="checkbox";
allForms[0].elements[1].type="radio";
allForms[0].elements[2].type="range";

allForms[1].elements[0].type="Username";
allForms[1].elements[0].placeholder="Enter ur Username";
allForms[1].elements[0].required="true"
allForms[1].elements[1].type="Email";
allForms[1].elements[1].placeholder="Enter ur email";
allForms[1].elements[1].required="true"

allForms[1].elements[2].type="submit";
allForms[1].elements[2].button="submit";
allForms[1].action ="https://www.instagram.com"

var anch=document.anchors
console.log(anch);
anch[0].innerHTML="instagram"
anch[0].href="https://www.instagram.com"
anch[0].target="_blank"

anch[1].innerHTML="instagramid"
anch[1].href="https://www.instagram.com/_mr__abhi46"
anch[1].target="_blank"

document.body.style.backgroundColor="skyblue"
document.body.style.backgroundImage="linear-gradient(75deg,pink,lime,skyblue,pink)"
document.title="This is Title";
document.domain;