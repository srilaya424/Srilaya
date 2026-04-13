var allImages=document.images;
console.log(allImages);

for(i=0;i<=allImages.length-1;i++){
    allImages[i].src=`${i+1}.jpg`
}
function fun(imagePath){
    document.getElementById("tallImage").style.backgroundImage=`url(${imagePath})`
}
fun()

