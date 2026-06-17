import react from 'react'
import pattern from "/img/background.png"
import  PlayStoreImage from "/img/Google Store.png" 
import AppStoreImage from "/img/App Store.png"






const bannerImg = {
    backgroundImage: `URL(${ pattern })`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    height: "100%",
    width: "100%",
}


const AppStoreBanner = () => {
    return (
        <div className= "container pb-14">
            <div className= "text-black py-10 sm:min-h-[400px] sm:grid sm:place-items-center rounded-xl" style={bannerImg}>
                <div>
                    <div className = 'space-y-6 max-w-xl mx-auto'>
                        <h1 data-aos = "fade-up"  className = "text-2xl text-center sm:text-4xl font-semibold font-serif">Started with our app</h1>
                        <p  data-aos = "fade-up" className  = "text-center sm:px-20">Lorem iadipisicing elit. Quisquam, quae Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae</p>

                                <div data-aos="fade-up" className = "flex flex-col items-center justify-center sm:flex-row gap-4">
                                    <a href = "#" >
                                        <img src = { PlayStoreImage } alt = "google play" className = "mx-auto rounded-md max-w-[150px] sm:max-w-[120px] md:max-w-[200px]"/>
                                        </a>
                                        <a href = "#" >
                                            <img src = { AppStoreImage } alt = "app store" className = "mx-auto rounded-md shadow max-w-[150px]  sm:max-w-[120px] md:max-w-[200px]"/>
                                        </a> 
                                </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default AppStoreBanner