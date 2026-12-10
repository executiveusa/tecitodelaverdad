import {redirect} from 'next/navigation';
import {ritualDestination} from '../../../lib/guest-ritual.js';
export default async function Page({params}){const {tea}=await params;redirect(ritualDestination(tea))}
