"use client";
import React, { useState } from "react";
import { CardContainer, FilterButton } from "./style";
import BlockTitle from "../commonComponents/BlockTitle";

// Стилизованные компоненты

export default function Test() {
  const cards = [
    { id: 1, name: "Карточка 1", age: 20, programm: 'kokokopppoodsda asdasd asd adas' },
    { id: 2, name: "Карточка 2", age: 25 },
    { id: 3, name: "Карточка 3", age: 30 },
    { id: 4, name: "Карточка 4", age: 25 },
    { id: 5, name: "Карточка 5", age: 20 },
    { id: 6, name: "Карточка 6", age: 40 },
    { id: 7, name: "Карточка 7", age: 40 },
    { id: 8, name: "Карточка 8", age: 40 },
  ];

  // const handleChange = (field: 'firstName' | 'secondName', value: string) => {
  //   setName((prevName) => ({
  //     ...prevName,
  //     [field]: value
  //   }))

  const ages = [...new Set(cards.map((card) => card.age))];
  const [selectedAge, setSelectedAge] = useState(null);
  // const [age, setAge] = useState([]);

  // useEffect(() => {
  //   setAge([...new Set(cards.map((card) => card.age))]);
  // }, [selectedAge]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleFilterChange = (age: any) => {
    setSelectedAge(age);
  };

  const filteredCards = selectedAge
    ? cards.filter((card) => card.age === selectedAge)
    : cards;

  return (
    <div style={{ width: "100%" }}>
      <BlockTitle title={"Фильтры по возрасту"}></BlockTitle>
      <div>
        {ages.map((age) => (
          <FilterButton
            key={age}
            $isActive={selectedAge === age}
            onClick={() => handleFilterChange(age)}
          >
            {age}
          </FilterButton>
        ))}
        <FilterButton
          $isActive={!selectedAge}
          onClick={() => handleFilterChange(null)}
        >
          Сбросить
        </FilterButton>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap" , justifyContent: 'center', alignItems: 'stretch'}}>
        {filteredCards.map((card) => (
          <CardContainer key={card.id}>
            <h3>{card.name}</h3>
            <p>Возраст: {card.age}</p>
            <p>Программа {card.programm}</p>
            
          </CardContainer>
        ))}
      </div>
    </div>
  );
}
