
const express=require('express')

const app=express();

app.get('/welcome',(req,res)=>{
    res.send("Welcome to our Ecommerce website");

});

app.get('/api/getproducts',(req,res)=>{
    const products=[
        {
            id:1,
            product:'iphone 16'
        },
        {
            id:2,
            product:'Samsung S23'
        },
        {
            id:3,
            product:'Redmi Note 8'
        },
        {
            id:4,
            product:'Vivo v23'
        }
    ];
    res.json(products);
})

app.get('/api/getproducts/:productId',(req,res)=>{
    console.log('req.params',req.params);
    const productId=parseInt(req.params.productId);
     const products=[
        {
            id:1,
            product:'iphone 16'
        },
        {
            id:2,
            product:'Samsung S23'
        },
        {
            id:3,
            product:'Redmi Note 8'
        },
        {
            id:4,
            product:'Vivo v23'
        }
    ];
    const getSingleproduct=products.find(product=>product.id==productId)
    if(getSingleproduct)
    {
        res.json(getSingleproduct);
    }
    else{
        res.status(404).send('Request not found')
    }
});

const port=3000;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})