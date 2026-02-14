import React from 'react'

export default function Menu() {
  let menu = [
        {id:1,name:"Vada paw",image:"csk.jpg",price:50},
        {id:2,name:"Biryani",image:"images.jpg",price:120},
        {id:3,name:"Paneer Tikka",image:"stop6.jpg",price:250},
        {id:4,name:"Sizzler",image:"china.jpg",price:450},
        {id:5,name:"Chole Bhature",image:"iphone_16.jpg",price:80},
        {id:6,name:"Anda Curry",image:"csk.jpg",price:170},
        {id:7,name:"Chicken Thali",image:"images.jpg",price:300},
        {id:8,name:"Chocolate Sizzler Brownie",image:"stop6.jpg",price:500},
        {id:9,name:"Apple Mojito",image:"china.jpg",price:500}
    ];

    function display(food)
    {
        alert(`Your Order is confirmed for ${food.name}.
            Kindly pay ${food.price}`)
    }

  return (
    <div>
      <h3 style={{textAlign:'center'}}>Aajka Special Menu:</h3><hr></hr>
      <div className='row' style={{marginLeft:"150px"}}>
        {
           menu.map((food)=>
            <div className='col-3 text-center m-3 p-3' style={{backgroundColor:"thistle",borderRadius:"20px"}}>
                <img src={food.image} width="120px" height="120px"></img>
                <h5>{food.name}</h5>
                <button className='btn btn-primary' onClick={()=>display(food)}>Order</button>

            </div>
        )
        }
      </div>
    </div>
  )
}
