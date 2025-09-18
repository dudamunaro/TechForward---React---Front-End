import React from "react";
import adalovelace from "../assets/Ada Lovelace.png";
import alanturing from "../assets/Alan Turing.png";
import image from "../assets/image.png";
import ethancarter from "../assets/Ethan Carter.png";
import "../index.css";

export default function SpeakerCard() {
  return (
    <div className="app">
      <h1 className="titulo">Agenda de Palestrantes</h1>
      <div className="speaker-list">
        <div className="speaker-card">
          <img
            src={adalovelace}
            alt="Ada Lovelace"
            className="speaker-img"
          />
          <div className="speaker-info">
            <h3 className="speaker-nome">Ada Lovelace</h3>
            <p className="speaker-palestra">
             IA Generativa
            </p>
            <span className="speaker-horario">9:00 - 11:00</span>
          </div>
        </div>

        <div className="speaker-card">
          <img
            src={alanturing}
            alt="Alan Turing"
            className="speaker-img"
          />
          <div className="speaker-info">
            <h3 className="speaker-nome">Alan Turing</h3>
            <p className="speaker-palestra">Web3 & Blockchain</p>
            <span className="speaker-horario">11:00 - 13:00</span>
          </div>
        </div>

        <div className="speaker-card">
          <img
            src={image}
            alt="Grace Hopper"
            className="speaker-img"
          />
          <div className="speaker-info">
            <h3 className="speaker-nome">Grace Hopper</h3>
            <p className="speaker-palestra">Computação Quântica</p>
            <span className="speaker-horario">14:00 - 16:00</span>
          </div>
        </div>

        <div className="speaker-card">
          <img
            src={ethancarter}
            alt="Ethan Carter"
            className="speaker-img"
          />
          <div className="speaker-info">
            <h3 className="speaker-nome">Ethan Carter</h3>
            <p className="speaker-palestra">Cibersegurança</p>
            <span className="speaker-horario">14:00 - 16:00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
