import React from 'react'
import HeaderImage from '../../images/header_bg_3.jpg';
import Header from '../../components/Header'
import './gallery.css'
const Gallery = () => {
  const gallerylength=15;
  const images=[];

  for(let i=1;i<=gallerylength;i++){
    images.push(require(`../../images/gallery${i}.jpg`))
  }
  console.log(images);
  return (
    <>
    <Header title="Our Gallery" image={HeaderImage}>
   Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla exercitationem, quae hic voluptatem ullam impedit!
    </Header>
    <section className="gallery">
      <div className="container gallery__container">
        {
          images.map((image,index)=>{
            return <article key={index}>
              <img src={image} alt={`GalleryImage ${index+1}`} />
            </article>
          })
        }
      </div>
    </section>
    </>
  )
}

export default Gallery