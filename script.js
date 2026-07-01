function conversao(){
let opt, valor, total;

opt=parseInt(document.getElementById("opcao").value);
valor=parseFloat(document.getElementById("valor").value);

switch (opt){

 case 1:
    total=valor/5.19
    result.innerHTML="O valor convertido para dólar é de US$ "+total.toFixed(2);
    break;

 case 2:
    total=valor/5.90;
    result.innerHTML="O valor convertido para dólar é de € "+total.toFixed(2);
    break;

 default:
    alert("Opção inválida");

}

}