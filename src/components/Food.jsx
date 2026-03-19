function Food() {
  const food1 = "pizza";
  const food2 = "sushi";
  const food3 = "tacos";

  return (
    <div>
      <h2> My favorite foods</h2>
      <ul>
      <li>{food1}</li>
      <li>{food2}</li>
      <li>{food3}</li>
      </ul>
      </div>
  );
}

export default Food;