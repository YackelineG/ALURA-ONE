let ListadoAmigos = [];

function agregarAmigo(){
    if (document.getElementById('amigo').value==''){

      alert('Por favor ingrese un nombre valido');

    }
    else {
    
    ListadoAmigos.push(document.getElementById('amigo').value);
    document.getElementById('amigo').value='';
    actualizarLista();
    console.log (ListadoAmigos);

    }

}

function actualizarLista(){
    document.getElementById('listaAmigos').innerHTML='';

    ListadoAmigos.forEach(amigo => {
    const li = document.createElement('li'); // Creamos un <li>
    li.textContent = amigo; // Le ponemos el texto del amigo
    document.getElementById('listaAmigos').appendChild(li); // Lo agregamos a la lista
  }
)

}

function sortearAmigo(){
 let cantidadAmigos = ListadoAmigos.length;
 let amigoSorteado = Math.floor(Math.random()*(cantidadAmigos));
 document.getElementById('resultado').textContent = (`El amigo sorteado es: ${ListadoAmigos[amigoSorteado]}`);
 console.log(amigoSorteado);

}