export default function SzallasKartya({nev, ar, kedvezmeny, szabad, csillag, ertekeles}){
    return(
        <div>
            <p>{kedvezmeny}</p>
            <h3>{nev} <span>{csillag}</span></h3>
            <p>{ertekeles}</p>
            <p>{ar}</p>
            <p>{szabad}</p>
            <button>Foglalás</button>
        </div>
    );
}