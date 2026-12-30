import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ייבוא ה-Hook לניווט
import { PokemonArr } from '../My_Components/PokemonArr';
import Img from '../My_Components/img';
import ImgTypeSmall from '../My_Components/imgTypeSmall';

const PokemonInfo = () => {
    const navigate = useNavigate();

    // סטייטים לחיפוש לפי כל שדה
    const [nameQuery, setNameQuery] = useState('');
    const [numberQuery, setNumberQuery] = useState('');
    const [typeQuery, setTypeQuery] = useState('');
    const [genQuery, setGenQuery] = useState('');
    const [attackQuery, setAttackQuery] = useState('');

    // סינון דינמי בכל הקלדה
    const filteredPokemons = PokemonArr.filter(obj => {
        const nameMatch = (obj.name || '').toLowerCase().includes(nameQuery.trim().toLowerCase());
        const numberMatch = (obj.number || '').toLowerCase().includes(numberQuery.trim().toLowerCase());
        const typeMatch = (obj.type || '').toLowerCase().includes(typeQuery.trim().toLowerCase());
        const genMatch = String(obj.Gen || '').toLowerCase().includes(genQuery.trim().toLowerCase());
        const attackMatch = (obj.attacks || '').toLowerCase().includes(attackQuery.trim().toLowerCase());

        return nameMatch && numberMatch && typeMatch && genMatch && attackMatch;
    });

    const clearFilters = () => {
        setNameQuery('');
        setNumberQuery('');
        setTypeQuery('');
        setGenQuery('');
        setAttackQuery('');
    };

    const inputStyle = {
        padding: '8px 10px',
        borderRadius: '6px',
        border: '1px solid #bbb',
        minWidth: '170px',
        fontSize: '14px'
    };

    return (
        <div style={{ direction: 'ltr', fontFamily: 'Arial, sans-serif' }}>
            {/* שורות החיפוש */}
            <div
                style={{
                    margin: '20px 20px 0',
                    padding: '15px',
                    backgroundColor: '#f5f7fa',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    alignItems: 'center'
                }}
            >
                <input
                    type="text"
                    value={nameQuery}
                    onChange={e => setNameQuery(e.target.value)}
                    placeholder="search by name..."
                    style={inputStyle}
                />
                <input
                    type="text"
                    value={numberQuery}
                    onChange={e => setNumberQuery(e.target.value)}
                    placeholder="search by number..."
                    style={inputStyle}
                />
                <input
                    type="text"
                    value={typeQuery}
                    onChange={e => setTypeQuery(e.target.value)}
                    placeholder="search by type..."
                    style={inputStyle}
                />
                <input
                    type="text"
                    value={genQuery}
                    onChange={e => setGenQuery(e.target.value)}
                    placeholder="search by generation..."
                    style={inputStyle}
                />
                <input
                    type="text"
                    value={attackQuery}
                    onChange={e => setAttackQuery(e.target.value)}
                    placeholder="search by attack..."
                    style={inputStyle}
                />
                <button
                    type="button"
                    onClick={clearFilters}
                    style={{
                        padding: '8px 14px',
                        borderRadius: '6px',
                        border: '1px solid #999',
                        backgroundColor: 'white',
                        cursor: 'pointer'
                    }}
                >
                    clear search
                </button>
            </div>

            {/* רשימת הפוקימונים המסוננת */}
            <div className="pokemons" style={{ margin: 20, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {filteredPokemons.length === 0 ? (
                    <p style={{ padding: '10px' }}>לא נמצאו פוקימונים התואמים לחיפוש.</p>
                ) : (
                    filteredPokemons.map(obj => {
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
                                    minWidth: '180px',
                                    backgroundColor: 'white'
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
                                {"Gen: "} {obj.Gen}<br />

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
                    })
                )}
            </div>
        </div>
    );
};

export default PokemonInfo;