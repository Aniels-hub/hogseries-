import React from 'react';

import { Container,Row, Col, Card } from 'react-bootstrap';
import {useContext} from 'react';
import { CartContext } from './CartContext'; 
import meatpie from '../assets/Images/meatpie.jpg';
import samosa from '../assets/Images/samosa.jpg';
import  springroll from '../assets/Images/springroll.jpg';
import  puff from '../assets/Images/puff.avif';
import doughnut from '../assets/Images/doughnut.jpg';
import shawarma from '../assets/Images/shawarma.jpg'
import pizza from '../assets/Images/pizza.jpg';
import Suya from '../assets/Images/suya.jpg';
import noodle from '../assets/Images/noodle.avif';
import yamandegg from '../assets/Images/yamandegg.jfif';
import jellofrice from '../assets/Images/jellofrice.jpg';
import friedrice from '../assets/Images/friedrice.jpg';
import plantain from '../assets/Images/plantain.jpg';
import efoandfufu from '../assets/Images/efoandfufu.webp';
import poundedyam from '../assets/Images/poundedyam.jpg';
import macaroni from '../assets/Images/macaroni.jpg';
import paster from '../assets/Images/paster.jpg';
import pepperchicken from '../assets/Images/pepperchicken.jpg'
import peppersoup from '../assets/Images/peppersoup.jpg'





const Menu = () => {
const menuItem = [
        {
            name: 'meat pie',
            price: '2,000',
            desc: 'A savory pastry filled with spiced ground meat, onions, carrots, and peas, baked to golden perfection.',
            img: meatpie,
        },
        {
        name: 'Samosa',
        price: '800',
        desc: 'Crispy fried pastry triangles filled with spiced potatoes, peas, lentils, and sometimes minced meat, served with chutney.',
        img: samosa,
    },
        {
        name: 'Spring Roll',
        price: '700',
        desc: 'Fresh spring rolls wrapped in rice paper, filled with crisp vegetables, herbs, and sometimes shrimp or chicken, served with dipping sauce.',
        img: springroll,
    },
        {
        name: 'puff-puff',
        price: '500',
        desc: 'Crispy fried dough balls made from a light batter, often served as a snack or breakfast item.',
        img: puff,
    },
        {
        name: 'Doughnut',
        price: '1,000',
        desc: 'Sweet, fluffy doughnut glazed with sugar or chocolate, perfect as a dessert or snack.',
        img: doughnut,
    },



    {
        name: 'Shawarma',
        price: '1,200',
        desc: 'Middle Eastern wrap with marinated chicken or beef, fresh vegetables, and tahini sauce, served in pita bread.',
        img: shawarma,
    },
    {
        name: 'Pizza',
        price: '1,200',
        desc: 'Italian thin crust pizza topped with tomato sauce, mozzarella cheese, and various toppings like pepperoni, mushrooms, or bell peppers.',
        img: pizza,
    },
    
    {
        name: 'suya',
        price: '1,200',
        desc: 'A popular Nigerian street food made from skewered and grilled meat, typically beef or chicken, seasoned with a spicy peanut sauce.',
        img: Suya,
    },


     {
            name: 'Noodles',
            price: '3,500',
            desc: 'Stir-fried noodles with vegetables, eggs, and protein like chicken or shrimp, seasoned with soy sauce and spices.',
            img: noodle,
        },

    {
        name: 'yam and egg sauce',
        price: '2,500',
        desc: 'Boiled yam chunks served with a rich egg sauce made from tomatoes, onions, peppers, and boiled eggs.',
        img: yamandegg,
    },
    {
            name: 'Jellof Rice Bowl',
            price: '3,500',
            desc: 'Spicy West African rice dish cooked with tomatoes, peppers, onions, and spices, often served with chicken, fish, or vegetables.',
            img: jellofrice,
        },
    {
            name: 'Fried Rice Bowl',
            price: '3,500',
            desc: 'Chinese-inspired fried rice stir-fried with vegetables, eggs, carrots, peas, and protein like chicken or shrimp.',
            img: friedrice,
        },
    {
            name: 'fried plantain Bowl',
            price: '3,500',
            desc: 'Sweet plantains sliced and fried to crispy perfection, served as a side dish or snack.',
            img: plantain,
        },

    {
            name: 'Efo and fufu',
            price: '3,500',
            desc: 'Nigerian vegetable stew made with spinach, palm oil, and spices, served with pounded yam (fufu) for a traditional meal.',
            img: efoandfufu,
        },

    {
            name: 'poundedyam and Egusi soup',
            price: '3,500',
            desc: 'Pounded yam served with egusi soup, a thick melon seed-based soup with meat, fish, and leafy vegetables.',
            img: poundedyam,
        },

    {
            name: 'macaroni',
            price: '3,500',
            desc: 'Macaroni pasta cooked and mixed with cheese sauce or tomato-based sauce, sometimes including meat or vegetables.',
            img: macaroni,
        },

    {
            name: 'spagheti',
            price: '3,500',
            desc: 'Italian spaghetti pasta with tomato sauce, ground meat, onions, and herbs, topped with cheese.',
            img: paster,
        },
    {
            name: 'pepper chicken',
            price: '3,500',
            desc: 'Spicy grilled or fried chicken marinated in a blend of peppers, garlic, ginger, and traditional spices.',
            img: pepperchicken,
        },
    {
            name: 'pepper soup',
            price: '3,500',
            desc: 'Nigerian pepper soup made with goat meat, fish, or chicken, flavored with peppers, uziza leaves, and aromatic spices.',
            img: peppersoup,
        },

];

const {addToCart}= useContext(CartContext);

    const sendMessage = (item) => {
        const message = `Hello HOG Series Kitchen! I just added ${item.name} (₦${item.price}) to my cart. Please confirm my order.`;
        // Open WhatsApp
        window.open(`https://wa.me/2349012345678?text=${encodeURIComponent(message)}`, '_blank');
        // Open email
        window.open(`mailto:orders@hogkitchen.ng?subject=New Order&body=${encodeURIComponent(message)}`, '_blank');
    };

    return(
        <Container id="menu" className="my-5">
            <h2 className="text-center mb-5 fw-bold">Our Menu</h2>
            <Row>
                {menuItem.map((item, idx) =>(
                    <Col md={6} lg={3} key={idx} className="mb-4">
                        <Card className="menu-card h-100">
                            <Card.Img variant="top" src={item.img} className="menu-card-img" style={{ height: '250px', objectFit: 'cover' }}/>
                            <Card.Body className="menu-card-body d-flex flex-column">
                                <Card.Title className="menu-card-title">{item.name}</Card.Title>
                                <Card.Text className="menu-card-text">{item.desc}</Card.Text>
                                <Card.Text className="menu-price">₦{item.price}</Card.Text>
                                <button className="menu-btn mt-auto" style={{background:'#ebb113ff', borderRadius:'10px'}} onClick={() => { addToCart(item); sendMessage(item); }}>Add to Cart</button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}


export default Menu
