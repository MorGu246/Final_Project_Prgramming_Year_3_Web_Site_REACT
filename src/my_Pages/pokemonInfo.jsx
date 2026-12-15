import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. ייבוא ה-Hook לניווט
import { PokemonArr } from '../My_Components/PokemonArr';
import Img from '../My_Components/img';

const PokemonInfo = () => {
    const navigate = useNavigate();
    return (
        <>
        {/* <Img fileName={PokemonArr[0].image} /><br></br> */}
        <div className="pokemons" style={{ margin: 20, display: 'flex', flexWrap:'wrap', gap:20 }}>
            {PokemonArr.map(obj => (
                <nav key={obj.number} className="imageDesc"
                    style={{
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            padding: '10px',
                            textAlign: 'center'
                        }}>
                        <div
                            onClick={() => navigate(`/pokemon-details?num=${obj.number}`)}
                            style={{ cursor: 'pointer' }}
                            title={`לחץ לצפייה בפרטים של ${obj.name}`}
                        >
                            <Img fileName={obj.image} />
                        </div><br></br>
                        {"Name: "} {obj.name}<br />
                        {/* {"Type: "} {obj.type}<br /> */}
                        {"Number: "} {obj.number}<br />
                    {/* <button onClick={() => addToCart(obj1)}>
                         הוסף לעגלת הקניות
                    </button> */}
                </nav>
            ))}
        </div>
        </>
    // <div className="present">
    //   {products.map(obj1 => (
    //     <nav key={obj1.code} className="imageDesc">
    //       <Img fileName={obj1.image} /><br></br>
    //       {obj1.description}<br />
    //       {obj1.price} {"₪"}<br />
    //       <button onClick={() => addToCart(obj1)}>
    //         הוסף לעגלת הקניות
    //       </button>
    //     </nav>
    //   ))}
    // </div>
     );
}

export default PokemonInfo;