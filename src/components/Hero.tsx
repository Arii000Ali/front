import { useBanners } from '../hooks/useBanners';

export const Hero = () => {
    const { data: banners, isLoading } = useBanners();

    if (isLoading) return <div className="h-screen bg-black text-white flex items-center justify-center font-serif uppercase tracking-widest">Loading...</div>;

    return (
        <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
            {banners?.[0] && (
                <>
                 
                    <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
                        style={{ 
                            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${banners[0].background_image_url})` 
                        }}
                    />

                    <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
                        
                        <div className="flex flex-col items-center justify-center border-4 border-white  md:p-8 mb-20 w-[300px] md:w-[330px] aspect-square">
                            <h1 className="text-white text-2xl md:text-5xl font-bold tracking-[0.1em] mb-2 font-serif">
                                {banners[0].title}
                            </h1>
                            <div className="w-full h-[1px] bg-white mb-4"></div>
                            <p className="text-white text-lg md:text-1xl uppercase tracking-[0.4em] font-light">
                                Санкт-Петербург
                            </p>
                        </div>

                       
                        <div className="max-w-3xl text-center">
                            <p className="text-white text-xs md:text-sm uppercase leading-relaxed tracking-[0.15em] opacity-90 font-light">
                                {banners[0].description}
                            </p>
                        </div>

                    </div>
                </>
            )}
        </section>
    );
};