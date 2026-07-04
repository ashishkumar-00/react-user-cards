import React from 'react'
import Card from './assets/componts/Card'


const users = [
  {
    id: 1,
    name: "Aarav Sharma",
    bgColor: "#FF6B6B",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 2,
    name: "Priya Verma",
    bgColor: "#4ECDC4",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 3,
    name: "Rohan Singh",
    bgColor: "#45B7D1",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
  },
  {
    id: 4,
    name: "Ananya Gupta",
    bgColor: "#F7B731",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    id: 5,
    name: "Kabir Mehta",
    bgColor: "#9B59B6",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    id: 6,
    name: "Sneha Kapoor",
    bgColor: "#2ECC71",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    id: 7,
    name: "Aditya Roy",
    bgColor: "#E67E22",
    image: "https://randomuser.me/api/portraits/men/7.jpg",
  },
  {
    id: 8,
    name: "Neha Joshi",
    bgColor: "#1ABC9C",
    image: "https://randomuser.me/api/portraits/women/8.jpg",
  },
  {
    id: 9,
    name: "Vikram Patel",
    bgColor: "#34495E",
    image: "https://randomuser.me/api/portraits/men/9.jpg",
  },
];

function App(props) {
  return (
<div className="flex flex-wrap justify-center items-center gap-4">

      {users.map((user) => (
        <Card key={user.id} name={user.name} image={user.image} bgColor={user.bgColor} />
      ))}
      
    </div>
  )
}

export default App