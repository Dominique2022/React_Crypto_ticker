import React, { useState } from 'react'; 

export default function App() { //export default = public damit vite sie benutzt
  
  const [preis, setPreis] = useState(65000);
  const [klicks, setKlicks] = useState(0);
  const [farbe, setFarbe] = useState('black');  // JS = react : initial price ist 65000

  //JS App logik: Funktion um den Preis zu aktualisieren
  function preisAktualisieren() {
    const zufallsAenderung = (Math.random() - 0.5) * 1000; //random erzeugt zwischen 0 und 1
    const neuerPreis = preis + zufallsAenderung; 
   
    
    
    setPreis(Math.round(neuerPreis)); //rundet die Zahl auf die nächste ganze Zahl (Integer
    setKlicks(klicks + 1);


    if (zufallsAenderung > 0) {
    setFarbe('green');
    } else {
    setFarbe('red');
    }
  }

  // REACT / JS XML (Das Design) 
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h2>Bitcoin Live-Ticker</h2>
      <p style={{ fontSize: '24px', fontWeight: 'bold', color: farbe }}>
         ${preis}
      </p>
      <button onClick={preisAktualisieren} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Kurs aktualisieren
      </button>
    </div>
  );
}