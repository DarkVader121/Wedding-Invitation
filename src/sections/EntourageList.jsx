import { getGuestsByType } from "../services/guestService";


const EntourageList = () => {
    const bestmanInfo = getGuestsByType("bestman");
    const maidOfHonorInfo = getGuestsByType("Maid of Honor");
    const veilInfo = getGuestsByType("Veil");
    const chordInfo = getGuestsByType("Chord");
    const candleInfo = getGuestsByType("Candle");
    const Groomsmen = getGuestsByType("Groomsmen");
    const Bridesmaid = getGuestsByType("Bridesmaid");
    
    return (
        <>
            <section>
                <div className="container">
                    <div className="flex flex-col justify-center items-center">
                        <div className="wi-title-container-info">
                            <h3>{bestmanInfo[0]["short-description"]}</h3>
                            <p>{bestmanInfo[0].type}</p>
                        </div>
                        <p className="text-lg mt-[-7px]">{bestmanInfo[0].name}</p>

                        <div className="wi-title-container-info mt-7">
                            <h3>{maidOfHonorInfo[0]["short-description"]}</h3>
                            <p>{maidOfHonorInfo[0].type}</p>
                        </div>
                        <p className="text-lg mt-[-7px]">{maidOfHonorInfo[0].name}</p>
    
                        <div className="wi-title-container-info mt-7">
                            <h3>{veilInfo[0]["short-description"]}</h3>
                            <p>{veilInfo[0].type}</p>
                        </div>
                        {veilInfo.map((data) => (
                            <p key={data.id} className="text-lg mt-[-7px]">
                                {data.name}
                            </p>
                        ))}

                        <div className="wi-title-container-info mt-7">
                            <h3>{chordInfo[0]["short-description"]}</h3>
                            <p>{chordInfo[0].type}</p>
                        </div>
                        {chordInfo.map((data) => (
                            <p key={data.id} className="text-lg mt-[-7px]">
                                {data.name}
                            </p>
                        ))}

                        <div className="wi-title-container-info mt-7">
                            <h3>{candleInfo[0]["short-description"]}</h3>
                            <h2 className="text-5xl">{candleInfo[0].type}</h2>
                        </div>
                        {candleInfo.map((data) => (
                            <p key={data.id} className="text-lg mt-[-7px]">
                                {data.name}
                            </p>
                        ))}


                        <div className="wi-title-container-info mt-7">
                            <h3>{Groomsmen[0]["short-description"]}</h3>
                            <p>{Groomsmen[0].type}</p>
                        </div>
                        {Groomsmen.map((data) => (
                            <p key={data.id} className="text-lg mt-[-7px]">
                                {data.name}
                            </p>
                        ))}

                        <div className="wi-title-container-info mt-7">
                            <h3>{Bridesmaid[0]["short-description"]}</h3>
                            <p>{Bridesmaid[0].type}</p>
                        </div>
                        {Bridesmaid.map((data) => (
                            <p key={data.id} className="text-lg mt-[-7px]">
                                {data.name}
                            </p>
                        ))}
                    </div>
                </div>
            </section>
      </>
    );
}

export default EntourageList;