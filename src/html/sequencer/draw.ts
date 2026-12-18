import type { Note } from '../../midi/types.ts'
import manager from '../../web_audio/manager.ts'
// import './channel_table.ts'
import createSVGElem from './createSVGElement.ts'
// import time_bar from './time_bar.ts'
import draw_note_info from './draw_note_info.ts'

import enabled_channels from '../../enabled_channels.ts'
import calc_time from '../../web_audio/calc_time.ts'

const svg = document.getElementById('sequencer-svg');
const height = parseFloat(window.getComputedStyle(svg as HTMLElement).height);
const factorY = 0.96*height/120;
const time_bar = createSVGElem('line', { x1: 0, x2: 0, y1:0, y2: 96*factorY, stroke: 'blue', 'stroke-width': 5});

export default function draw_sequencer(){
    const [ midi_json, sf_file ] = manager.getMIDI_SF();
    if( !midi_json ) return;
    const max_tick = midi_json.events.reduce((v, a) => Math.max(a.tick, (a as Note).endTick ? (a as Note).endTick : 0, v), 0);
    const factorX = 0.1;
    
    svg!.style.width = `${factorX*max_tick+200}px`;
    
    svg?.replaceChildren();
    svg?.setAttribute('viewBox', `-40 ${-0.02*height} ${factorX*max_tick+100} ${0.98*height}`);
    draw_frame();
    svg?.appendChild(time_bar);
    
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
	while( true ){
	    if( tick % (4*midi_json.division) === 0 ){
		svg?.appendChild(createSVGElem('line', { x1: factorX*tick, x2: factorX*tick, y1: 0, y2: 96*factorY, stroke: 'black' }));
	    }
	    else{
		svg?.appendChild(createSVGElem('line', { x1: factorX*tick, x2: factorX*tick, y1: 0, y2: 96*factorY, stroke: 'gray' }));
	    }
	    
	    if( tick >= max_tick && tick%(4*midi_json.division) === 0 ) break;	    
	    tick += midi_json.division;
	}
	const draw_width = 0.1*tick;
	
	for( let i = 0; i<=12*8; i++ ){
	    if( i % 12 !== 0 )
		svg?.appendChild(createSVGElem('line', { x1: 0, x2: draw_width,
							 y1: i*factorY, y2: i*factorY, stroke: 'gray', 'stroke-width': 1 }));
	    else {
		svg?.appendChild(createSVGElem('line', { x1: 0, x2: draw_width,
							 y1: i*factorY, y2: i*factorY, stroke: 'black' }));
		const text = createSVGElem('text', { x:0 , y: i*factorY, 'text-anchor': 'end', 'dominant-baseline': 'middle' });
		text.innerHTML = `C${i/12}`;
		svg?.appendChild(text);
	    }
	}
    }
}

const set_x_at_time_bar = (x :number) =>{
    const wrap = document.getElementById('svg-wrap');
    time_bar.setAttribute('x1', (x).toString());
    time_bar.setAttribute('x2', (x).toString())
    wrap!.scrollLeft = x;

}

const animate = () => {
    const player = manager.player;
//    console.log("finished :", manager.finished);
//    console.log("playing :", manager.onplaying);
    if( manager.finished ){
	const max_tick = player?.events.reduce((v, a) => Math.max(a.tick, (a as Note).endTick ? (a as Note).endTick : 0, v), 0);
	set_x_at_time_bar(max_tick ? 0.1*max_tick : 0);
    }
    else if( !manager.onplaying ) set_x_at_time_bar(0);
    else if( player && player.events[player.index] ){
        const time = manager.context.currentTime + player.time_offset;
        let tick = 0;
        while( calc_time(tick, player.time_table) < time ) tick++;
//      console.log(tick, max_tick, tick/max_tick);
        set_x_at_time_bar(0.1*tick);
    }
    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
