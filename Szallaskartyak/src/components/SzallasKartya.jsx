import './SzallasKartya.css'

export function kedvezmenyesAr(szallas){
    const kedvezmenyes = szallas.ar  * (1 - szallas.kedvezmeny / 100)

    return Math.round(kedvezmenyes / 100) * 100;
}

export default function SzallasKartya({nev, ar, kedvezmeny, szabad, csillag, ertekeles}){
    const Formaz = (ertek) => ertek.toLocaleString('hu-HU');
    return(
        <div className={`kartya ${szabad === 0 ? 'telthaz' : ''}`}>

            {kedvezmeny > 0 && (
            <span className='lastMinute'>
            Last minute −{kedvezmeny}%
            </span>
        )}

            <h3>{nev} <span className='csillag'>{'★'.repeat(csillag)}</span></h3>

             <span className={`ertekeles ${
                ertekeles >= 9
                    ? 'kivalo'
                    : ertekeles >= 8
                    ? 'nagyonJo'
                    : 'jo'
            }`}>
                {ertekeles.toFixed(1).replace('.', ',')}
                {' '}
                {ertekeles >= 9
                    ? 'Kiváló'
                    : ertekeles >= 8
                    ? 'Nagyon jó'
                    : 'Jó'}
            </span>



            <p className='ar'>
                 {kedvezmeny > 0 ? (
                    <>
                        <del>{Formaz(ar)} Ft</del>
                        {' '}
                        <strong className="kedvezmenyesAr">
                            {Formaz(Ar({
                                ar,
                                kedvezmeny
                            }))} Ft
                        </strong>
                    </>
                ) : (
                    <strong>{Formaz(ar)} Ft</strong>
                )}
                {' / éj'} 
            </p>


             {szabad === 0 ? (
                <p className="telthazSzoveg">Telt ház</p>
            ) : szabad <= 2 ? (
                <p className="kevesSzoba">
                    Már csak {szabad} szoba!
                </p>
            ) : (
                <p className="vanSzoba">Van szabad szoba</p>
            )}


            <button disabled={szabad === 0}>
                Foglalás
            </button>
        </div>
    );
}