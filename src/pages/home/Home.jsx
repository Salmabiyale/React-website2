import React from 'react'
import MainHeader from '../../components/MainHeader'
import Programs from '../../components/Programs.jsx';
import Values from '../../components/Values.jsx';
import FAQs from '../../components/FAQs.jsx';
import Testimonials from '../../components/Testimonials.jsx';
// import Footer from '../../components/Footer.jsx';
import './home.css'
const Home = () => {
  return (
    <>
    
    <MainHeader/>
     <Programs/>
    <Values/>
    <FAQs/>
    <Testimonials/>
    
    </>
  )
}

export default Home









// import React from 'react'
// import Image from '../images/values.jpg'
// import SectionHead from './SectionHead'
// import {GiCutDiamond} from 'react-icons/gi'
// import {values} from '../data'
// import Card from '../UI/Card'



// const Values = () => {
//   return (
//    <section className="values">
//     <div className="container values__container">
//         <div className="values__left">
//             <div className="values__image">
//                 <img src={Image} alt="valuesimage" />
//             </div>
//         </div>
//         <div className="values__right">
//             <SectionHead icon={<GiCutDiamond/>} title="Values">
//          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, libero.</p>
//          <div className="values__wrapper">
//             {values.map(({id,icon,title,desc})=>{
//               return <Card className="values__value">
//                 <span>{icon}</span>
//                 <h4>{title}</h4> 
//                 <small>{desc}</small></Card> 
//             })}
//          </div>
//             </SectionHead>
//         </div>
//     </div>
//    </section>
//   )
// }

// export default Values
