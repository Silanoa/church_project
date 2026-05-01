import { useEffect, useState } from 'react';
import Slider from 'react-slick';
import HomePageSlide from './HomePageSlide';
import '../../../node_modules/slick-carousel/slick/slick.css';
import '../../../node_modules/slick-carousel/slick/slick-theme.css';
import './HomePageSlider.css';

const slides = [
  {
    type: 'Chapelle Notre Dame d’Afrique',
    title: 'Chapelle Notre Dame d’Afrique',
    subtitle: 'Un lieu de prière, de communion et de partage à Dakar (Liberté 6)',
    imageUrl: '/images/photo_2_2026-05-01_14-05-33.jpg',
    url: '/donation',
    backgroundPosition: 'center',
    buttonText: 'NOUS SOUTENIR',
    internalLink: true,
  },
  {
    type: 'Projet d’agrandissement',
    title: 'Accueillir dignement',
    subtitle: 'De 50 places à une communauté de plus de 500 fidèles',
    imageUrl: '/images/photo_1_2026-05-01_14-05-33.jpg',
    url: '/about',
    backgroundPosition: 'center',
    buttonText: 'DÉCOUVRIR',
    internalLink: true,
  },
  {
    type: 'Solidarité',
    title: 'Contribuer',
    subtitle: 'Wave et Orange Money · 77 865 11 47',
    imageUrl: '/images/photo_3_2026-05-01_14-05-33.jpg',
    url: '/donation',
    backgroundPosition: 'center',
    buttonText: 'FAIRE UN DON',
    internalLink: true,
  },
];

const getPadding = () => {
  if (window.innerWidth > 700) {
    return (window.innerWidth - 700) / 2;
  }
  return 0;
};

const HomePageSlider = () => {
  const [padding, setPadding] = useState(getPadding);

  useEffect(() => {
    const updateDimensions = () => {
      setPadding(getPadding());
    };
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const settings = {
    centerMode: true,
    centerPadding: `${padding}px`,
    slidesToShow: 1,
    autoplay: true,
    arrows: false,
    autoplaySpeed: 5000,
    dots: true,
  };

  return (
    <Slider {...settings}>
      {slides.map((slide) => (
        <div key={`${slide.type}-${slide.title}`}>
          <HomePageSlide {...slide} />
        </div>
      ))}
    </Slider>
  );
};

export default HomePageSlider;
