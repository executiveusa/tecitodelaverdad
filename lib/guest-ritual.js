import {teas} from './tea-library.js';
export const truths=[
{es:'La verdad no siempre grita. A veces espera a que estés en silencio.',en:'Truth does not always shout. Sometimes it waits for you to become quiet.'},
{es:'Lo que cuidas en privado también define quién eres.',en:'What you protect in private also defines who you are.'},
{es:'No todo lo que termina estaba destinado a fracasar.',en:'Not everything that ends was meant to fail.'},
{es:'Tu paz también es una forma de poder.',en:'Your peace is also a form of power.'},
{es:'Hay respuestas que llegan cuando dejas de perseguirlas.',en:'Some answers arrive when you stop chasing them.'},
{es:'Una pausa también puede ser un comienzo.',en:'A pause can also be a beginning.'},
{es:'Lo que compartes con calma puede durar más que las palabras.',en:'What you share in stillness may outlast words.'},
{es:'No necesitas llegar lejos para volver a ti.',en:'You need not travel far to return to yourself.'}
];
export function knownTea(slug){return typeof slug==='string'&&teas.some(t=>t.slug===slug)?slug:null}
// Printed entry points that are not a single tea. 'caja' is the QR on the back of
// the box: it opens the ritual and lets the guest pick the tea in their hand.
export const entryPoints={caja:'/ritual?from=caja'};
export function ritualDestination(slug){if(typeof slug==='string'&&Object.hasOwn(entryPoints,slug))return entryPoints[slug];const tea=knownTea(slug);return tea?'/ritual?tea='+encodeURIComponent(tea):'/ritual'}
export function ritualSource(tea,from){return from==='caja'?'qr:caja':(knownTea(tea)?'qr:'+tea:'web')}
export function truthForTea(slug){const index=teas.findIndex(t=>t.slug===slug);const n=Math.max(0,index)%truths.length;return {...truths[n],number:String(n+1).padStart(3,'0')}}
