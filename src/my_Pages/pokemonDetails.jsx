import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PokemonArr } from '../My_Components/PokemonArr';
import Img from '../My_Components/img';

const PokemonDetails = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const pokemonNum = searchParams.get('num');

    // מוצאים את האובייקט המתאים במערך לפי המספר שלו
    const pokemon = PokemonArr.find(item => item.number === pokemonNum);

    if (!pokemon) {
        return (
            <div style={{ padding: 20 }}>
                <p>לא נמצא פוקימון מתאים.</p>
                <button onClick={() => navigate('/pokemon-info')}>חזרה לכל הפוקימונים</button>
            </div>
        );
    }

    return (
        <div style={{ padding: 30, fontFamily: 'Arial, sans-serif' }}>
            <button
                onClick={() => navigate('/pokemon-info')}
                style={{ marginBottom: 20, padding: '8px 16px', cursor: 'pointer' }}
            >
                ← חזרה לכל הפוקימונים
            </button>

            {/* תמונה גדולה ומשמאלה/מימינה הפרטים */}
            <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '30px',
                backgroundColor: '#f9f9f9',
                padding: '25px',
                borderRadius: '10px',
                border: '1px solid #ddd',
                maxWidth: '750px'
            }}>
                {/* הגדלנו את התמונה על ידי עטיפה בקונטיינר וסטייל */}
                <div className="big-pokemon-img">
                    <div style={{ transform: 'scale(1.8)', transformOrigin: 'top left', marginRight: '120px', marginBottom: '120px' }}>
                        <Img fileName={pokemon.image} />
                    </div>
                </div>

                {/* פירוט המידע לצד התמונה */}
                <div style={{ fontSize: '18px', lineHeight: '1.8' }}>
                    <h2 style={{ marginTop: 0 }}>{pokemon.name}</h2>
                    <p><strong>Number:</strong> {pokemon.number}</p>
                    <p><strong>Type:</strong> {pokemon.type}</p>
                    <p><strong>Generation:</strong> {pokemon.Gen}</p>
                </div>
            </div>
        </div>
    );
};

export default PokemonDetails;