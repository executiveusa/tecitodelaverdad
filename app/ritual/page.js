import Ritual from '../../components/ritual';
export const metadata={title:'Comparte tu verdad · Tecito'};
export default async function Page({searchParams}){const p=await searchParams;return <Ritual initialTea={typeof p.tea==='string'?p.tea:''} from={p.from==='caja'?'caja':''}/>}
