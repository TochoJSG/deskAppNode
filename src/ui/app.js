const { remote } = require('electron');
const productForm = document.getElementById('productForm');

const main = remote.require('../main');
const productName = document.getElementById('name');
const productPrice = document.getElementById('price');
const productDescription = document.getElementById('description');
const productsList = document.getElementById('products');

let products = [];
let editingStatus = false;
let productId = '';

const getProducts = async() =>{
    products  = await main.getProducts();
    //console.log(products)
    renderProducts(products);
}

productForm.addEventListener('submit', async(e)=>{
    e.preventDefault();
    const newProduct = {
        name:productName.value,
        price:productPrice.value,
        description:productDescription.value
    };
    if(!editingStatus){
        const result = await main.createProduct(newProduct);
        //console.log(result)
    }else{
        await main.updateProduct(productId,newProduct);
    }
    productForm.reset();
    productName.focus();
    getProducts();
})
async function deleteProduct(id){
    const response = confirm('Estas por borrar un registro, ¿deseas continuar?');
    if(response){
        await main.deleteProduct(id);
        await getProducts();
    }
    return;
}
async function editProduct(id){
    const product = await main.getElementById(id);
    //console.log(product)
    productName.value = product.name;
    productPrice.value = product.price;
    productDescription.value = product.description;
    editingStatus = true;
    productId = product.id;
}
function renderProducts(products){
    productsList.innerHTML = '';
    products.forEach(prod => {
        productsList.innerHTML += `
            <div class="card card-body my-2 animated fadeInLeft">
                <h2>${prod.name}</h2>
                <p>${prod.description}</p>
                <h3>${prod.price}</h3>
                <p>
                    <button class="btn btn-danger" onclick="deleteProduct(${prod.id})">BORRAR</button>
                    <button class="btn btn-secondary" onclick="editProduct(${prod.id})">EDITAR</button>
                </p>
            </div>`;
    })
}

async function init(){
    await getProducts();
}

init();