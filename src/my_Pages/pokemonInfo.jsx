import React from 'react';
import { useNavigate } from 'react-router-dom'; // ייבוא ה-Hook לניווט
import { PokemonArr } from '../My_Components/PokemonArr';
import Img from '../My_Components/img';
import ImgTypeSmall from '../My_Components/imgTypeSmall';

const PokemonInfo = () => {
    const navigate = useNavigate();

    return (
        <>
            <div className="pokemons" style={{ margin: 20, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {PokemonArr.map(obj => {
                    const typesList = obj.type
                        ? obj.type.split('/').map(t => t.trim()).filter(Boolean)
                        : [];

                    return (
                        <nav
                            key={obj.number}
                            className="imageDesc"
                            style={{
                                border: '1px solid #ccc',
                                borderRadius: '8px',
                                padding: '10px',
                                textAlign: 'center',
                                minWidth: '180px'
                            }}
                        >
                            <div
                                onClick={() => navigate(`/pokemon-details?num=${obj.number}`)}
                                style={{ cursor: 'pointer' }}
                                title={`לחץ לצפייה בפרטים של ${obj.name}`}
                            >
                                <Img fileName={obj.image} />
                            </div>
                            <br />
                            {"Name: "} {obj.name}<br />
                            {"Number: "} {obj.number}<br />

                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px',
                                    marginTop: '6px',
                                    flexWrap: 'wrap'
                                }}
                            >
                                <span><strong>Type:</strong> {obj.type}</span>
                                {typesList.map((typeName, index) => (
                                    <ImgTypeSmall key={`${typeName}-${index}`} fileName={typeName} />
                                ))}
                            </div>
                        </nav>
                    );
                })}
            </div>
        </>
    );
};

export default PokemonInfo;