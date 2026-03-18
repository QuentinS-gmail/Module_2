// var message = "La somme fait : ";
// var val1 = 15;
// var val2 = 4;
// var resultat = val1 + val2;
// console.log("VAL1 vaut : " + val1);
// console.log("VAL2 vaut : " + val2);
// console.log("RESULTAT vaut : " + resultat);
// console.log(message + resultat);
// console.log(message + val1 + val2);

function TrameValide(){
    
    var edit_valeur = document.getElementById('edit').value;

    ////////////////// Traitement de la longueur
    var longueur = edit_valeur.length;
    if( longueur%2 != 0 ){ // Si la longueur n'est pas paire
        document.getElementById('longueur').classList.remove('vert'); // retirer la classe vert 
        document.getElementById('longueur').classList.add('rouge'); // retirer la classe rouge
    }else{
        document.getElementById('longueur').classList.remove('rouge');
        document.getElementById('longueur').classList.add('vert');  
    }
    
   
    for(var i=0;i<longueur;i=i+1){
    if(edit_valeur[i]>="0" && edit_valeur[i]<="9" || edit_valeur[i]>="A" && edit_valeur[i]<="F"){
        document.getElementById('hexa').classList.remove('rouge'); // retirer la classe vert 
        document.getElementById('hexa').classList.add('vert'); // retirer la classe rouge
    }else{
        document.getElementById('hexa').classList.remove('vert');
        document.getElementById('hexa').classList.add('rouge');
        i=longueur+10;  
    }
}

}

var s1 = document.getElementById("canal1");

s1.addEventListener('change', function ()
{ 
    var trame = document.getElementById("edit").value;
    var numeroCanal = 1;
    var entier=Math.abs(s1.value).toString(16).toUpperCase();

    if(s1.value<16) entier="0"+entier;
    var indice=(numeroCanal-1)*2;
    trame=trame.substring(0,indice)+entier+trame.substring(indice+2, trame.length);
    document.getElementById("edit").value=trame;
}, false );

var s2 = document.getElementById("canal2");

s2.addEventListener('change', function ()
{ 
    var trame = document.getElementById("edit").value;
    var numeroCanal = 2;
    var entier=Math.abs(s2.value).toString(16).toUpperCase();

    if(s2.value<16) entier="0"+entier;
    var indice=(numeroCanal-1)*2;
    trame=trame.substring(0,indice)+entier+trame.substring(indice+2, trame.length);
    document.getElementById("edit").value=trame;
}, false );

var s3 = document.getElementById("canal3");

s3.addEventListener('change', function ()
{ 
    var trame = document.getElementById("edit").value;
    var numeroCanal = 3;
    var entier=Math.abs(s3.value).toString(16).toUpperCase();

    if(s3.value<16) entier="0"+entier;
    var indice=(numeroCanal-1)*2;
    trame=trame.substring(0,indice)+entier+trame.substring(indice+2, trame.length);
    document.getElementById("edit").value=trame;
}, false );

var s4 = document.getElementById("canal4");

s4.addEventListener('change', function ()
{ 
    var trame = document.getElementById("edit").value;
    var numeroCanal = 4;
    var entier=Math.abs(s4.value).toString(16).toUpperCase();

    if(s4.value<16) entier="0"+entier;
    var indice=(numeroCanal-1)*2;
    trame=trame.substring(0,indice)+entier+trame.substring(indice+2, trame.length);
    document.getElementById("edit").value=trame;
}, false );

var s5 = document.getElementById("canal5");

s5.addEventListener('change', function ()
{ 
    var trame = document.getElementById("edit").value;
    var numeroCanal = 5;
    var entier=Math.abs(s5.value).toString(16).toUpperCase();

    if(s5.value<16) entier="0"+entier;
    var indice=(numeroCanal-1)*2;
    trame=trame.substring(0,indice)+entier+trame.substring(indice+2, trame.length);
    document.getElementById("edit").value=trame;
}, false );

function FullOn(){
    document.getElementById("canal1").value=255;
    document.getElementById("canal2").value=255;
    document.getElementById("canal3").value=255;
    document.getElementById("canal4").value=255;
    document.getElementById("canal5").value=255;
    document.getElementById("edit").value="FFFFFFFFFF";
    
}
function aleatoire(){
    var s1=document.getElementById("canal1").value= Math.floor(Math.random()*255);
    var s2=document.getElementById("canal2").value= Math.floor(Math.random()*255);
    var s3=document.getElementById("canal3").value= Math.floor(Math.random()*255);
    var s4=document.getElementById("canal4").value= Math.floor(Math.random()*255);
    var s5=document.getElementById("canal5").value= Math.floor(Math.random()*255);

    s1 = Math.abs(s1).toString(16).toUpperCase();
    s2 = Math.abs(s2).toString(16).toUpperCase();
    s3 = Math.abs(s3).toString(16).toUpperCase();
    s4 = Math.abs(s4).toString(16).toUpperCase();
    s5 = Math.abs(s5).toString(16).toUpperCase();

    document.getElementById("edit").value=s1 + s2 + s3 + s4 + s5 ;
    

}

function FullOff(){
    document.getElementById("canal1").value=0;
    document.getElementById("canal2").value=0;
    document.getElementById("canal3").value=0;
    document.getElementById("canal4").value=0;
    document.getElementById("canal5").value=0;
    document.getElementById("edit").value='0000000000';
}