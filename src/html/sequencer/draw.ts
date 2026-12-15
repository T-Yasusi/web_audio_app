import type { Note, MidiEvent, MidiFile } from '../../midi/types.ts'
import type { SFFile } from '../../sf/types.ts'
import manager from '../../web_audio/manager.ts'
import { svg, height, width, factorY } from './consts.ts'
import './channel_table.ts'

import createSVGElem from './createSVGElement.ts'
import time_bar from './time_bar.ts'
import enabled_channels from '../../enabled_channels.ts'

import calc_time from '../../web_audio/calc_time.ts'
//import get_enable_channel from './get_enable_channel.ts'

export default function draw_sequencer(){
    const [ midi_json, sf_file ] = manager.getMIDI_SF();
    
    const max_tick = midi_json.events.reduce((v, a) => Math.max(a.tick, (a as Note).endTick ? (a as Note).endTick : 0, v), 0);
    const factorX = 0.95*width/max_tick;

    svg?.replaceChildren();
    svg?.setAttribute('viewBox', `${-0.02*width} ${-0.02*height} ${0.98*width} ${0.98*height}`);
    draw_frame();
    svg?.appendChild(time_bar);

    //    const is_draw = get_enable_channel();
    for( const event of midi_json.events ){
	if( event.type !== 'note' ) continue;
	const note = event as Note;
	if( enabled_channels[note.channel] ){
	    const svgElem = createSVGElem('rect', { x: factorX * note.tick, y: factorY * (127 - 24 - note.midi_note),
						    width: factorX * (note.endTick - note.tick), height: factorY,
						    rx: 0.25 * factorX, ry: 0.25 * factorY,
						    fill: 'cyan', stroke: 'blue', 'stroke-width': 1, fillOpacity: 0.5,	    
						  });
	    
	    svgElem.addEventListener('click', ()=>{ draw_note_info(note, midi_json, sf_file); });
	    svg?.appendChild(svgElem);
	}
    }
    
    for( const event of midi_json.events ){
	if( event.type !== 'note' ) continue;
	const note = event as Note;
	if( enabled_channels[note.channel] ){
	    draw_note_info(note, midi_json, sf_file);
	    break;
	}
    }
	

    
    function draw_frame(){
	let tick = 0;
	while( tick <= max_tick ){
	    if( tick % (4*midi_json.division) === 0 ){
		svg?.appendChild(createSVGElem('line', { x1: factorX*tick, x2: factorX*tick, y1: 0, y2: 96*factorY, stroke: 'black' }));
	    }
	    else{
		svg?.appendChild(createSVGElem('line', { x1: factorX*tick, x2: factorX*tick, y1: 0, y2: 96*factorY, stroke: 'gray' }));
	    }
	    tick += midi_json.division;	
	}
	
	for( let i = 0; i<=12*8; i++ ){
	    if( i % 12 !== 0 )
		svg?.appendChild(createSVGElem('line', { x1: 0, x2: 0.95*width,
							 y1: i*factorY, y2: i*factorY, stroke: 'gray', 'stroke-width': 1 }));
	    else {
		svg?.appendChild(createSVGElem('line', { x1: 0, x2: 0.95*width,
							 y1: i*factorY, y2: i*factorY, stroke: 'black' }));
	    const text = createSVGElem('text', { x:0 , y: i*factorY, 'text-anchor': 'end', 'dominant-baseline': 'middle' });
		text.innerHTML = `C${i/12}`;
		svg?.appendChild(text);
	    }
	}
    }   
}

function draw_note_info(note: Note, midi_json: MidiFile, sf_file: SFFile){
    const names = [ "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B" ];
    (document.getElementById('note_ch') as HTMLElement).textContent = String(note.channel);
    (document.getElementById('note_note') as HTMLElement).textContent
	= `${names[note.midi_note%12]}${Math.floor(note.midi_note/12)-1}`;
		
    (document.getElementById('note_start_tick') as HTMLElement).textContent = String(note.tick);
    (document.getElementById('note_end_tick') as HTMLElement).textContent = String(note.endTick);
    
    (document.getElementById('note_start_time') as HTMLElement).textContent = calc_time(note.tick, midi_json.time_table).toFixed(3);
    (document.getElementById('note_end_time') as HTMLElement).textContent = calc_time(note.endTick, midi_json.time_table).toFixed(3);
    
    const [ bankID, presetID, preset_name ] = get_preset_info(note, midi_json, sf_file);
    (document.getElementById('note_preset') as HTMLElement).textContent = String(presetID);
    (document.getElementById('note_bank') as HTMLElement).textContent = String(bankID);
    (document.getElementById('note_preset_name') as HTMLElement).textContent = String(preset_name);
}

function get_preset_info(note: Note, midi_json: MidiFile, sf_file: SFFile){
    let presetID = 0;
    let bankID = 0;
    for( const ev of midi_json.events ){
	if( (ev as MidiEvent).channel !== note.channel ) continue;
	if( ev.tick > note.tick ) continue;
	if( ev.type === 'programChange' ) presetID = (ev as MidiEvent).data as number;
	if( ev.type === 'controlChange' ){
	    const data = (ev as MidiEvent).data as [ number, number ];
	    if( data[0] === 0 ) bankID = data[1];
	}
    }
    return [ bankID, presetID, sf_file.presets[128*bankID + presetID].name ];		
}
