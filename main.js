function Ecrire()
{var=valeur=document;getElemnetById("edit");valeur;
    var client = new XMLHttpRequest();
    client.open("Post","client_udp.php", false);
    donneesJson='{"univers":"14","adresse":"172.20.21.184","valeur":"'+valeur+'"}';
    client.send(donneesJson);
}