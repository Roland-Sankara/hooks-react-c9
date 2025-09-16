import './Product.css'

function Product(props){
    return(
        <div className='product'>
            <div className='product-img-box'>
                <img src={props.pic} alt="" />
            </div>
            <h1>{props.name}</h1>
            <p>{props.price}</p>
        </div>
    )
}

export default Product;