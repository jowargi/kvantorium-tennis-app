import { Racket } from "@/types/racket";
import { FC, JSX } from "react";

const RacketsCatalog: FC<{ rackets: Racket[] }> = ({ rackets }) => {
  return (
    <div>
      {rackets.map((racket: Racket): JSX.Element => (
        <div key={racket.id}>
          {racket.brand.name} - {racket.name}
        </div>
      ))}
    </div>
  );
};

export default RacketsCatalog;
