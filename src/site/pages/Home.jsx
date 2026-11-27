import React from 'react';
import Hero from '../home/Hero';
import VisitsSection from '../VisitsSection';
import Purpose from '../home/Purpose';
import IFactoryHighlights from '../home/IFactoryHighlights';
import {
  CallToAction,
  Centres,
  FocusAreas,
  Highlights,
  IndustrialRD,
  Intro,
  Journey,
  Leadership,
  Moments,
  Partners,
  Programmes,
  Technologies,
} from '../home/HomeSections';

const Home = () => (
  <>
    <Hero />
    <Highlights />
    <IFactoryHighlights />
    <Intro />
    <Purpose />
    <FocusAreas />
    <Centres />
    <Journey />
    <Technologies />
    <IndustrialRD />
    <Programmes />
    <VisitsSection />
    <Moments />
    <Leadership />
    <Partners />
    <CallToAction />
  </>
);

export default Home;
