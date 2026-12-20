// Optional house recommendation: only after a completed attempt, never blocks replay.
const copy = {
 en:['More games by TORY MINDli','Enjoy quizzes together? Try MINDli Party.','Try a colour-timing challenge in PULZ.','View on Google Play','Dismiss'],
 sk:['Ďalšie hry od TORY MINDli','Bavia vás spoločné kvízy? Skúste MINDli Party.','Skúste farby a postreh v PULZ.','Zobraziť v Google Play','Zavrieť'],
 cs:['Další hry od TORY MINDli','Baví vás společné kvízy? Zkuste MINDli Party.','Zkuste barvy a postřeh v PULZ.','Zobrazit na Google Play','Zavřít'],
 de:['Weitere Spiele von TORY MINDli','Gemeinsam quizzen? Probiere MINDli Party.','Teste dein Farbgefühl und Timing mit PULZ.','Auf Google Play ansehen','Schließen'],
 ja:['TORY MINDliのほかのゲーム','みんなでクイズ？MINDli Partyをチェック。','PULZで色とタイミングに挑戦。','Google Playで見る','閉じる'],
 tr:['TORY MINDli oyunları','Birlikte bilgi yarışması için MINDli Party.','PULZ ile renk ve zamanlama becerini dene.','Google Play’de görüntüle','Kapat'],
 fr:['Autres jeux de TORY MINDli','Envie de quiz à plusieurs ? Découvrez MINDli Party.','Testez les couleurs et le timing avec PULZ.','Voir sur Google Play','Fermer'],
 es:['Más juegos de TORY MINDli','¿Un quiz en grupo? Descubre MINDli Party.','Prueba los colores y el ritmo de PULZ.','Ver en Google Play','Cerrar'],
 it:['Altri giochi di TORY MINDli','Quiz in compagnia? Scopri MINDli Party.','Prova colori e tempismo con PULZ.','Vedi su Google Play','Chiudi'],
 pt:['Mais jogos da TORY MINDli','Quiz em grupo? Conheça MINDli Party.','Experimente cores e ritmo no PULZ.','Ver no Google Play','Fechar'],
 pl:['Więcej gier TORY MINDli','Quiz ze znajomymi? Sprawdź MINDli Party.','Sprawdź kolory i refleks w PULZ.','Zobacz w Google Play','Zamknij'],
 hu:['További TORY MINDli játékok','Közös kvíz? Próbáld ki a MINDli Party játékot.','Próbáld ki a PULZ szín- és időzítéskihívását.','Megtekintés a Google Playen','Bezárás']
};
let dismissed = false;
export function renderMoreGames({host,game,lang,completed}) {
 host.replaceChildren(); host.hidden = !completed || dismissed;
 if (host.hidden) return;
 const words=copy[lang]||copy.en, party=game==='mindli';
 const heading=document.createElement('h3'); heading.textContent=words[0];
 const text=document.createElement('p'); text.textContent=words[party?1:2];
 const link=document.createElement('a'); link.className='primary'; link.textContent=words[3];
 link.href='https://play.google.com/store/apps/details?id='+(party?'sk.sante.mindliparty':'com.pulz.game')+'&hl='+encodeURIComponent(lang)+'&referrer='+encodeURIComponent('utm_source=own_web_preview&utm_medium=more_games&utm_campaign=after_round_20261220&utm_content='+game);
 const close=document.createElement('button'); close.textContent=words[4]; close.type='button'; close.onclick=()=>{dismissed=true;host.hidden=true;host.replaceChildren();};
 host.append(heading,text,link,document.createTextNode(' '),close);
}
