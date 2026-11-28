import { FullImageSection2, Hero, Invitation, FullImageSection1, Gallery, Details, MessageToGuest,  DressCode, Entourage, FullImageSection3,Guest, GoogleMaps, Footer} from '../sections'


const Home = () => {

    return (
        <>
        
        <Hero />  
        <Invitation />
        <FullImageSection1 />
        <Gallery />
        {/* <FullImageSection2 /> */}
        <Details />
        
        <DressCode />
        <Guest />
        <FullImageSection3 />
      
        {/* <FullImageSection2 /> */}
        <Entourage/>
        <MessageToGuest />
         <FullImageSection2 />
        <GoogleMaps />
        <Footer />
      </>
    );
}

export default Home;