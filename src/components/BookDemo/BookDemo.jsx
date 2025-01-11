import React from "react";
import Reviews from "./Reviews";
import Feature from "./Feature";
import Stats from "./Stats";
import NewsLetter from "./NewsLetter";

const BookDemo = () => {
  return (
    <div>
      <Feature />
      <Stats/>
      <Reviews />
      <NewsLetter/>
    </div>
  );
};

export default BookDemo;
