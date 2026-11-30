
import FullWidthThumbsSlider from '../components/FullWidthThumbsSlider';
import LogoArea from '../components/LogoArea';
import Nav from '../components/Nav';
import PopularResources from '../components/PopularResources';


const page = () => {
  return (
    <div>
        <LogoArea />
        <Nav />
        <FullWidthThumbsSlider/>
        <PopularResources/>
    </div>
  );
};

export default page;