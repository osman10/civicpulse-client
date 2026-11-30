
import FullWidthThumbsSlider from '../components/FullWidthThumbsSlider';
import LogoArea from '../components/LogoArea';
import MostRequestedServices from '../components/MostRequestedServices';
import Nav from '../components/Nav';
import PopularResources from '../components/PopularResources';


const page = () => {
  return (
    <div>
        <LogoArea />
        <Nav />
        <FullWidthThumbsSlider/>
        <PopularResources/>
        <MostRequestedServices/>
    </div>
  );
};

export default page;