import type { Note } from '../midi/types.ts'

import manager from '../web_audio/manager.ts'

import enabled_channels from '../enabled_channels.ts'
import draw_sequencer from './sequencer/draw.ts'

function init(){
    const elem = document.getElementById('draw-channel');
    const table = document.createElement('table');
    elem?.appendChild(table);
    
    const midi_json = manager.getMIDI();
    
    const trs : Array<HTMLElement> = [];
    for( let i=0; i<16; i++ ){
        const tr = document.createElement('tr');
	const td1 = document.createElement('td');
	const td2 = document.createElement('td');
	td1.id = `nnote-ch-${i}`;
	const input = document.createElement('input');
	input.type = 'checkbox';
	input.checked = true;
	input.id = `draw-${i}`
	td2.appendChild(input);	
	tr.appendChild(td1);
	tr.appendChild(td2);	
        table.appendChild(tr);
	trs.push(tr);

	const nnote = midi_json ? midi_json.events.filter(e => (e as Note).channel === i).length : 0;
	td1.innerHTML = String(nnote);
	console.log(midi_json, nnote);
    }
    
    document.getElementById('draw-all')?.addEventListener('change', (e)=> {
	console.log('click draw all');
	const midi_json = manager.getMIDI();
	if( (e!.target as HTMLInputElement).checked ){
	    elem!.style.display = 'none';
	    if( (elem as HTMLInputElement).checked )
		for( let i=0; i<16; i++ ) enabled_channels[i] = true;
	}
	else{
	    elem!.style.display = 'block';
	    for( let i=0; i<16; i++ ){
		const nnote = midi_json ? midi_json.events.filter(e => (e as Note).channel === i).length : 0;
		trs[i].style.display = nnote > 0 ? 'blocck' : 'none';
	    }
	}
	
	draw_sequencer();
    });

    
    for( let i=0; i<16; i++ ){
        document.getElementById(`draw-${i}`)?.addEventListener('change', (e: Event) => {
            enabled_channels[i] = (e.target as HTMLInputElement).checked;
	    draw_sequencer();
        });
    }

    elem?.dispatchEvent(new Event('change'));    
}

if( document.readyState === 'loading' ){
    document.addEventListener('DOMContentLoaded', init, { once: true });
}
else{
    init();
}



