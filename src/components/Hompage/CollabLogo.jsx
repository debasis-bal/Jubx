import Sobha from "../../assets/images/Sobha.png"; // Path to your image file
import LNT from "../../assets/images/lnt.png"; // Path to your image file
import Purvankara from "../../assets/images/Purvankara.png"; // Path to your image file
import Sattva from "../../assets/images/sattva.png"; // Path to your image file
import Godrej from "../../assets/images/godrej.png"; // Path to your image file
import Brigade from "../../assets/images/Brigade.png"; // Path to your image file
import Prestige from "../../assets/images/Prestige.png"; // Path to your image file

const CollabLogos = () => {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-lg/8 font-semibold text-gray-900">
          Trusted by the world’s most innovative teams
        </h2>
        <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-7">
          <img
            // onClick={() => showALL("SOBHA Ltd.")}
            // className="col-span-2 max-h-12 w-full object-contain sm:col-start-2 lg:col-span-1"
            src={Godrej}
            alt="SavvyCal"
            width={120}
            height={120}
          />

          <img
            // onClick={() => showALL("Brigade Group")}
            //   className="col-span-2 max-h-12 w-full object-contain lg:col-span-1"
            src={Brigade}
            alt="Reform"
            width={120}
            height={120}
          />
          <img
            // onClick={() => showALL("Sattva Group")}
            // className="col-span-2 col-start-2 max-h-12 w-full object-contain sm:col-start-auto lg:col-span-1"
            src={Sattva}
            alt="Statamic"
            width={120}
            height={120}
          />
          <img
            // onClick={() => showALL("SOBHA Ltd.")}
            //className="col-span-2 max-h-12 w-full object-contain lg:col-span-1"
            src={Sobha}
            alt="Transistor"
            width={120}
            height={120}
          />
          <img
            // onClick={() => showALL("L&T Realty Limited")}
            // className="col-span-2 col-start-2 max-h-12 w-full object-contain")}

            // className="col-span-2 col-start-2 max-h-12 w-full object-contain sm:col-start-auto lg:col-span-1"
            src={LNT}
            alt="Statamic"
            width={120}
            height={120}
          />
          <img
            // onClick={() => showALL("Prestige Estates Projects Ltd.")}
            //  className="col-span-2 max-h-12 w-full object-contain lg:col-span-1"
            src={Prestige}
            alt="Tuple"
            width={120}
            height={120}
          />

          <img
            // onClick={() => showALL("Puravankara Ltd.")}
            //  className="col-span-2 col-start-2 max-h-12 w-full object-contain sm:col-start-auto lg:col-span-1"
            src={Purvankara}
            alt="Statamic"
            width={120}
            height={120}
          />
        </div>
      </div>
    </div>
  );
};
export default CollabLogos;
