import * as S from "./style";
const AboutTeam = () => {
  
  const onClick = () => {
    console.log("click");
  };

  return (
    <S.Container>
      <S.ContentWrapper>
        <S.TextContent>
          <S.MissionStatement>
            Мы — команда профессиональных организаторов праздников. Наша миссия
            проста: дарить вам{" "}
            <S.HighlightText>незабываемые моменты</S.HighlightText> и брать на
            себя все хлопоты.
          </S.MissionStatement>

          <S.MissionStatement>
            Для нас организация праздников — это не просто бизнес, а{" "}
            <S.HighlightText>искусство создавать настроение</S.HighlightText>,
            волшебство и живые эмоции. Мы вдохновляемся вашими историями и
            желаниями.
          </S.MissionStatement>

          <S.MissionStatement>
            Мы тщательно продумываем каждую деталь, чтобы создать для вас целый
            мир, где сбываются желания и забываются будничные заботы.
          </S.MissionStatement>

          <h3>Мы организуем:</h3>
          <S.CelebrationGrid>
            <S.CelebrationItem>Дни рождения</S.CelebrationItem>
            {/* <S.CelebrationItem>Свадьбы</S.CelebrationItem> */}
            {/* <S.CelebrationItem>Корпоративы</S.CelebrationItem> */}
            <S.CelebrationItem>Детские утренники</S.CelebrationItem>
            <S.CelebrationItem>Тематические вечеринки</S.CelebrationItem>
            {/* <S.CelebrationItem>Выпускные</S.CelebrationItem> */}
          </S.CelebrationGrid>

          <S.MissionStatement>
            Наша цель — не просто провести мероприятие, а создать для вас{" "}
            <S.HighlightText>ценное воспоминание</S.HighlightText>, которое
            будет согревать вас долгие годы.
          </S.MissionStatement>

          <S.CTAButton onClick={onClick}>Обсудить ваш праздник</S.CTAButton>
        </S.TextContent>

        {/* <S.DecorativeElement>
          <S.FloatingBalloon />
          <S.FloatingBalloon1 />
          <S.FloatingConfetti />
        </S.DecorativeElement> */}
      </S.ContentWrapper>
    </S.Container>
  );
};

export default AboutTeam;
