import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PokemonArr } from '../My_Components/PokemonArr';
import ImgBig from '../My_Components/imgBig';
import ImgType from '../My_Components/imgType';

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

    // פיצול של ה-types (למשל "Grass/Poison" -> ["Grass", "Poison"])
    const typesList = pokemon.type
        ? pokemon.type.split('/').map(t => t.trim()).filter(Boolean)
        : [];

    return (
        <div style={{ padding: 30, fontFamily: 'Arial, sans-serif' }}>
            <button
                onClick={() => navigate('/pokemon-info')}
                style={{ marginBottom: 20, padding: '8px 16px', cursor: 'pointer' }}
            >
                ← חזרה לכל הפוקימונים
            </button>

            {/* תמונה גדולה ולצידה הפרטים */}
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-start',
                gap: '30px',
                backgroundColor: '#f9f9f9',
                padding: '25px',
                borderRadius: '10px',
                border: '1px solid #ddd',
                maxWidth: '1100px'
            }}>
                {/* תמונת פוקימון גדולה */}
                <div className="big-pokemon-img">
                    <ImgBig fileName={pokemon.image} />
                </div>

                {/* פירוט המידע לצד התמונה */}
                <div style={{ fontSize: '18px', lineHeight: '1.8', flex: 1, minWidth: '300px' }}>
                    <h2 style={{ marginTop: 0 }}>{pokemon.name}</h2>
                    <p><strong>Number:</strong> {pokemon.number}</p>

                    {/* הצגת שם ה-Type והתמונות שלו אחת ליד השנייה */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '12px' }}>
                        <strong>Type:</strong>
                        <span>{pokemon.type}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {typesList.map((typeName, index) => (
                                <ImgType key={`${typeName}-${index}`} fileName={typeName} />
                            ))}
                        </div>
                    </div>

                    <p><strong>Generation:</strong> {pokemon.Gen}</p>

                    <hr style={{ margin: '16px 0' }} />

                    <h3>Combat & Matchups</h3>
                    <p><strong>Strong against:</strong> {pokemon.strong_against}</p>
                    <p><strong>Weak against:</strong> {pokemon.weak_against}</p>
                    <p><strong>Immune to:</strong> {pokemon.immune_to}</p>

                    <h3>Evolution</h3>
                    <p><strong>Evolves from:</strong> {pokemon.evolves_from}</p>
                    <p><strong>Evolves when:</strong> {pokemon.evolves_when}</p>
                    <p><strong>Evolves to:</strong> {pokemon.evolves_to}</p>

                    <h3>Attacks</h3>
                    <p>{pokemon.attacks}</p>
                </div>
            </div>
        </div>
    );
};

export default PokemonDetails;