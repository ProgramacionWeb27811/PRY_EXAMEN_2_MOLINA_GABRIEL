var productos = [
    {
        nombre: 'manzana',
        precio: 2.5,
        categoria: 'frutas'
    },
    {
        nombre: 'pera',
        precio: 2,
        categoria: 'frutas'
    },
    {
        nombre: 'lechuga',
        precio: 1.25,
        categoria: 'verduras'
    },
     {
        nombre: 'lechuga',
        precio: 1.25,
        categoria: 'verduras'
    }
];
var btn_calcular_total = document.getElementById('btn_calcular_total');

mostrarProductos();

function mostrarProductos(){
    let f1c1 = document.getElementById('f1c1');
    let f1c2 = document.getElementById('f1c2');
    let f1c3 = document.getElementById('f1c3');
    let f2c1 = document.getElementById('f2c1');
    let f2c2 = document.getElementById('f2c2');
    let f2c3 = document.getElementById('f2c3');
    let f3c1 = document.getElementById('f3c1');
    let f3c2 = document.getElementById('f3c2');
    let f3c3 = document.getElementById('f3c3');

    f1c1.innerHTML = productos[0].nombre;
    f1c2.textContent = productos[0].precio.toFixed(2);
    f1c3.textContent = productos[0].categoria;


    f2c1.innerHTML = productos[1].nombre;
    f2c2.textContent = productos[1].precio.toFixed(2);
    f2c3.textContent = productos[1].categoria;


    f3c1.innerHTML = productos[2].nombre;
    f3c2.textContent = productos[2].precio.toFixed(2);
    f3c3.textContent = productos[2].categoria;  
}

function calcularTotal(){
    var sumaProd = 0;
    for (let index = 0; index < productos.length; index++) {
        sumaProd += productos[index].precio;
    }

    console.log(sumaProd)

    var total_pagar = document.getElementById('p_total_a_pagar');
    total_pagar.textContent = "Total a pagar: " + sumaProd.toFixed(2);
}


btn_calcular_total.addEventListener('click', function(e){
    calcularTotal();
});