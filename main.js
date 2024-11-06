function Ecrire()
{var valeur=document.getElementById("edit").value;
    var client = new XMLHttpRequest();
    client.open("POST","client_udp.php", false);
    donneesJson='{"canal":"20", "univers":"14","adresseip":"172.20.21.184","valeur":"'+valeur+'"}';
    client.send(donneesJson);
}