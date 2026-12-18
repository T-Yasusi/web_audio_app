import type { Note } from '../midi/types.ts'
import calc_time from '../web_audio/calc_time.ts'
import manager from '../web_audio/manager.ts'
import draw_sequencer from './sequencer/draw.ts'

document.getElementById('midi_file')!.addEventListener('change', (e) => {
    const midi_json = manager.midi_files[Number((e.target as HTMLInputElement).value)];
    
    const time_table = midi_json.time_table;
    const events = midi_json.events;

    let time = 0;
    for( const event of events ){
	const start = calc_time(event.tick, time_table);
	const end = (event as Note).endTick ? calc_time((event as Note).endTick, time_table) : 0;
	time = Math.max(start, end, time);
    }
    
    (document.getElementById('tune_duration')! as HTMLInputElement).value = (Math.round(10*time)/10).toString();
    (document.getElementById('division')! as HTMLInputElement).value = midi_json.division.toString();

    for( let i = 0; i<16; i++ ){
        const nnote = midi_json.events.filter(e => (e as Note).channel === i).length;
        const elem = document.getElementById(`nnote-ch-${i}`);
        (elem as HTMLElement).textContent = `ノート数:${nnote}`;
	(elem?.parentNode as HTMLElement).style.display = nnote > 0 ? 'block': 'none';
    }
    draw_sequencer();
});

