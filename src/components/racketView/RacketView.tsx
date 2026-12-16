import { Racket } from "@/types/racket";
import { FC } from "react";
import Img from "../img/Img";

const RacketView: FC<{ racket: Racket }> = ({ racket }) => {
  return (
    <div>
      <div>
        <p>{racket.brand.name}</p>
        <h3>{racket.name}</h3>
        <p>{racket.description}</p>
        <p>{racket.price} $</p>
      </div>
      <div>
        <Img src={racket.imageUrl} alt={racket.name} />
      </div>
    </div>
  );
};

export default RacketView;
