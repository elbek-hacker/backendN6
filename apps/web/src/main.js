import "./main.css"

const API_URL = "http://localhost:3000"

const productUL = document.getElementById( "products" )

const products = await ( await fetch( "http://localhost:3000/products" ) ).json()

for ( const product of products ) {

	const li = document.createElement( "LI" )
	const h1 = document.createElement( "H1" )
	const img = document.createElement( "IMG" )
	const h3 = document.createElement( "H3" )

	li.appendChild( h1 )
	li.appendChild( img )
	li.appendChild( h3 )
	productUL.appendChild( li )

	h1.textContent = product.name
	img.src = API_URL + product.coverIMG
	img.alt = product.name
	h3.textContent = product.prise
}
